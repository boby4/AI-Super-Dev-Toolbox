# 部署说明

本文档说明 AI Super Dev Toolbox 纯 Web MVP 的本地运行、构建预览和 Vercel 生产部署流程。

## 安装

```bash
pnpm install
```

## 运行

启动本地开发服务器：

```bash
pnpm dev
```

Vite 会在终端输出本地访问地址，通常是 `http://localhost:5173`。

## 构建

生成生产构建：

```bash
pnpm build
```

构建产物位于 `dist/`。

## 预览

本地预览生产构建：

```bash
pnpm preview
```

请先执行 `pnpm build`，再启动预览服务。

## Vercel 生产部署

确认已安装并登录 Vercel CLI 后，执行：

```bash
vercel --prod
```

建议在部署前本地运行：

```bash
pnpm build
pnpm test
```

## 路由 Rewrite 说明

项目使用前端路由。为了避免刷新子路由时出现 404，`vercel.json` 已配置：

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

该配置会将所有请求回退到 `/index.html`，再由浏览器端路由解析具体页面。

## 环境变量说明

示例文件见 `.env.example`。

纯 Web 端只允许使用 `VITE_` 前缀变量，因为这些变量会被打包进浏览器端代码。不要在前端环境变量中配置真实 AI API Key、私钥或其他敏感凭据。

当前示例：

```bash
VITE_APP_NAME="AI Super Dev Toolbox"
VITE_AI_PROVIDER="mock"
```

如需接入真实 AI Provider，请通过后端服务代理请求，并在后端安全保存密钥。
