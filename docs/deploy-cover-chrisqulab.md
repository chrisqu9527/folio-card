# 部署到 `https://cover.chrisqulab.com`

封面工坊（`/studio`）的排版、安全区预览、Canvas 渲染与 PNG/ZIP 导出全部在浏览器本地完成，无需后端数据库。

## 方案 A：Cloudflare Pages（与 `red.chrisqulab.com` 同后台）

1. 打开 [Cloudflare 控制台](https://dash.cloudflare.com/) → **Workers 和 Pages** → **创建** → **Pages** → **连接到 Git**。
2. 选择仓库 `chrisqu9527/folio-card`，分支选 `feat/cover-studio`（合入主干后改为 `main`）。
3. 构建参数：
   - **构建命令**：`npm run data:sync && npx vite build`
   - **构建输出目录**：`.output/public`
   - **环境变量**：
     - `NODE_VERSION` = `22`
     - `NITRO_PRESET` = `cloudflare_pages`
4. 部署完成后，在 **自定义域** 填入 **`cover.chrisqulab.com`**，Cloudflare 自动完成 DNS 解析与 HTTPS 证书签发。

## 方案 B：Vercel（已内置 `vercel.json`）

1. 登录 [Vercel](https://vercel.com/) → **Add New Project** → 导入 `chrisqu9527/folio-card`（分支选 `feat/cover-studio`）。
2. 构建命令已通过仓库根目录 `vercel.json` 自动配置，直接点击 **Deploy**。
3. 部署完成后，在 **Settings → Domains** 添加 **`cover.chrisqulab.com`**，按 Vercel 提示去 Cloudflare DNS 添加一条 `CNAME` 记录即可。

## 上线后入口

- 封面工坊：`https://cover.chrisqulab.com/studio`
- FOLIO 画风库：`https://cover.chrisqulab.com/`
