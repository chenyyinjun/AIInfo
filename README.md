# 内容创作小助手

一个AI驱动的内容创作自动化平台，帮你24小时自动监控热点、筛选选题、生成文章。

## 功能特点

1. **自动监控全网热点**
   - 支持多个主流内容平台（公众号、小红书、36氪、虎嗅、澎湃等）
   - 自动采集最新内容，节省选题时间

2. **智能筛选高价值选题**
   - AI从话题热度、争议性、可延展性多维度打分
   - 只推送值得写的优质选题

3. **自动生成文章**
   - 基于AI大模型自动生成完整文章
   - 符合你的写作风格，直接可用

4. **灵活配置**
   - 支持自定义AI大模型URL、API Key
   - 默认集成硅基流动API

## 技术架构

### 后端
- Node.js + Express
- SQLite数据库
- OpenAI SDK（兼容硅基流动等API）
- 定时任务（node-cron）
- 网页爬虫（axios + cheerio）

### 前端
- Vue3 + Vite
- Element Plus UI组件库
- Axios HTTP客户端

## 快速开始

### 后端启动

```bash
cd backend

# 安装依赖
npm install

# 复制环境配置
cp .env.example .env

# 编辑.env文件，填入你的AI配置
# DEFAULT_AI_BASE_URL=https://api.siliconflow.cn/v1
# DEFAULT_AI_API_KEY=your-api-key
# DEFAULT_AI_MODEL=Qwen/Qwen2.5-7B-Instruct

# 启动开发服务器
npm run dev
```

后端服务将运行在 http://localhost:3001

### 前端启动

```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端服务将运行在 http://localhost:5173

## 使用说明

1. 配置AI模型
   - 进入"系统配置"页面
   - 填入你的AI服务URL、API Key和模型名称
   - 默认使用硅基流动的Qwen模型

2. 开始监控
   - 进入"热点监控"页面
   - 点击"立即爬取"按钮开始采集新闻
   - 系统会自动评分并展示热点

3. 筛选选题
   - 进入"选题筛选"页面
   - 选择最低评分阈值
   - 查看高价值选题

4. 生成文章
   - 选择感兴趣的选题
   - 点击"生成文章"按钮
   - 在"已生成文章"页面查看和复制

## 定时任务

系统会自动执行以下定时任务：
- 每30分钟爬取一次新闻
- 每35分钟对新新闻进行评分
- 每2小时自动生成高评分文章

## 项目结构

```
├── backend/
│   ├── src/
│   │   ├── config/          # 配置文件
│   │   ├── controllers/     # 控制器
│   │   ├── services/        # 业务逻辑
│   │   ├── models/          # 数据模型
│   │   ├── routes/          # API路由
│   │   └── utils/           # 工具函数
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/            # API调用
│   │   ├── views/          # 页面视图
│   │   └── App.vue         # 主应用组件
│   └── package.json
└── README.md
```

## API接口

### 新闻相关
- `GET /api/news/hot` - 获取热点新闻
- `GET /api/news/articles` - 获取已生成文章
- `POST /api/news/generate` - 生成文章

### 配置相关
- `GET /api/config` - 获取AI配置列表
- `POST /api/config` - 保存AI配置
- `DELETE /api/config/:id` - 删除AI配置

### 任务相关
- `POST /api/task/crawl` - 手动触发爬取
- `POST /api/task/score` - 手动触发评分
- `POST /api/task/generate` - 手动触发文章生成

## 注意事项

1. 请确保填入正确的API Key，否则AI功能无法使用
2. 爬虫功能依赖于目标网站的结构，可能需要定期维护
3. 建议使用稳定的AI服务API，避免频繁请求导致限流
4. 生成的文章内容需要人工审核后发布

## 许可证

MIT
