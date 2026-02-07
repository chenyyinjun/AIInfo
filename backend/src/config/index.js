import dotenv from 'dotenv';

dotenv.config();

export default {
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  ai: {
    baseUrl: process.env.DEFAULT_AI_BASE_URL || 'https://api.siliconflow.cn/v1',
    apiKey: process.env.DEFAULT_AI_API_KEY || '',
    model: process.env.DEFAULT_AI_MODEL || 'Qwen/Qwen2.5-7B-Instruct'
  },
  
  wechat: {
    appId: process.env.WECHAT_APP_ID || '',
    appSecret: process.env.WECHAT_APP_SECRET || ''
  },
  
  crawler: {
    intervalMinutes: parseInt(process.env.CRAWLER_INTERVAL_MINUTES) || 30
  }
};
