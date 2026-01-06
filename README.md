# AI 聊天（渐变风格）

- 支持文字与语音输入（Web Speech API）
- 直接调用 AI API（通过环境变量配置）
- 可部署到 Cloudflare Pages

## 本地运行

```bash
npm i
npm run dev
```

## 环境变量（本地开发）

创建 `.env.local`：

```env
VITE_AI_API_URL=https://api.openai.com/v1/chat/completions
VITE_AI_API_KEY=sk-xxx
VITE_AI_MODEL=gpt-3.5-turbo
```

## 部署到 Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- 在 Pages 设置 → Environment variables 添加：
  - `VITE_AI_API_URL`
  - `VITE_AI_API_KEY`
  - `VITE_AI_MODEL`（可选）

## 功能说明

- 主页：渐变背景 + “进入聊天” + 导航链接
- 聊天页：文字输入 + 按住语音识别（需浏览器支持）
- 语音识别使用 Web Speech API，无需额外服务

## 注意

- 语音识别仅支持现代浏览器（Chrome/Edge 等支持 Web Speech API）
- AI API 调用由前端直接发起，请确保 API KEY 权限合适
