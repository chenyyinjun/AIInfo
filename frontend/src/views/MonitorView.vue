<template>
  <div class="monitor-view">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>全网热点实时监控</span>
          <el-button type="primary" size="small" @click="crawlNow" :loading="crawling">
            立即爬取
          </el-button>
        </div>
      </template>
      <el-table :data="newsList" v-loading="loading" style="width: 100%">
        <el-table-column prop="title" label="标题" min-width="300" />
        <el-table-column prop="source" label="来源" width="120" />
        <el-table-column prop="score" label="评分" width="100">
          <template #default="{ row }">
            <el-tag :type="getScoreType(row.score)">{{ row.score }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="created_at" label="采集时间" width="180" />
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button size="small" @click="viewDetail(row)">查看详情</el-button>
            <el-button type="primary" size="small" @click="generateArticle(row)">生成文章</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" title="新闻详情" width="60%">
      <div v-if="selectedNews">
        <h3>{{ selectedNews.title }}</h3>
        <p><strong>来源：</strong>{{ selectedNews.source }}</p>
        <p><strong>评分：</strong>{{ selectedNews.score }}</p>
        <p><strong>内容：</strong></p>
        <div class="news-content">{{ selectedNews.content }}</div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { newsAPI, taskAPI } from '../api/index.js';

const loading = ref(false);
const crawling = ref(false);
const newsList = ref([]);
const dialogVisible = ref(false);
const selectedNews = ref(null);

onMounted(() => {
  fetchNews();
});

async function fetchNews() {
  loading.value = true;
  try {
    const response = await newsAPI.getHotNews(50);
    newsList.value = response.data.data;
  } catch (error) {
    ElMessage.error('获取热点失败');
  } finally {
    loading.value = false;
  }
}

async function crawlNow() {
  crawling.value = true;
  try {
    await taskAPI.crawl();
    await taskAPI.score();
    ElMessage.success('爬取和评分完成');
    fetchNews();
  } catch (error) {
    ElMessage.error('操作失败');
  } finally {
    crawling.value = false;
  }
}

function viewDetail(news) {
  selectedNews.value = news;
  dialogVisible.value = true;
}

async function generateArticle(news) {
  try {
    await newsAPI.generateArticle(news.id);
    ElMessage.success('文章生成成功');
  } catch (error) {
    ElMessage.error('文章生成失败');
  }
}

function getScoreType(score) {
  if (score >= 80) return 'success';
  if (score >= 60) return 'warning';
  return 'info';
}
</script>

<style scoped>
.monitor-view {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.news-content {
  white-space: pre-wrap;
  line-height: 1.6;
  max-height: 400px;
  overflow-y: auto;
  background: #f5f5f5;
  padding: 15px;
  border-radius: 4px;
}
</style>
