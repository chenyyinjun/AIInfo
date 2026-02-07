# 内容创作小助手 - 项目文档

## 项目概述

这是一个基于AI驱动的内容创作自动化平台，旨在帮助用户24小时自动监控全网热点、筛选高价值选题，并自动生成符合个人风格的公众号文章。

## 核心功能

### 1. 自动监控全网热点
- 支持多个主流内容平台：公众号、小红书、36氪、虎嗅、澎湃等
- 自动采集最新内容，无需每天手动刷资讯
- 可配置爬取间隔时间（默认30分钟）

### 2. 智能筛选高价值选题
- AI从多个维度进行打分：
  - 话题热度（0-100）
  - 争议性（0-100）
  - 可延展性（0-100）
- 只推送高评分（≥70分）的优质选题
- 提供评分理由和推荐建议

### 3. 自动生成文章
- 基于AI大模型自动生成完整文章
- 支持自定义AI模型配置
- 文章结构清晰，语言通俗易懂
- 字数控制在800-1500字之间

### 4. 灵活的系统配置
- 支持自定义AI服务URL、API Key、模型名称
- 默认集成硅基流动API
- 支持多配置保存和切换
- 可设置默认配置

## 技术架构

### 后端技术栈
- **框架**: Node.js + Express
- **数据库**: SQLite
- **AI服务**: OpenAI SDK（兼容硅基流动等API）
- **定时任务**: node-cron
- **网页爬虫**: axios + cheerio
- **其他**: cors, dotenv

### 前端技术栈
- **框架**: Vue 3
- **构建工具**: Vite
- **UI组件库**: Element Plus
- **HTTP客户端**: Axios

## 项目结构

```
content-creation-assistant/
├── backend/                    # 后端服务
│   ├── src/
│   │   ├── config/            # 配置文件
│   │   │   └── index.js       # 主配置文件
│   │   ├── controllers/       # 控制器（预留）
│   │   ├── models/            # 数据模型
│   │   │   └── database.js    # 数据库初始化和操作
│   │   ├── routes/            # API路由
│   │   │   ├── news.js        # 新闻相关路由
│   │   │   ├── config.js      # 配置相关路由
│   │   │   └── task.js        # 任务相关路由
│   │   ├── services/          # 业务逻辑
│   │   │   ├── aiService.js   # AI服务（评分、生成文章）
│   │   │   ├── crawlerService.js  # 爬虫服务
│   │   │   └── newsService.js     # 新闻处理服务
│   │   ├── utils/             # 工具函数（预留）
│   │   └── server.js         # 服务器入口
│   ├── .env                   # 环境变量配置
│   ├── .env.example           # 环境变量示例
│   └── package.json
├── frontend/                   # 前端应用
│   ├── src/
│   │   ├── api/               # API调用
│   │   │   └── index.js       # API封装
│   │   ├── views/             # 页面视图
│   │   │   ├── MonitorView.vue    # 热点监控页面
│   │   │   ├── TopicsView.vue     # 选题筛选页面
│   │   │   ├── ArticlesView.vue   # 已生成文章页面
│   │   │   └── ConfigView.vue     # 系统配置页面
│   │   ├── components/        # 组件（预留）
│   │   ├── App.vue            # 主应用组件
│   │   ├── main.js            # 应用入口
│   │   └── style.css          # 全局样式
│   ├── index.html
│   ├── vite.config.js         # Vite配置
│   └── package.json
├── start.sh                    # 一键启动脚本
├── README.md                   # 项目说明
└── .gitignore
```

## 数据库设计

### news（新闻表）
- id: 新闻ID（主键）
- title: 新闻标题
- content: 新闻内容
- url: 新闻链接（唯一）
- source: 来源平台
- publish_time: 发布时间
- created_at: 采集时间
- score: AI评分（0-100）
- status: 状态（pending/scored/processed）

### articles（文章表）
- id: 文章ID（主键）
- news_id: 关联新闻ID（外键）
- title: 文章标题
- content: 文章内容
- status: 状态（draft/published）
- wechat_media_id: 公众号媒体ID（预留）
- created_at: 创建时间

### ai_configs（AI配置表）
- id: 配置ID（主键）
- base_url: API地址
- api_key: API密钥
- model_name: 模型名称
- is_default: 是否默认配置
- created_at: 创建时间

