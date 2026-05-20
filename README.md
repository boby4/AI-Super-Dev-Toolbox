# AI Super Dev Toolbox

AI Super Dev Toolbox 是一个基于 Vite、Vue 3、TypeScript 的纯 Web 工具箱 MVP。当前版本聚焦浏览器端体验与模拟 AI Provider，适合先完成界面、路由、状态和部署链路验证。

## 安装

项目使用 pnpm 管理依赖：

```bash
pnpm install
```

## Web 启动

启动本地 Web 开发服务器：

```bash
pnpm dev
```

默认会由 Vite 输出本地访问地址，通常是 `http://localhost:5173`。

## 打包

生成生产构建：

```bash
pnpm build
```

构建产物会输出到 `dist/` 目录。

## 预览

本地预览生产构建：

```bash
pnpm preview
```

预览前请先执行 `pnpm build`。

## 测试

运行测试：

```bash
pnpm test
```

如需开发时持续监听测试，可运行：

```bash
pnpm test:watch
```

## 部署

项目可部署到 Vercel。仓库已包含 `vercel.json`，其中配置了单页应用 rewrite：所有路径都会回退到 `/index.html`，保证刷新子路由时仍由前端路由接管。

生产部署命令：

```bash
vercel --prod
```

更多部署步骤见 `deploy.md`。

## 环境变量

示例文件见 `.env.example`。

纯 Web 端只允许使用 `VITE_` 前缀变量，因为这些变量会被 Vite 注入浏览器端代码。不要在前端环境变量中放置真实 AI API Key、私钥或其他敏感凭据。

当前示例变量：

```bash
VITE_APP_NAME="AI Super Dev Toolbox"
VITE_AI_PROVIDER="mock"
```

如果未来需要接入真实 AI 服务，建议新增后端接口，由后端读取真实密钥并代理请求。

## Electron 启动方式说明

当前项目是纯 Web MVP，不包含 Electron 主进程、预加载脚本或桌面端打包配置，因此没有 Electron 启动命令。

如未来新增 Electron 版本，应单独补充桌面端入口、构建脚本和运行说明，并与 Web 部署说明分开维护。
