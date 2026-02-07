import axios from 'axios';
import * as cheerio from 'cheerio';

const SOURCES = {
  '36kr': {
    name: '36氪',
    url: 'https://36kr.com/hot-list',
    selector: '.hot-list-item .title'
  },
  'huxiu': {
    name: '虎嗅',
    url: 'https://www.huxiu.com/channel/108.html',
    selector: '.article-item h2'
  },
  'thepaper': {
    name: '澎湃',
    url: 'https://www.thepaper.cn/newsDetail_forward_25079',
    selector: '.news_li a'
  }
};

export async function crawlSource(sourceKey) {
  const source = SOURCES[sourceKey];
  if (!source) {
    throw new Error(`Unknown source: ${sourceKey}`);
  }

  try {
    const response = await axios.get(source.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });

    const $ = cheerio.load(response.data);
    const items = [];

    $(source.selector).each((index, element) => {
      const title = $(element).text().trim();
      const link = $(element).attr('href') || '';
      
      if (title && index < 10) {
        items.push({
          title,
          url: link.startsWith('http') ? link : `${new URL(source.url).origin}${link}`,
          source: source.name,
          publish_time: new Date().toISOString()
        });
      }
    });

    return items;
  } catch (error) {
    console.error(`爬取 ${source.name} 失败:`, error.message);
    return [];
  }
}

export async function crawlAllSources() {
  const results = [];

  for (const sourceKey of Object.keys(SOURCES)) {
    try {
      const items = await crawlSource(sourceKey);
      results.push(...items);
    } catch (error) {
      console.error(`爬取 ${sourceKey} 出错:`, error);
    }
  }

  return results;
}

export async function fetchArticleContent(url) {
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });

    const $ = cheerio.load(response.data);
    
    const paragraphs = $('p').map((i, el) => $(el).text().trim()).get();
    const content = paragraphs.filter(p => p.length > 10).join('\n\n');
    
    return content.substring(0, 2000);
  } catch (error) {
    console.error('获取文章内容失败:', error.message);
    return '';
  }
}
