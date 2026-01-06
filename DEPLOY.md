# 部署到 Cloudflare Pages（详细步骤）

## 1️⃣ 把代码推到 GitHub/GitLab（推荐）

### 1.1 初始化 Git（如果还没做）
```bash
cd ai-chat-cloudflare
git init
git add .
git commit -m "initial: AI chat with gradient UI and voice input"
```

### 1.2 在 GitHub 创建仓库
- 登录 https://github.com
- 点击 “New repository”
- 填写仓库名（例如 `ai-chat-cloudflare`）
- 设为 Public（免费用户只能部署 Public 仓库到 Pages）
- 不要勾选 “Initialize this repository with a README”

### 1.3 推送到 GitHub
```bash
git remote add origin https://github.com/你的用户名/ai-chat-cloudflare.git
git branch -M main
git push -u origin main
```

> 如果用 GitLab/Bitbucket，把 remote URL 换成对应仓库地址即可。

---

## 2️⃣ 在 Cloudflare Pages 创建项目

### 2.1 登录 Cloudflare Dashboard
- 打开 https://dash.cloudflare.com
- 左侧菜单 → “Pages”

### 2.2 创建 Pages 项目
- 点击 “Create a project”
- 选择 “Connect to Git”
- 授权你的 Git 账号（GitHub/GitLab）
- 选择刚创建的仓库 `ai-chat-cloudflare`

### 2.3 构建配置
- **Framework preset**: Vite
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory**: （留空）

> 如果没有 Vite 预设，选 “None” 也可以，只要上面三项填对就行。

### 2.4 保存并部署
- 点击 “Save and Deploy”
- Cloudflare 会自动拉取代码、运行 `npm i`、执行 `npm run build`、部署 `dist` 目录
- 首次部署需要 1–2 分钟，完成后会给你一个 `*.pages.dev` 域名

---

## 3️⃣ 配置环境变量（AI API）

### 3.1 进入项目设置
- 在 Pages 项目页面 → “Settings” 标签
- 找到 “Environment variables”

### 3.2 添加变量
逐条添加以下三个变量（变量名要完全一致）：

| Variable name | Value | 说明 |
|---|---|---|
| `VITE_AI_API_URL` | `https://api.openai.com/v1/chat/completions` | OpenAI API 地址 |
| `VITE_AI_API_KEY` | `sk-xxxxx` | 你的 OpenAI API Key |
| `VITE_AI_MODEL` | `gpt-3.5-turbo` | 模型名（可选，默认 gpt-3.5-turbo） |

> 注意：变量名必须以 `VITE_` 开头，Vite 才能在构建时注入到前端。

### 3.3 重新部署
- 回到 “Deployments” 标签
- 点击 “Retry deployment” 或 “Create new deployment”
- 环境变量会在构建时生效

---

## 4️⃣ 验证功能

### 4.1 打开站点
- 用 Cloudflare 给的 `*.pages.dev` 域名访问
- 看到渐变主页，点击 “进入聊天”

### 4.2 测试文字与语音
- 输入文字 → 发送
- 按住麦克风说话 → 松开自动填入 → 发送

### 4.3 检查 API 调用
- 打开浏览器开发者工具 → Network
- 看到对 `api.openai.com` 的请求，说明环境变量生效

---

## 5️⃣ 常见问题

### Q: 构建失败？
- 检查 `package.json` 里是否有 `"type": "module"` 和正确的依赖
- 确认 `vite.config.js` 存在且正确

### Q: 语音不工作？
- 语音识别仅支持支持 Web Speech API 的浏览器（Chrome/Edge）
- 必须在 HTTPS 环境下（Cloudflare Pages 默认 HTTPS）

### Q: AI 返回错误？
- 检查环境变量名是否正确（大小写、前缀 VITE_）
- 检查 API Key 是否有效、额度是否充足
- 查看 Network 请求报错信息

### Q: 想换 AI 厂商？
- 修改 `VITE_AI_API_URL` 为其他厂商的地址
- 可能需要调整请求体格式（在 `src/pages/Chat.jsx` 的 `send` 函数里）

---

## 6️⃣（可选）绑定自定义域名

- 在 Pages 项目 → “Custom domains”
- 添加你的域名（例如 `chat.yourdomain.com`）
- 按提示在 DNS 里添加 CNAME 记录指向 Cloudflare
- Cloudflare 会自动签发免费 SSL 证书

---

## 7️⃣（可选）自动化部署

- 每次往 Git 仓库 `main` 分支 push，Cloudflare 会自动重新部署
- 如需手动触发，在 “Deployments” → “Retry deployment”

---

## 🎉 完成

现在你有了一个：
- 渐变主页 + 导航链接
- 文字/语音 AI 聊天
- 可直接部署到 Cloudflare Pages
- 支持环境变量配置 API

祝你使用愉快！有问题随时问我。
