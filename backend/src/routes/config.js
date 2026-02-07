import express from 'express';
import { getDatabase } from '../models/database.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const db = getDatabase();
    const configs = await db.all('SELECT * FROM ai_configs ORDER BY is_default DESC, created_at DESC');
    res.json({ success: true, data: configs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { baseUrl, apiKey, modelName, isDefault } = req.body;
    
    if (!baseUrl || !apiKey || !modelName) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }
    
    const db = getDatabase();
    
    if (isDefault) {
      await db.run('UPDATE ai_configs SET is_default = 0');
    }
    
    await db.run(
      'INSERT INTO ai_configs (base_url, api_key, model_name, is_default) VALUES (?, ?, ?, ?)',
      [baseUrl, apiKey, modelName, isDefault ? 1 : 0]
    );
    
    res.json({ success: true, message: 'Config saved' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDatabase();
    
    await db.run('DELETE FROM ai_configs WHERE id = ?', [id]);
    
    res.json({ success: true, message: 'Config deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