## API接口文档

### 新闻相关
#### GET /api/news/hot
获取热点新闻列表

**参数**: limit（可选，默认20）

**返回**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "新闻标题",
      "content": "新闻内容",
      "url": "新闻链接",
      "source": "来源",
      "score": 85,
      "created_at": "2024-02-07T00:00:00.000Z"
    }
  ]
}
```

#### GET /api/news/articles
获取已生成文章列表

**参数**: limit（可选，默认20）

**返回**: 同上

#### POST /api/news/generate
根据新闻生成文章

**参数**: newsId

**返回**:
```json
{
  "success": true,
  "data": {
    "title": "文章标题",
    "content": "文章内容",
    "summary": "文章摘要"
  }
}
```

### 配置相关
#### GET /api/config
获取AI配置列表

#### POST /api/config
保存AI配置

**参数**: baseUrl, apiKey, modelName, isDefault

#### DELETE /api/config/:id
删除AI配置

### 任务相关
#### POST /api/task/crawl
手动触发爬取任务

#### POST /api/task/score
手动触发评分任务

#### POST /api/task/generate
手动触发文章生成任务

## 定时任务

系统自动执行以下定时任务：

1. **爬取新闻**: 每30分钟执行一次
2. **评分新闻**: 每35分钟执行一次（爬取后5分钟）
3. **生成文章**: 每2小时执行一次

## 部署说明

### 环境要求
- Node.js 18+
- npm 或 yarn

### 快速启动

1. **安装依赖**
```bash
# 安装后端依赖
cd backend
npm install

# 安装前端依赖
cd ../frontend
npm install
```

2. **配置环境变量**
```bash
cd backend
cp .env.example .env

# 编辑.env文件，填入你的AI配置
# DEFAULT_AI_BASE_URL=https://api.siliconflow.cn/v1
# DEFAULT_AI_API_KEY=your-api-key
# DEFAULT_AI_MODEL=Qwen/Qwen2.5-7B-Instruct
```

3. **启动服务**
```bash
# 方式一：使用启动脚本（同时启动前后端）
./start.sh

# 方式二：分别启动
cd backend
npm run dev

# 新开终端
cd frontend
npm run dev
```

4. **访问应用**
- 前端: http://localhost:5173
- 后端: http://localhost:3001

### 生产环境部署

建议使用PM2进行进程管理：

```bash
# 安装PM2
npm install -g pm2

# 启动后端
cd backend
pm2 start src/server.js --name content-backend

# 启动前端
cd frontend
npm run build
pm2 serve dist --name content-frontend --spa
```

## 使用指南

### 1. 配置AI模型
1. 进入"系统配置"页面
2. 填入AI服务URL、API Key和模型名称
3. 点击"保存配置"
4. 勾选"设为默认"可设置为默认配置

### 2. 监控热点
1. 进入"热点监控"页面
2. 点击"立即爬取"按钮开始采集
3. 查看实时热点列表
4. 点击"查看详情"查看新闻内容
5. 点击"生成文章"立即生成文章

### 3. 筛选选题
1. 进入"选题筛选"页面
2. 选择最低评分阈值（60-90分）
3. 系统自动筛选高价值选题
4. 查看推荐理由
5. 选择感兴趣的主题生成文章

### 4. 管理文章
1. 进入"已生成文章"页面
2. 查看所有生成的文章
3. 点击"查看"阅读完整内容
4. 点击"复制"复制到剪贴板
5. 可直接粘贴到公众号编辑器

## 注意事项

1. **API Key安全**: 请妥善保管API Key，不要提交到版本控制系统
2. **爬虫限制**: 爬虫可能受目标网站反爬机制影响，需定期维护
3. **AI服务**: 建议使用稳定的AI服务API，避免频繁请求导致限流
4. **内容审核**: 生成的内容需要人工审核后发布，确保内容质量
5. **数据备份**: 定期备份SQLite数据库文件

## 未来规划

- [ ] 支持更多内容平台爬取
- [ ] 增加图片生成功能
- [ ] 集成微信公众号草稿箱API
- [ ] 支持多账号管理
- [ ] 增加数据分析功能
- [ ] 支持自定义写作风格
- [ ] 增加文章编辑器
- [ ] 支持批量生成和发布

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎提交Issue。
