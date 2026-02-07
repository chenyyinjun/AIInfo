# 快速启动指南

## 第一步：准备AI服务

### 使用硅基流动（推荐）
1. 访问 https://siliconflow.cn/
2. 注册账号并获取API Key
3. 默认使用模型：Qwen/Qwen2.5-7B-Instruct

### 使用其他AI服务
- OpenAI: https://platform.openai.com/
- 智谱AI: https://open.bigmodel.cn/
- 通义千问: https://dashscope.aliyun.com/

## 第二步：配置后端

```bash
cd backend

# 复制环境配置文件
cp .env.example .env

# 编辑.env文件
nano .env
```

将以下内容填入.env文件：

```env
PORT=3001
NODE_ENV=development

# AI模型配置
DEFAULT_AI_BASE_URL=https://api.siliconflow.cn/v1
DEFAULT_AI_API_KEY=sk-your-api-key-here
DEFAULT_AI_MODEL=Qwen/Qwen2.5-7B-Instruct

# 公众号配置（可选）
WECHAT_APP_ID=your-wechat-appid
WECHAT_APP_SECRET=your-wechat-appsecret

# 爬虫配置
CRAWLER_INTERVAL_MINUTES=30
```

## 第三步：启动服务

### 方式一：使用一键启动脚本（推荐）

```bash
# 在项目根目录执行
./start.sh
```

### 方式二：分别启动

```bash
# 终端1：启动后端
cd backend
npm run dev

# 终端2：启动前端
cd frontend
npm run dev
```

## 第四步：访问应用

打开浏览器访问：http://localhost:5173

## 常见问题

### Q1: 后端启动失败？
- 检查Node.js版本（需要18+）
- 确保已安装所有依赖：`cd backend && npm install`
- 检查.env文件配置是否正确

### Q2: 前端启动失败？
- 确保已安装所有依赖：`cd frontend && npm install`
- 检查端口5173是否被占用

### Q3: 爬虫无法获取数据？
- 检查网络连接
- 目标网站可能有反爬机制，需等待或调整选择器

### Q4: AI功能不工作？
- 确认API Key是否正确
- 检查AI服务URL是否可访问
- 查看后端日志了解具体错误

### Q5: 数据库文件在哪里？
- SQLite数据库文件位于：`backend/database.sqlite`
- 首次启动会自动创建

## 下一步

启动成功后，你可以：

1. 进入"系统配置"页面，配置AI模型
2. 进入"热点监控"页面，点击"立即爬取"开始采集
3. 进入"选题筛选"页面，查看高价值选题
4. 进入"已生成文章"页面，查看生成的文章

## 需要帮助？

查看完整文档：[PROJECT.md](./PROJECT.md)
