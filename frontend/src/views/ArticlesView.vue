<template>
  <div class="articles-view">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>已生成文章</span>
          <el-button type="primary" size="small" @click="refreshArticles">
            刷新
          </el-button>
        </div>
      </template>
      <el-table :data="articles" v-loading="loading" style="width: 100%">
        <el-table-column prop="title" label="文章标题" min-width="300" />
        <el-table-column prop="source" label="来源话题" width="150" />
        <el-table-column prop="score" label="话题评分" width="100" />
        <el-table-column prop="created_at" label="生成时间" width="180" />
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button size="small" @click="viewArticle(row)">查看</el-button>
            <el-button type="success" size="small" @click="copyArticle(row)">复制</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" title="文章内容" width="70%">
      <div v-if="selectedArticle" class="article-detail">
        <h2>{{ selectedArticle.title }}</h2>
        <div class="article-meta">
          <span>来源：{{ selectedArticle.source }}</span>
          <span>生成时间：{{ selectedArticle.created_at }}</span>
        </div>
        <div class="article-content">{{ selectedArticle.content }}</div>
      </div>
      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="copyArticle(selectedArticle)">复制文章</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { newsAPI } from '../api/index.js';

const loading = ref(false);
const articles = ref([]);
const dialogVisible = ref(false);
const selectedArticle = ref(null);

onMounted(() => {
  fetchArticles();
});

async function fetchArticles() {
  loading.value = true;
  try {
    const response = await newsAPI.getArticles(50);
    articles.value = response.data.data;
  } catch (error) {
    ElMessage.error('获取文章失败');
  } finally {
    loading.value = false;
  }
}

function refreshArticles() {
  fetchArticles();
}

function viewArticle(article) {
  selectedArticle.value = article;
  dialogVisible.value = true;
}

function copyArticle(article) {
  navigator.clipboard.writeText(`${article.title}\n\n${article.content}`);
  ElMessage.success('文章已复制到剪贴板');
}
</script>

<style scoped>
.articles-view {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.article-detail h2 {
  margin-top: 0;
  color: #333;
}

.article-meta {
  color: #666;
  margin-bottom: 20px;
  font-size: 14px;
}

.article-meta span {
  margin-right: 20px;
}

.article-content {
  white-space: pre-wrap;
  line-height: 1.8;
  color: #333;
  max-height: 500px;
  overflow-y: auto;
  background: #f9f9f9;
  padding: 20px;
  border-radius: 4px;
}
</style>
