import express from 'express';
import { getHotNews, getGeneratedArticles } from '../services/newsService.js';
import { getDatabase } from '../models/database.js';

const router = express.Router();

router.get('/hot', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const news = await getHotNews(limit);
    res.json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/articles', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const articles = await getGeneratedArticles(limit);
    res.json({ success: true, data: articles });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/generate', async (req, res) => {
  try {
    const { newsId } = req.body;
    const db = getDatabase();
    
    const news = await db.get('SELECT * FROM news WHERE id = ?', [newsId]);
    if (!news) {
      return res.status(404).json({ success: false, error: 'News not found' });
    }
    
    const { generateArticle } = await import('../services/aiService.js');
    const article = await generateArticle(news);
    
    await db.run(
      'INSERT INTO articles (news_id, title, content, status) VALUES (?, ?, ?, ?)',
      [newsId, article.title, article.content, 'draft']
    );
    
    res.json({ success: true, data: article });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
