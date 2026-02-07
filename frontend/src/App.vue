<script setup>
import { ref, computed } from 'vue';
import { ElMessage } from 'element-plus';
import { Monitor, Document, Edit, Setting } from '@element-plus/icons-vue';
import MonitorView from './views/MonitorView.vue';
import TopicsView from './views/TopicsView.vue';
import ArticlesView from './views/ArticlesView.vue';
import ConfigView from './views/ConfigView.vue';

const activeMenu = ref('monitor');
const loading = ref(false);

const pageTitle = computed(() => {
  const titles = {
    monitor: '热点监控',
    topics: '选题筛选',
    articles: '已生成文章',
    config: '系统配置'
  };
  return titles[activeMenu.value];
});

function handleMenuSelect(index) {
  activeMenu.value = index;
}

async function refreshData() {
  loading.value = true;
  try {
    const { taskAPI } = await import('./api/index.js');
    await taskAPI.crawl();
    ElMessage.success('数据刷新成功');
  } catch (error) {
    ElMessage.error('数据刷新失败');
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="dashboard">
    <el-container>
      <el-aside width="200px">
        <div class="logo">内容创作助手</div>
        <el-menu
          :default-active="activeMenu"
          @select="handleMenuSelect"
          background-color="#001529"
          text-color="#fff"
          active-text-color="#1890ff"
        >
          <el-menu-item index="monitor">
            <el-icon><Monitor /></el-icon>
            <span>热点监控</span>
          </el-menu-item>
          <el-menu-item index="topics">
            <el-icon><Document /></el-icon>
            <span>选题筛选</span>
          </el-menu-item>
          <el-menu-item index="articles">
            <el-icon><Edit /></el-icon>
            <span>已生成文章</span>
          </el-menu-item>
          <el-menu-item index="config">
            <el-icon><Setting /></el-icon>
            <span>系统配置</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-container>
        <el-header>
          <div class="header-content">
            <h2>{{ pageTitle }}</h2>
            <el-button type="primary" @click="refreshData" :loading="loading">
              刷新数据
            </el-button>
          </div>
        </el-header>
        <el-main>
          <MonitorView v-if="activeMenu === 'monitor'" />
          <TopicsView v-if="activeMenu === 'topics'" />
          <ArticlesView v-if="activeMenu === 'articles'" />
          <ConfigView v-if="activeMenu === 'config'" />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped>
.dashboard {
  height: 100vh;
}

.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  background-color: #002140;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 100%;
}

.header-content h2 {
  margin: 0;
  font-size: 20px;
}
</style>
