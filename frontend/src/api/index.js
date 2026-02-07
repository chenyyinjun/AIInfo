import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000
});

export const newsAPI = {
  getHotNews: (limit = 20) => api.get('/news/hot', { params: { limit } }),
  getArticles: (limit = 20) => api.get('/news/articles', { params: { limit } }),
  generateArticle: (newsId) => api.post('/news/generate', { newsId })
};

export const configAPI = {
  getConfigs: () => api.get('/config'),
  saveConfig: (data) => api.post('/config', data),
  deleteConfig: (id) => api.delete(`/config/${id}`)
};

export const taskAPI = {
  crawl: () => api.post('/task/crawl'),
  score: () => api.post('/task/score'),
  generate: () => api.post('/task/generate')
};

export default api;
