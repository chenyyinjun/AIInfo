<template>
  <div class="config-view">
    <el-card>
      <template #header>
        <span>AI模型配置</span>
      </template>
      <el-form :model="configForm" label-width="120px">
        <el-form-item label="API地址">
          <el-input v-model="configForm.baseUrl" placeholder="https://api.siliconflow.cn/v1" />
        </el-form-item>
        <el-form-item label="API Key">
          <el-input v-model="configForm.apiKey" type="password" placeholder="请输入API Key" show-password />
        </el-form-item>
        <el-form-item label="模型名称">
          <el-input v-model="configForm.modelName" placeholder="Qwen/Qwen2.5-7B-Instruct" />
        </el-form-item>
        <el-form-item label="设为默认">
          <el-switch v-model="configForm.isDefault" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveConfig" :loading="saving">
            保存配置
          </el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card style="margin-top: 20px">
      <template #header>
        <span>已保存的配置</span>
      </template>
      <el-table :data="savedConfigs" style="width: 100%">
        <el-table-column prop="base_url" label="API地址" min-width="200" />
        <el-table-column prop="model_name" label="模型名称" width="200" />
        <el-table-column label="是否默认" width="100">
          <template #default="{ row }">
            <el-tag :type="row.is_default ? 'success' : 'info'">
              {{ row.is_default ? '是' : '否' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="created_at" label="创建时间" width="180" />
        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button type="danger" size="small" @click="deleteConfig(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { configAPI } from '../api/index.js';

const configForm = ref({
  baseUrl: 'https://api.siliconflow.cn/v1',
  apiKey: '',
  modelName: 'Qwen/Qwen2.5-7B-Instruct',
  isDefault: false
});

const saving = ref(false);
const savedConfigs = ref([]);

onMounted(() => {
  fetchConfigs();
});

async function fetchConfigs() {
  try {
    const response = await configAPI.getConfigs();
    savedConfigs.value = response.data.data;
  } catch (error) {
    ElMessage.error('获取配置失败');
  }
}

async function saveConfig() {
  if (!configForm.value.apiKey) {
    ElMessage.warning('请输入API Key');
    return;
  }

  saving.value = true;
  try {
    await configAPI.saveConfig({
      baseUrl: configForm.value.baseUrl,
      apiKey: configForm.value.apiKey,
      modelName: configForm.value.modelName,
      isDefault: configForm.value.isDefault
    });
    ElMessage.success('配置保存成功');
    resetForm();
    fetchConfigs();
  } catch (error) {
    ElMessage.error('配置保存失败');
  } finally {
    saving.value = false;
  }
}

function resetForm() {
  configForm.value = {
    baseUrl: 'https://api.siliconflow.cn/v1',
    apiKey: '',
    modelName: 'Qwen/Qwen2.5-7B-Instruct',
    isDefault: false
  };
}

async function deleteConfig(id) {
  try {
    await ElMessageBox.confirm('确定要删除此配置吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });

    await configAPI.deleteConfig(id);
    ElMessage.success('删除成功');
    fetchConfigs();
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败');
    }
  }
}
</script>

<style scoped>
.config-view {
  padding: 20px;
}
</style>
