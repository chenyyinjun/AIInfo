import { getDatabase } from '../models/database.js';
import { crawlAllSources, fetchArticleContent } from './crawlerService.js';
import { scoreTopic, generateArticle } from './aiService.js';

export async function startCrawlingTask() {
  console.log('开始爬取新闻...');
  
  const newsItems = await crawlAllSources();
  const db = getDatabase();
  
  let savedCount = 0;
  
  for (const item of newsItems) {
    try {
      await db.run(
        'INSERT OR IGNORE INTO news (title, url, source, publish_time) VALUES (?, ?, ?, ?)',
        [item.title, item.url, item.source, item.publish_time]
      );
      savedCount++;
    } catch (error) {
      console.error('保存新闻失败:', error);
    }
  }
  
  console.log(`爬取完成，保存了 ${savedCount} 条新闻`);
  return { total: newsItems.length, saved: savedCount };
}

export async function scoreNews() {
  console.log('开始评分新闻...');
  
  const db = getDatabase();
  const pendingNews = await db.all('SELECT * FROM news WHERE status = "pending" LIMIT 10');
  
  for (const news of pendingNews) {
    try {
      const content = news.content || await fetchArticleContent(news.url);
      
      if (content) {
        const score = await scoreTopic(content);
        const totalScore = score.总分 || 50;
        
        await db.run(
          'UPDATE news SET score = ?, status = "scored", content = ? WHERE id = ?',
          [totalScore, content, news.id]
        );
        
        console.log(`新闻 "${news.title}" 评分: ${totalScore}`);
      }
    } catch (error) {
      console.error(`评分新闻 ${news.id} 失败:`, error);
    }
  }
  
  console.log('评分完成');
}

export async function generateArticles() {
  console.log('开始生成文章...');
  
  const db = getDatabase();
  const highScoreNews = await db.all(
    'SELECT * FROM news WHERE status = "scored" AND score >= 70 ORDER BY score DESC LIMIT 5'
  );
  
  for (const news of highScoreNews) {
    try {
      const article = await generateArticle(news);
      
      await db.run(
        'INSERT INTO articles (news_id, title, content, status) VALUES (?, ?, ?, ?)',
        [news.id, article.title, article.content, 'draft']
      );
      
      await db.run(
        'UPDATE news SET status = "processed" WHERE id = ?',
        [news.id]
      );
      
      console.log(`文章 "${article.title}" 生成成功`);
    } catch (error) {
      console.error(`生成文章失败 (news_id: ${news.id}):`, error);
    }
  }
  
  console.log('文章生成完成');
}

export async function getHotNews(limit = 20) {
  const db = getDatabase();
  const news = await db.all(
    'SELECT * FROM news WHERE score >= 60 ORDER BY score DESC, created_at DESC LIMIT ?',
    [limit]
  );
  return news;
}

export async function getGeneratedArticles(limit = 20) {
  const db = getDatabase();
  const articles = await db.all(`
    SELECT a.*, n.score, n.source 
    FROM articles a 
    LEFT JOIN news n ON a.news_id = n.id 
    ORDER BY a.created_at DESC 
    LIMIT ?
  `, [limit]);
  return articles;
}
