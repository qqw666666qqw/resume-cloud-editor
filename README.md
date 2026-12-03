# Resume Cloud Editor（空壳前端 + GitHub 私有仓库同步）

纯空壳多版本简历编辑器，网页本身不包含任何个人姓名、联系方式、经历或证件照。所有简历数据与证件照都存在你自己的 **GitHub 私有仓库**（`resume-workspace.json`）中，每次同步自动产生一条 Git Commit 历史，可随时回溯与恢复。

## 架构亮点

- **零隐私泄露前端**：`public/` 可安全部署到公开网址；页面带 `noindex` 标记，未登录前只渲染登录卡片，退出登录立即清空内存与本机草稿。
- **双模式读写**：
  1. **云端代理 + 密码登录（推荐，跨设备/跨网络最稳）**：部署到 Cloudflare Pages 或 Vercel 后，服务端保存 `GITHUB_TOKEN` 并转发 GitHub API；你在任意设备、任意网络只需输入自己设定的 `APP_PASSWORD`（签发 `HttpOnly` Cookie），浏览器永不接触 GitHub 令牌。
  2. **GitHub 令牌直连（纯静态兜底）**：如部署到 GitHub Pages 等无后端环境，可直接输入 Fine-grained PAT 读写私有仓库。
- **多设备冲突保护与 Git 历史回滚**：每次写入校验 Git Blob `sha`，不同设备同时编辑不会静默覆盖；内置「历史版本」抽屉，可预览并一键恢复任意历史提交。

## 快速上线步骤（推荐 Cloudflare Pages）

### 1. 创建私有数据仓库与最小权限令牌
1. 在 GitHub 新建一个 **Private（私有）** 仓库，例如 `resume-vault`（勾选 Add a README file 即可自动初始化 `main` 分支）。
2. 打开 GitHub `Settings -> Developer settings -> Personal access tokens -> Fine-grained tokens -> Generate new token`：
   - **Repository access**：选择 `Only select repositories` -> 仅勾选 `resume-vault`。
   - **Repository permissions -> Contents**：选择 `Read and write`。
   - 生成并复制令牌（`github_pat_...`）。

### 2. 部署本目录到 Cloudflare Pages（或 Vercel）
将本目录 `resume-cloud` 推送到你自己的代码仓库（因为本目录不含任何个人简历信息，公开或私有仓库均可）：

- **Cloudflare Pages（推荐，国内/公司网络连通性更好）**：
  1. 登录 Cloudflare Dashboard -> `Workers & Pages` -> `Create` -> `Pages` -> 连接代码仓库。
  2. **Build command** 留空，**Build output directory** 填 `public`（`functions/api/[[path]].js` 会自动生效）。
  3. 在 `Settings -> Environment variables` 中添加以下 4 个加密变量（Production & Preview 都配置）：
     - `APP_PASSWORD`：你自己设定的网页登录密码
     - `SESSION_SECRET`：随机 32 位以上字符串（用于签名登录 Cookie）
     - `GITHUB_TOKEN`：第 1 步生成的 Fine-grained PAT
     - `GITHUB_REPO`：`你的用户名/resume-vault`
  4. 重新触发一次部署即可访问（绑定自定义域名体验更佳）。

- **Vercel（备选）**：
  1. 导入代码仓库，Framework Preset 选 `Other`（`vercel.json` 与 `api/index.js` 已配置好）。
  2. 在 `Settings -> Environment Variables` 配置上述同样的 4 个变量并部署。

### 3. 导入已有简历并初始化首次提交
1. 在本机运行 `npm run export-seed` 生成多版本种子 JSON（默认输出到已 gitignore 的 `../resume/html/generated/resume-workspace-seed.json`）。
2. 打开你部署好的网址，输入 `APP_PASSWORD` 登录。
3. 首次进入点击「导入本地简历 JSON 并初始化」，选中刚才生成的 `resume-workspace-seed.json`，即自动完成首次 Git 提交并进入编辑界面。

## 本地开发与测试

```bash
cp .env.example .env   # 填入你的测试配置
npm test               # 运行认证、冲突检测、历史回溯与无 PII 检查测试
npm run dev            # 本地启动 http://127.0.0.1:8787
```
