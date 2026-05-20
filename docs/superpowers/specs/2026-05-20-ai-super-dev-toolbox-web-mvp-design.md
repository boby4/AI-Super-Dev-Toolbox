# AI Super Dev Toolbox Web MVP 设计文档

日期：2026-05-20

## 目标

创建 AI Super Dev Toolbox 的第一版纯 Web 应用：一个可部署、SaaS 风格、后续可以持续承载独立 AI 工具模块的 Vue 应用底座。

第一版重点是最小但偏生产化的 Web 工作台，而不是一次性做完整工具套件。它必须能本地运行、能部署到 Vercel，并且可以按模块持续扩展。

## 范围

Web MVP 包含：

- Vue 3、Vite、TypeScript 应用骨架。
- Pinia 与 Vue Router，路由使用 `createWebHistory`。
- 暗黑 SaaS 工作台布局：左侧导航、顶部 AI Command Bar、中间工作区、右侧 AI 结果区。
- 统一设计 token，使用 CSS Variables 管理颜色、间距、圆角、阴影和动效。
- TailwindCSS、UnoCSS、Element Plus、lucide-vue-next 基础配置。
- 模块化 `src/modules` 结构，首版包含 dashboard 模块，并为未来工具模块预留扩展方式。
- 轻量 AI Provider 抽象层，提供 `generateText`、`generateCode`、`generateImage`。
- Prompt System，用于可复用提示词定义和变量渲染。
- Mock AI adapter，用于纯 Web 本地开发，不暴露真实 API Key。
- 部署相关文件：`vercel.json`、`.env.example`、`README.md`、`deploy.md`。

## 非目标

本版本不包含：

- Electron 运行时、preload 脚本、桌面端打包或 IPC。
- 真实服务端 AI Key 管理。
- 用户登录、计费、团队、后端持久化。
- SQL CRUD、PPT 生成器、海报生成器、web-to-app 等完整工具实现。
- Monaco Editor 首屏集成。

Electron 可以作为后续独立阶段加入，届时复用 Web UI 和 store，但不能把 Node API 引入浏览器代码。

## 架构

项目采用 Web First 结构：

```text
src/
  app/
    layouts/
    router/
    store/
    styles/
  components/
    common/
    feedback/
  modules/
    dashboard/
      components/
      pages/
      hooks/
      services/
      store/
      prompts/
      types/
  services/
    ai-provider/
    prompt-system/
  types/
```

`app` 目录负责应用级能力：布局、路由、全局样式和根 store 初始化。`modules` 目录负责功能模块。共享 AI 与 Prompt 基础设施放在 `src/services`，让未来模块依赖稳定接口，而不是直接耦合具体厂商。

## UI 设计

首屏就是实际工作台，不做营销型落地页。

布局包含：

- 左侧导航：产品名称、模块导航、状态区域。
- 顶部命令栏：紧凑 AI 指令输入和上下文操作。
- 中间工作区：dashboard 内容与模块入口卡片。
- 右侧结果区：AI 输出预览、历史占位、空状态、加载状态和错误状态。

默认主题为暗黑风。颜色通过 CSS Variables 定义，并匹配宪章中的配色：

- 主色：`#7C3AED`、`#8B5CF6`
- 背景：`#0B1020`、`#111827`、`#18181B`
- 文字：`#FFFFFF`、`#A1A1AA`

卡片使用半透明背景、边框、blur、hover 反馈和 200ms 到 300ms 过渡动效。整体 UI 要克制、工作导向、信息密度适中，并保持 SaaS 产品的可读性。

## 路由

Vue Router 使用 `createWebHistory`。

初始路由：

- `/` 重定向到 `/dashboard`。
- `/dashboard` 加载 dashboard 模块。

后续工具模块通过轻量 route manifest 模式注册路由，保持每个模块独立。

`vercel.json` 将所有路径 rewrite 到 `/index.html`，支持 SPA 刷新不 404。

## 状态管理

Pinia store 要保持小而清晰。

初始 store：

- App shell store：侧边栏折叠状态、当前模块元信息。
- AI workspace store：当前 prompt 输入、最新 mock 结果、加载状态、错误状态。

模块级 store 保留在各自模块目录中。

## AI Provider

AI Provider 是浏览器安全的抽象层：

```ts
generateText(input)
generateCode(input)
generateImage(input)
```

第一版使用 mock adapter，返回确定性的本地响应。接口层支持 `openai`、`claude`、`deepseek` 等 provider 元信息，但本阶段不在浏览器中发起真实 AI API 请求。

这样可以避免通过 `VITE_*` 变量泄露敏感 Key。后续可以在独立后端或 Edge Function 阶段加入安全的 provider 执行层。

## Prompt System

Prompt System 负责可复用 prompt 模板和变量渲染。

它支持：

- Prompt 模板 id、标题、描述和分类。
- `{task}`、`{language}` 等模板变量。
- 为 AI Provider 调用生成渲染后的 prompt。

dashboard 可以使用一个默认 command prompt 展示流程，但不绑定真实模型。

## 错误与加载状态

UI 包含可复用反馈组件：

- Loading
- Empty state
- Error state

AI 操作需要先设置 loading 状态，再渲染 mock 结果或用户友好的错误提示。只写 `console.error` 不算完成用户侧错误处理。

## 部署

项目必须生成：

- `package.json`
- `vite.config.ts`
- `tsconfig.json`
- `vercel.json`
- `.env.example`
- `README.md`
- `deploy.md`

必备命令：

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

Vercel 部署命令：

```bash
vercel --prod
```

## 测试与验证

MVP 最低验证要求：

- TypeScript 构建通过。
- Vite 生产构建通过。
- 应用可以在本地浏览器打开。
- preview 模式下刷新 `/dashboard` 不出现应用级路由失败。

视觉验证需要检查 1280、1440、1920 左右的桌面宽度。第一版只要求平板兼容，不做手机优先布局。

## 风险

- TailwindCSS 和 UnoCSS 同时存在，可能产生样式使用方式重叠。缓解方式：用 CSS Variables 管理 token，克制使用 utility class。
- 浏览器直接调用真实 AI API 会暴露 Key。缓解方式：本阶段只使用 mock adapter。
- 工具模块列表很大，容易过早铺满目录。缓解方式：只创建 dashboard 模块，并定义模块目录模式，不填充所有未来模块。
- UI 打磨容易扩大范围。缓解方式：先交付干净一致的工作台，再逐步优化模块体验。

## 验收标准

Web MVP 满足以下条件即可验收：

- 应用可以通过文档中的 pnpm 命令安装、运行、构建和预览。
- 首屏是可用的 SaaS 工作台。
- Router、Pinia、主题 token、AI Provider 抽象层、Prompt System 已存在且类型完整。
- Vercel SPA rewrite 已配置。
- 不创建 Electron 运行时代码。
- 本地使用不需要真实 API Key。
