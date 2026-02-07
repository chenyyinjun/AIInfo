import express from 'express';
import { startCrawlingTask, scoreNews, generateArticles } from '../services/newsService.js';

const router = express.Router();

router.post('/crawl', async (req, res) => {
  try {
    const result = await startCrawlingTask();
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/score', async (req, res) => {
  try {
    await scoreNews();
    res.json({ success: true, message: 'Scoring completed' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/generate', async (req, res) => {
  try {
    await generateArticles();
    res.json({ success: true, message: 'Article generation completed' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
