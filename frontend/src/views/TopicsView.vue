<template>
  <div class="topics-view">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>高价值选题筛选</span>
          <el-select v-model="scoreThreshold" placeholder="最低评分" @change="filterNews">
            <el-option label="60分以上" :value="60" />
            <el-option label="70分以上" :value="70" />
            <el-option label="80分以上" :value="80" />
            <el-option label="90分以上" :value="90" />
          </el-select>
        </div>
      </template>
      <el-table :data="filteredNews" v-loading="loading" style="width: 100%">
        <el-table-column prop="title" label="标题" min-width="300" />
        <el-table-column prop="source" label="来源" width="120" />
        <el-table-column prop="score" label="评分" width="100">
          <template #default="{ row }">
            <el-tag :type="getScoreType(row.score)">{{ row.score }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="推荐理由" width="200">
          <template #default="{ row }">
            {{ getReason(row.score) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="generateArticle(row)">生成文章</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { newsAPI } from '../api/index.js';

const loading = ref(false);
const newsList = ref([]);
const scoreThreshold = ref(70);

const filteredNews = computed(() => {
  return newsList.value.filter(news => news.score >= scoreThreshold.value);
});

onMounted(() => {
  fetchNews();
});

async function fetchNews() {
  loading.value = true;
  try {
    const response = await newsAPI.getHotNews(100);
    newsList.value = response.data.data;
  } catch (error) {
    ElMessage.error('获取选题失败');
  } finally {
    loading.value = false;
  }
}

function filterNews() {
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
  if (score >= 90) return 'danger';
  if (score >= 80) return 'success';
  if (score >= 70) return 'warning';
  return 'info';
}

function getReason(score) {
  if (score >= 90) return '热门话题，强烈推荐';
  if (score >= 80) return '话题度高，值得写';
  if (score >= 70) return '话题一般，可考虑';
  return '话题较低，不推荐';
}
</script>

<style scoped>
.topics-view {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
