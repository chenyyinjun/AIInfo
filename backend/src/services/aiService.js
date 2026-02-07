import OpenAI from 'openai';
import config from '../config/index.js';

let openaiClient = null;

export function initAI(configOverride = {}) {
  const aiConfig = {
    baseUrl: configOverride.baseUrl || config.ai.baseUrl,
    apiKey: configOverride.apiKey || config.ai.apiKey,
    model: configOverride.model || config.ai.model
  };

  openaiClient = new OpenAI({
    baseURL: aiConfig.baseUrl,
    apiKey: aiConfig.apiKey
  });

  return { client: openaiClient, model: aiConfig.model };
}

export async function scoreTopic(newsContent) {
  if (!openaiClient) {
    initAI();
  }

  try {
    const prompt = `请根据以下内容，从话题热度（0-100）、争议性（0-100）、可延展性（0-100）三个维度打分，并给出总分（0-100）。

内容：${newsContent}

请以JSON格式返回，格式如下：
{
  "热度": 分数,
  "争议性": 分数,
  "可延展性": 分数,
  "总分": 分数,
  "理由": "简短说明打分理由"
}`;

    const response = await openaiClient.chat.completions.create({
      model: config.ai.model,
      messages: [
        { role: 'system', content: '你是一个专业的内容分析师，擅长评估新闻话题的价值。' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7
    });

    const content = response.choices[0].message.content;
    
    try {
      const result = JSON.parse(content);
      return result;
    } catch (e) {
      return {
        热度: 50,
        争议性: 50,
        可延展性: 50,
        总分: 50,
        理由: content
      };
    }
  } catch (error) {
    console.error('AI评分失败:', error);
    return {
      热度: 50,
      争议性: 50,
      可延展性: 50,
      总分: 50,
      理由: '评分服务暂时不可用'
    };
  }
}

export async function generateArticle(newsItem, userConfig = {}) {
  if (!openaiClient) {
    initAI(userConfig);
  }

  const model = userConfig.model || config.ai.model;

  try {
    const prompt = `请根据以下新闻素材，写一篇完整的公众号文章。

新闻标题：${newsItem.title}
新闻内容：${newsItem.content}
来源：${newsItem.source}

文章要求：
1. 标题要吸引人，符合公众号标题风格
2. 内容要有深度分析，不能只是简单复述新闻
3. 语言风格要通俗易懂，适合大众阅读
4. 文章结构要有清晰的逻辑层次
5. 字数在800-1500字之间

请以JSON格式返回，格式如下：
{
  "title": "文章标题",
  "content": "文章正文内容（纯文本，不包含markdown格式）",
  "summary": "文章摘要（50字以内）"
}`;

    const response = await openaiClient.chat.completions.create({
      model: model,
      messages: [
        { role: 'system', content: '你是一个专业的公众号内容创作者，擅长写出受欢迎的文章。' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.8
    });

    const content = response.choices[0].message.content;
    
    try {
      const result = JSON.parse(content);
      return result;
    } catch (e) {
      return {
        title: newsItem.title,
        content: content,
        summary: newsItem.content?.substring(0, 50) || ''
      };
    }
  } catch (error) {
    console.error('AI生成文章失败:', error);
    throw new Error('文章生成失败');
  }
}
