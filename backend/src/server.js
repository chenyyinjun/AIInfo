import express from 'express';
import cors from 'cors';
import config from './config/index.js';
import { initDatabase } from './models/database.js';
import cron from 'node-cron';
import newsRoutes from './routes/news.js';
import configRoutes from './routes/config.js';
import taskRoutes from './routes/task.js';
import { startCrawlingTask, scoreNews, generateArticles } from './services/newsService.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Content Creation Assistant API is running' });
});

app.use('/api/news', newsRoutes);
app.use('/api/config', configRoutes);
app.use('/api/task', taskRoutes);

async function startServer() {
  try {
    await initDatabase();
    console.log('数据库初始化完成');
    
    cron.schedule('*/30 * * * *', async () => {
      console.log('定时任务：爬取新闻');
      await startCrawlingTask();
    });
    
    cron.schedule('*/35 * * * *', async () => {
      console.log('定时任务：评分新闻');
      await scoreNews();
    });
    
    cron.schedule('0 */2 * * *', async () => {
      console.log('定时任务：生成文章');
      await generateArticles();
    });
    
    app.listen(config.port, () => {
      console.log(`服务器运行在 http://localhost:${config.port}`);
    });
  } catch (error) {
    console.error('启动服务器失败:', error);
    process.exit(1);
  }
}

startServer();
