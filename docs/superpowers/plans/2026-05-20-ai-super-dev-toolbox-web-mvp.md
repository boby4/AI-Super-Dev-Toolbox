# AI Super Dev Toolbox Web MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 创建一个纯 Web、可本地运行、可 Vercel 部署的 AI Super Dev Toolbox SaaS 工作台 MVP。

**Architecture:** 使用 Vue 3 + Vite + TypeScript 构建 Web First 应用。`src/app` 管理应用壳、路由、store 和主题，`src/modules/dashboard` 承载首屏模块，`src/services` 提供浏览器安全的 AI Provider 与 Prompt System 抽象。

**Tech Stack:** Vue 3、Vite、TypeScript、Pinia、Vue Router、Vitest、TailwindCSS、UnoCSS、Element Plus、lucide-vue-next、pnpm、Vercel。

---

## 文件结构

首版创建以下文件：

- `package.json`：项目脚本与依赖。
- `index.html`：Vite HTML 入口。
- `vite.config.ts`：Vite、Vue、UnoCSS、Vitest 配置。
- `tsconfig.json`、`tsconfig.app.json`、`tsconfig.node.json`：TypeScript 配置。
- `vercel.json`：SPA history 路由 rewrite。
- `.env.example`：Web 安全环境变量示例。
- `.gitignore`：忽略依赖、构建产物、本地环境和 brainstorming 临时文件。
- `README.md`：中文项目说明。
- `deploy.md`：中文 Vercel 部署说明。
- `src/main.ts`：Vue 应用入口。
- `src/App.vue`：根组件。
- `src/vite-env.d.ts`：Vite 类型声明。
- `src/app/router/index.ts`：路由创建与模块路由接入。
- `src/app/store/index.ts`：Pinia 创建。
- `src/app/store/app-shell.store.ts`：应用壳状态。
- `src/app/store/ai-workspace.store.ts`：AI 工作区状态。
- `src/app/layouts/AppShell.vue`：主工作台布局。
- `src/app/styles/tokens.css`：设计 token。
- `src/app/styles/main.css`：全局样式与 Tailwind 层。
- `src/components/common/AppCard.vue`：统一卡片。
- `src/components/common/IconButton.vue`：统一图标按钮。
- `src/components/feedback/EmptyState.vue`：空状态。
- `src/components/feedback/ErrorState.vue`：错误状态。
- `src/components/feedback/LoadingState.vue`：加载状态。
- `src/services/ai-provider/types.ts`：AI Provider 类型。
- `src/services/ai-provider/mock-adapter.ts`：Mock AI adapter。
- `src/services/ai-provider/index.ts`：AI Provider 对外接口。
- `src/services/ai-provider/ai-provider.spec.ts`：AI Provider 单元测试。
- `src/services/prompt-system/types.ts`：Prompt 类型。
- `src/services/prompt-system/templates.ts`：默认 prompt 模板。
- `src/services/prompt-system/render.ts`：模板渲染。
- `src/services/prompt-system/prompt-system.spec.ts`：Prompt System 单元测试。
- `src/modules/dashboard/routes.ts`：dashboard 模块路由。
- `src/modules/dashboard/pages/DashboardPage.vue`：工作台首屏。
- `src/modules/dashboard/components/CommandBar.vue`：AI 指令输入。
- `src/modules/dashboard/components/ModuleGrid.vue`：模块入口卡片。
- `src/modules/dashboard/components/ResultPanel.vue`：AI 结果区。
- `src/modules/dashboard/types/index.ts`：dashboard 类型。

---

## Task 1: 项目基础配置

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `tsconfig.node.json`
- Create: `src/vite-env.d.ts`
- Create: `.gitignore`

- [ ] **Step 1: 创建项目配置文件**

`package.json`：

```json
{
  "name": "ai-super-dev-toolbox",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@unocss/reset": "^0.65.4",
    "@vueuse/core": "^13.3.0",
    "element-plus": "^2.9.11",
    "lucide-vue-next": "^0.511.0",
    "pinia": "^3.0.2",
    "vue": "^3.5.14",
    "vue-router": "^4.5.1"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.2.4",
    "@vue/test-utils": "^2.4.6",
    "autoprefixer": "^10.4.21",
    "jsdom": "^26.1.0",
    "tailwindcss": "^3.4.17",
    "typescript": "~5.8.3",
    "unocss": "^0.65.4",
    "vite": "^6.3.5",
    "vitest": "^3.1.4",
    "vue-tsc": "^2.2.10"
  },
  "packageManager": "pnpm@10.11.0"
}
```

`index.html`：

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="AI Super Dev Toolbox Web 工作台" />
    <title>AI Super Dev Toolbox</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

`vite.config.ts`：

```ts
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [vue(), UnoCSS()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
```

`tsconfig.json`：

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

`tsconfig.app.json`：

```json
{
  "extends": "@vue/tsconfig/tsconfig.dom.json",
  "compilerOptions": {
    "composite": true,
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    },
    "types": ["vite/client", "vitest/globals"]
  },
  "include": ["src/**/*.ts", "src/**/*.tsx", "src/**/*.vue"]
}
```

`tsconfig.node.json`：

```json
{
  "compilerOptions": {
    "composite": true,
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "types": ["node"],
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["vite.config.ts"]
}
```

`src/vite-env.d.ts`：

```ts
/// <reference types="vite/client" />
```

`.gitignore`：

```gitignore
node_modules/
dist/
.env
.env.local
.env.*.local
.DS_Store
*.log
.vite/
.turbo/
.superpowers/brainstorm/
```

- [ ] **Step 2: 安装依赖**

Run:

```bash
pnpm install
```

Expected: 依赖安装完成并生成 `pnpm-lock.yaml`。

- [ ] **Step 3: 验证基础配置**

Run:

```bash
pnpm test
```

Expected: 如果还没有测试文件，Vitest 输出 `No test files found` 并以非 0 退出；这是当前阶段可接受结果，后续任务会加入测试。

- [ ] **Step 4: 提交基础配置**

```bash
git add package.json pnpm-lock.yaml index.html vite.config.ts tsconfig.json tsconfig.app.json tsconfig.node.json src/vite-env.d.ts .gitignore
git commit -m "chore: scaffold web project config"
```

---

## Task 2: Prompt System

**Files:**
- Create: `src/services/prompt-system/types.ts`
- Create: `src/services/prompt-system/templates.ts`
- Create: `src/services/prompt-system/render.ts`
- Create: `src/services/prompt-system/index.ts`
- Create: `src/services/prompt-system/prompt-system.spec.ts`

- [ ] **Step 1: 写失败测试**

`src/services/prompt-system/prompt-system.spec.ts`：

```ts
import { describe, expect, it } from 'vitest'
import { getPromptTemplate, renderPrompt } from './index'

describe('prompt system', () => {
  it('renders template variables into prompt content', () => {
    const result = renderPrompt('dashboard-command', {
      task: '生成一个登录页',
      language: '中文',
    })

    expect(result.templateId).toBe('dashboard-command')
    expect(result.content).toContain('生成一个登录页')
    expect(result.content).toContain('中文')
  })

  it('throws a readable error when template is missing', () => {
    expect(() => renderPrompt('missing-template', {})).toThrow('Prompt template not found: missing-template')
  })

  it('returns template metadata by id', () => {
    const template = getPromptTemplate('dashboard-command')

    expect(template.title).toBe('工作台 AI 指令')
    expect(template.variables).toEqual(['task', 'language'])
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```bash
pnpm test src/services/prompt-system/prompt-system.spec.ts
```

Expected: FAIL，原因是 `./index` 模块不存在。

- [ ] **Step 3: 实现 Prompt System**

`src/services/prompt-system/types.ts`：

```ts
export type PromptCategory = 'dashboard' | 'code' | 'document' | 'content'

export interface PromptTemplate {
  id: string
  title: string
  description: string
  category: PromptCategory
  variables: string[]
  content: string
}

export interface RenderedPrompt {
  templateId: string
  title: string
  content: string
  variables: Record<string, string>
}
```

`src/services/prompt-system/templates.ts`：

```ts
import type { PromptTemplate } from './types'

export const promptTemplates: PromptTemplate[] = [
  {
    id: 'dashboard-command',
    title: '工作台 AI 指令',
    description: '将用户输入转换为结构化 AI 工作台任务。',
    category: 'dashboard',
    variables: ['task', 'language'],
    content: [
      '你是 AI Super Dev Toolbox 的工作台助手。',
      '请使用 {language} 回复。',
      '用户任务：{task}',
      '输出要求：先给出简短理解，再给出可执行建议。',
    ].join('\n'),
  },
]
```

`src/services/prompt-system/render.ts`：

```ts
import { promptTemplates } from './templates'
import type { PromptTemplate, RenderedPrompt } from './types'

export function getPromptTemplate(templateId: string): PromptTemplate {
  const template = promptTemplates.find((item) => item.id === templateId)

  if (!template) {
    throw new Error(`Prompt template not found: ${templateId}`)
  }

  return template
}

export function renderPrompt(templateId: string, variables: Record<string, string>): RenderedPrompt {
  const template = getPromptTemplate(templateId)
  const content = template.variables.reduce((current, key) => {
    return current.replaceAll(`{${key}}`, variables[key] ?? '')
  }, template.content)

  return {
    templateId: template.id,
    title: template.title,
    content,
    variables,
  }
}
```

`src/services/prompt-system/index.ts`：

```ts
export { getPromptTemplate, renderPrompt } from './render'
export { promptTemplates } from './templates'
export type { PromptCategory, PromptTemplate, RenderedPrompt } from './types'
```

- [ ] **Step 4: 运行测试确认通过**

Run:

```bash
pnpm test src/services/prompt-system/prompt-system.spec.ts
```

Expected: PASS，3 个测试通过。

- [ ] **Step 5: 提交 Prompt System**

```bash
git add src/services/prompt-system
git commit -m "feat: add prompt system"
```

---

## Task 3: AI Provider 抽象层

**Files:**
- Create: `src/services/ai-provider/types.ts`
- Create: `src/services/ai-provider/mock-adapter.ts`
- Create: `src/services/ai-provider/index.ts`
- Create: `src/services/ai-provider/ai-provider.spec.ts`

- [ ] **Step 1: 写失败测试**

`src/services/ai-provider/ai-provider.spec.ts`：

```ts
import { describe, expect, it } from 'vitest'
import { createMockAiProvider } from './index'

describe('ai provider', () => {
  it('generates deterministic text with mock provider', async () => {
    const provider = createMockAiProvider()
    const result = await provider.generateText({
      prompt: '创建一个仪表盘',
      mode: 'text',
    })

    expect(result.provider).toBe('mock')
    expect(result.content).toContain('创建一个仪表盘')
    expect(result.usage.totalTokens).toBeGreaterThan(0)
  })

  it('generates deterministic code with mock provider', async () => {
    const provider = createMockAiProvider()
    const result = await provider.generateCode({
      prompt: 'Vue 组件',
      mode: 'code',
      language: 'vue',
    })

    expect(result.content).toContain('```vue')
  })

  it('generates image placeholder metadata with mock provider', async () => {
    const provider = createMockAiProvider()
    const result = await provider.generateImage({
      prompt: '暗黑 SaaS 工作台',
      mode: 'image',
    })

    expect(result.content).toContain('mock-image://')
  })
})
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```bash
pnpm test src/services/ai-provider/ai-provider.spec.ts
```

Expected: FAIL，原因是 `./index` 模块不存在。

- [ ] **Step 3: 实现 AI Provider**

`src/services/ai-provider/types.ts`：

```ts
export type AiProviderId = 'mock' | 'openai' | 'claude' | 'deepseek'
export type AiGenerationMode = 'text' | 'code' | 'image'

export interface AiGenerateInput {
  prompt: string
  mode: AiGenerationMode
  language?: string
}

export interface AiGenerateResult {
  id: string
  provider: AiProviderId
  mode: AiGenerationMode
  content: string
  createdAt: string
  usage: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
}

export interface AiProvider {
  id: AiProviderId
  generateText(input: AiGenerateInput): Promise<AiGenerateResult>
  generateCode(input: AiGenerateInput): Promise<AiGenerateResult>
  generateImage(input: AiGenerateInput): Promise<AiGenerateResult>
}
```

`src/services/ai-provider/mock-adapter.ts`：

```ts
import type { AiGenerateInput, AiGenerateResult, AiProvider } from './types'

function estimateTokens(value: string): number {
  return Math.max(1, Math.ceil(value.length / 4))
}

function createResult(input: AiGenerateInput, content: string): AiGenerateResult {
  const promptTokens = estimateTokens(input.prompt)
  const completionTokens = estimateTokens(content)

  return {
    id: `mock-${Date.now()}`,
    provider: 'mock',
    mode: input.mode,
    content,
    createdAt: new Date().toISOString(),
    usage: {
      promptTokens,
      completionTokens,
      totalTokens: promptTokens + completionTokens,
    },
  }
}

export function createMockAiProvider(): AiProvider {
  return {
    id: 'mock',
    async generateText(input) {
      return createResult(input, `已理解你的任务：${input.prompt}\n\n建议先拆成目标、输入、输出和验收标准。`)
    },
    async generateCode(input) {
      const language = input.language ?? 'ts'
      const content = [
        `\`\`\`${language}`,
        '// Mock provider 仅用于本地预览，不代表真实模型输出。',
        `export const task = ${JSON.stringify(input.prompt)}`,
        '```',
      ].join('\n')

      return createResult({ ...input, mode: 'code' }, content)
    },
    async generateImage(input) {
      return createResult({ ...input, mode: 'image' }, `mock-image://${encodeURIComponent(input.prompt)}`)
    },
  }
}
```

`src/services/ai-provider/index.ts`：

```ts
export { createMockAiProvider } from './mock-adapter'
export type { AiGenerateInput, AiGenerateResult, AiGenerationMode, AiProvider, AiProviderId } from './types'
```

- [ ] **Step 4: 运行测试确认通过**

Run:

```bash
pnpm test src/services/ai-provider/ai-provider.spec.ts
```

Expected: PASS，3 个测试通过。

- [ ] **Step 5: 提交 AI Provider**

```bash
git add src/services/ai-provider
git commit -m "feat: add mock ai provider"
```

---

## Task 4: 应用入口、路由和 Store

**Files:**
- Create: `src/main.ts`
- Create: `src/App.vue`
- Create: `src/app/router/index.ts`
- Create: `src/app/store/index.ts`
- Create: `src/app/store/app-shell.store.ts`
- Create: `src/app/store/ai-workspace.store.ts`
- Create: `src/modules/dashboard/routes.ts`

- [ ] **Step 1: 创建路由与 store 基础**

`src/app/store/index.ts`：

```ts
import { createPinia } from 'pinia'

export const pinia = createPinia()
```

`src/app/store/app-shell.store.ts`：

```ts
import { defineStore } from 'pinia'

export interface ModuleNavItem {
  id: string
  label: string
  path: string
  description: string
}

export const useAppShellStore = defineStore('app-shell', {
  state: () => ({
    sidebarCollapsed: false,
    activeModuleId: 'dashboard',
    modules: [
      {
        id: 'dashboard',
        label: '工作台',
        path: '/dashboard',
        description: 'AI 工具总览与指令入口',
      },
    ] as ModuleNavItem[],
  }),
  actions: {
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },
    setActiveModule(moduleId: string) {
      this.activeModuleId = moduleId
    },
  },
})
```

`src/app/store/ai-workspace.store.ts`：

```ts
import { defineStore } from 'pinia'
import { createMockAiProvider, type AiGenerateResult } from '@/services/ai-provider'
import { renderPrompt } from '@/services/prompt-system'

const provider = createMockAiProvider()

export const useAiWorkspaceStore = defineStore('ai-workspace', {
  state: () => ({
    input: '',
    result: null as AiGenerateResult | null,
    loading: false,
    error: '',
  }),
  actions: {
    setInput(value: string) {
      this.input = value
    },
    async runCommand() {
      const task = this.input.trim()

      if (!task) {
        this.error = '请输入一个 AI 指令。'
        return
      }

      this.loading = true
      this.error = ''

      try {
        const renderedPrompt = renderPrompt('dashboard-command', {
          task,
          language: '中文',
        })
        this.result = await provider.generateText({
          prompt: renderedPrompt.content,
          mode: 'text',
        })
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'AI 指令执行失败。'
      } finally {
        this.loading = false
      }
    },
  },
})
```

`src/modules/dashboard/routes.ts`：

```ts
import type { RouteRecordRaw } from 'vue-router'

export const dashboardRoutes: RouteRecordRaw[] = [
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('./pages/DashboardPage.vue'),
  },
]
```

`src/app/router/index.ts`：

```ts
import { createRouter, createWebHistory } from 'vue-router'
import { dashboardRoutes } from '@/modules/dashboard/routes'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/dashboard',
    },
    ...dashboardRoutes,
  ],
})
```

`src/main.ts`：

```ts
import '@unocss/reset/tailwind.css'
import 'element-plus/dist/index.css'
import '@/app/styles/tokens.css'
import '@/app/styles/main.css'
import 'virtual:uno.css'

import { createApp } from 'vue'
import App from './App.vue'
import { router } from './app/router'
import { pinia } from './app/store'

createApp(App).use(pinia).use(router).mount('#app')
```

`src/App.vue`：

```vue
<template>
  <RouterView />
</template>
```

- [ ] **Step 2: 运行类型检查**

Run:

```bash
pnpm build
```

Expected: FAIL，原因是 dashboard 页面和样式文件尚未创建。

- [ ] **Step 3: 提交应用基础**

```bash
git add src/main.ts src/App.vue src/app/router src/app/store src/modules/dashboard/routes.ts
git commit -m "feat: add app router and stores"
```

---

## Task 5: 设计 token、布局和反馈组件

**Files:**
- Create: `src/app/styles/tokens.css`
- Create: `src/app/styles/main.css`
- Create: `src/app/layouts/AppShell.vue`
- Create: `src/components/common/AppCard.vue`
- Create: `src/components/common/IconButton.vue`
- Create: `src/components/feedback/EmptyState.vue`
- Create: `src/components/feedback/ErrorState.vue`
- Create: `src/components/feedback/LoadingState.vue`

- [ ] **Step 1: 创建全局样式**

`src/app/styles/tokens.css`：

```css
:root {
  color-scheme: dark;
  --color-primary: #7c3aed;
  --color-primary-soft: #8b5cf6;
  --color-bg-page: #0b1020;
  --color-bg-panel: #111827;
  --color-bg-card: rgb(24 24 27 / 72%);
  --color-border: rgb(255 255 255 / 10%);
  --color-text: #ffffff;
  --color-text-muted: #a1a1aa;
  --space-shell: 20px;
  --radius-card: 18px;
  --radius-control: 14px;
  --shadow-card: 0 18px 50px rgb(0 0 0 / 32%);
  --motion-fast: 200ms ease;
  --motion-base: 260ms ease;
}
```

`src/app/styles/main.css`：

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 1024px;
  min-height: 100vh;
  background: var(--color-bg-page);
  color: var(--color-text);
  font-family:
    Inter,
    PingFang SC,
    Microsoft YaHei,
    system-ui,
    sans-serif;
}

button,
input,
textarea {
  font: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}
```

- [ ] **Step 2: 创建通用组件**

`src/components/common/AppCard.vue`：

```vue
<template>
  <section class="app-card">
    <slot />
  </section>
</template>

<style scoped>
.app-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background: var(--color-bg-card);
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(18px);
  transition:
    transform var(--motion-base),
    border-color var(--motion-base);
}

.app-card:hover {
  border-color: rgb(139 92 246 / 38%);
  transform: translateY(-1px);
}
</style>
```

`src/components/common/IconButton.vue`：

```vue
<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <button class="icon-button" type="button" :aria-label="label" :title="label">
    <slot />
  </button>
</template>

<style scoped>
.icon-button {
  display: inline-flex;
  width: 38px;
  height: 38px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-control);
  background: rgb(255 255 255 / 5%);
  color: var(--color-text);
  cursor: pointer;
  transition:
    background var(--motion-fast),
    transform var(--motion-fast);
}

.icon-button:hover {
  background: rgb(124 58 237 / 22%);
  transform: translateY(-1px);
}
</style>
```

`src/components/feedback/EmptyState.vue`：

```vue
<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>

<template>
  <div class="feedback-state">
    <strong>{{ title }}</strong>
    <p>{{ description }}</p>
  </div>
</template>

<style scoped>
.feedback-state {
  display: grid;
  gap: 8px;
  color: var(--color-text-muted);
}

strong {
  color: var(--color-text);
  font-size: 15px;
}

p {
  margin: 0;
  line-height: 1.7;
}
</style>
```

`src/components/feedback/ErrorState.vue`：

```vue
<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>

<template>
  <div class="error-state" role="alert">{{ message }}</div>
</template>

<style scoped>
.error-state {
  border: 1px solid rgb(248 113 113 / 28%);
  border-radius: var(--radius-control);
  background: rgb(127 29 29 / 22%);
  color: #fecaca;
  padding: 12px 14px;
}
</style>
```

`src/components/feedback/LoadingState.vue`：

```vue
<script setup lang="ts">
defineProps<{
  label?: string
}>()
</script>

<template>
  <div class="loading-state" role="status">
    <span />
    {{ label ?? '处理中...' }}
  </div>
</template>

<style scoped>
.loading-state {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text-muted);
}

span {
  width: 16px;
  height: 16px;
  border: 2px solid rgb(255 255 255 / 18%);
  border-top-color: var(--color-primary-soft);
  border-radius: 999px;
  animation: spin 800ms linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
```

- [ ] **Step 3: 创建 AppShell**

`src/app/layouts/AppShell.vue`：

```vue
<script setup lang="ts">
import { PanelLeft } from 'lucide-vue-next'
import { RouterLink, RouterView } from 'vue-router'
import IconButton from '@/components/common/IconButton.vue'
import { useAppShellStore } from '@/app/store/app-shell.store'

const shell = useAppShellStore()
</script>

<template>
  <div class="app-shell" :class="{ 'is-collapsed': shell.sidebarCollapsed }">
    <aside class="sidebar">
      <div class="brand">
        <span class="brand-mark">AI</span>
        <div v-if="!shell.sidebarCollapsed">
          <strong>AI Super Dev</strong>
          <small>Toolbox</small>
        </div>
      </div>

      <nav class="nav-list" aria-label="主导航">
        <RouterLink
          v-for="module in shell.modules"
          :key="module.id"
          :to="module.path"
          class="nav-item"
          @click="shell.setActiveModule(module.id)"
        >
          <span>{{ module.label }}</span>
          <small v-if="!shell.sidebarCollapsed">{{ module.description }}</small>
        </RouterLink>
      </nav>
    </aside>

    <main class="workspace">
      <header class="topbar">
        <IconButton label="折叠侧边栏" @click="shell.toggleSidebar">
          <PanelLeft :size="18" />
        </IconButton>
        <div>
          <strong>AI Command Workspace</strong>
          <p>纯 Web SaaS MVP</p>
        </div>
      </header>

      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  min-height: 100vh;
  background:
    radial-gradient(circle at 20% 10%, rgb(124 58 237 / 16%), transparent 30%),
    var(--color-bg-page);
}

.app-shell.is-collapsed {
  grid-template-columns: 92px minmax(0, 1fr);
}

.sidebar {
  border-right: 1px solid var(--color-border);
  background: rgb(17 24 39 / 78%);
  padding: var(--space-shell);
  backdrop-filter: blur(20px);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
}

.brand-mark {
  display: inline-flex;
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: var(--color-primary);
  font-weight: 800;
}

.brand strong,
.topbar strong {
  display: block;
}

.brand small,
.topbar p,
.nav-item small {
  color: var(--color-text-muted);
}

.topbar p {
  margin: 4px 0 0;
}

.nav-list {
  display: grid;
  gap: 10px;
  margin-top: 28px;
}

.nav-item {
  display: grid;
  gap: 4px;
  border: 1px solid transparent;
  border-radius: var(--radius-control);
  padding: 12px;
  transition:
    background var(--motion-fast),
    border-color var(--motion-fast);
}

.nav-item.router-link-active,
.nav-item:hover {
  border-color: rgb(139 92 246 / 36%);
  background: rgb(124 58 237 / 16%);
}

.workspace {
  min-width: 0;
  padding: var(--space-shell);
}

.topbar {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 58px;
  margin-bottom: 18px;
}
</style>
```

- [ ] **Step 4: 更新 App 根组件**

`src/App.vue`：

```vue
<script setup lang="ts">
import AppShell from '@/app/layouts/AppShell.vue'
</script>

<template>
  <AppShell />
</template>
```

- [ ] **Step 5: 提交布局与组件**

```bash
git add src/app/styles src/app/layouts src/components src/App.vue
git commit -m "feat: add web app shell"
```

---

## Task 6: Dashboard 模块

**Files:**
- Create: `src/modules/dashboard/types/index.ts`
- Create: `src/modules/dashboard/components/CommandBar.vue`
- Create: `src/modules/dashboard/components/ModuleGrid.vue`
- Create: `src/modules/dashboard/components/ResultPanel.vue`
- Create: `src/modules/dashboard/pages/DashboardPage.vue`

- [ ] **Step 1: 创建 dashboard 类型**

`src/modules/dashboard/types/index.ts`：

```ts
export interface ToolModuleCard {
  id: string
  title: string
  description: string
  status: 'ready' | 'planned'
}
```

- [ ] **Step 2: 创建 CommandBar**

`src/modules/dashboard/components/CommandBar.vue`：

```vue
<script setup lang="ts">
import { SendHorizontal } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { useAiWorkspaceStore } from '@/app/store/ai-workspace.store'

const aiWorkspace = useAiWorkspaceStore()
const { input, loading } = storeToRefs(aiWorkspace)
</script>

<template>
  <form class="command-bar" @submit.prevent="aiWorkspace.runCommand">
    <input v-model="input" placeholder="输入一个 AI 指令，例如：帮我规划一个登录页模块" />
    <button type="submit" :disabled="loading">
      <SendHorizontal :size="17" />
      执行
    </button>
  </form>
</template>

<style scoped>
.command-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
}

input {
  min-width: 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-control);
  background: rgb(255 255 255 / 6%);
  color: var(--color-text);
  outline: none;
  padding: 13px 14px;
}

input:focus {
  border-color: rgb(139 92 246 / 58%);
}

button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: var(--radius-control);
  background: var(--color-primary);
  color: white;
  cursor: pointer;
  font-weight: 700;
  padding: 0 18px;
  transition:
    opacity var(--motion-fast),
    transform var(--motion-fast);
}

button:hover {
  transform: translateY(-1px);
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.62;
}
</style>
```

- [ ] **Step 3: 创建 ModuleGrid**

`src/modules/dashboard/components/ModuleGrid.vue`：

```vue
<script setup lang="ts">
import AppCard from '@/components/common/AppCard.vue'
import type { ToolModuleCard } from '../types'

const modules: ToolModuleCard[] = [
  {
    id: 'ai-page-generator',
    title: 'AI 页面生成器',
    description: '后续用于生成页面结构、组件建议和前端实现计划。',
    status: 'planned',
  },
  {
    id: 'sql-crud',
    title: 'SQL CRUD',
    description: '后续用于生成表结构、查询和后台 CRUD 草案。',
    status: 'planned',
  },
  {
    id: 'git-commit',
    title: 'Git Commit',
    description: '后续用于总结改动并生成规范提交信息。',
    status: 'planned',
  },
]
</script>

<template>
  <div class="module-grid">
    <AppCard v-for="module in modules" :key="module.id" class="module-card">
      <span>{{ module.status === 'ready' ? '可用' : '规划中' }}</span>
      <h3>{{ module.title }}</h3>
      <p>{{ module.description }}</p>
    </AppCard>
  </div>
</template>

<style scoped>
.module-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.module-card {
  min-height: 164px;
  padding: 18px;
}

span {
  color: var(--color-primary-soft);
  font-size: 12px;
  font-weight: 700;
}

h3 {
  margin: 16px 0 8px;
  font-size: 18px;
}

p {
  margin: 0;
  color: var(--color-text-muted);
  line-height: 1.7;
}
</style>
```

- [ ] **Step 4: 创建 ResultPanel**

`src/modules/dashboard/components/ResultPanel.vue`：

```vue
<script setup lang="ts">
import { storeToRefs } from 'pinia'
import EmptyState from '@/components/feedback/EmptyState.vue'
import ErrorState from '@/components/feedback/ErrorState.vue'
import LoadingState from '@/components/feedback/LoadingState.vue'
import { useAiWorkspaceStore } from '@/app/store/ai-workspace.store'

const aiWorkspace = useAiWorkspaceStore()
const { error, loading, result } = storeToRefs(aiWorkspace)
</script>

<template>
  <aside class="result-panel">
    <header>
      <strong>AI 结果区</strong>
      <span>Mock Provider</span>
    </header>

    <LoadingState v-if="loading" label="AI 正在处理指令..." />
    <ErrorState v-else-if="error" :message="error" />
    <pre v-else-if="result">{{ result.content }}</pre>
    <EmptyState
      v-else
      title="等待指令"
      description="在顶部输入 AI 指令后，这里会显示 mock provider 的结构化结果。"
    />
  </aside>
</template>

<style scoped>
.result-panel {
  display: grid;
  align-content: start;
  gap: 18px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background: rgb(17 24 39 / 72%);
  min-height: 520px;
  padding: 18px;
  backdrop-filter: blur(18px);
}

header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

span {
  color: var(--color-text-muted);
  font-size: 12px;
}

pre {
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--color-text);
  line-height: 1.7;
  margin: 0;
}
</style>
```

- [ ] **Step 5: 创建 DashboardPage**

`src/modules/dashboard/pages/DashboardPage.vue`：

```vue
<script setup lang="ts">
import CommandBar from '../components/CommandBar.vue'
import ModuleGrid from '../components/ModuleGrid.vue'
import ResultPanel from '../components/ResultPanel.vue'
</script>

<template>
  <section class="dashboard-page">
    <div class="main-column">
      <div class="hero">
        <p>AI Super Dev Toolbox</p>
        <h1>统一你的 AI 开发工具工作台</h1>
        <span>纯 Web MVP 已准备好承载后续模块。</span>
      </div>

      <CommandBar />
      <ModuleGrid />
    </div>

    <ResultPanel />
  </section>
</template>

<style scoped>
.dashboard-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 18px;
  align-items: start;
}

.main-column {
  display: grid;
  gap: 18px;
}

.hero {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background:
    linear-gradient(135deg, rgb(124 58 237 / 24%), transparent),
    rgb(24 24 27 / 62%);
  padding: 28px;
}

.hero p,
.hero span {
  color: var(--color-text-muted);
}

.hero p {
  margin: 0 0 12px;
  font-weight: 700;
}

.hero h1 {
  max-width: 720px;
  margin: 0 0 12px;
  font-size: 36px;
  line-height: 1.15;
}

@media (max-width: 1180px) {
  .dashboard-page {
    grid-template-columns: 1fr;
  }
}
</style>
```

- [ ] **Step 6: 验证 dashboard 构建**

Run:

```bash
pnpm build
```

Expected: PASS，生成 `dist/`。

- [ ] **Step 7: 提交 dashboard**

```bash
git add src/modules/dashboard
git commit -m "feat: add dashboard module"
```

---

## Task 7: 部署与中文文档

**Files:**
- Create: `vercel.json`
- Create: `.env.example`
- Create: `README.md`
- Create: `deploy.md`

- [ ] **Step 1: 创建部署配置**

`vercel.json`：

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

`.env.example`：

```bash
# Web 端只允许 VITE_ 前缀变量。
# 不要在纯前端项目中放真实 AI API Key。
VITE_APP_NAME="AI Super Dev Toolbox"
VITE_AI_PROVIDER="mock"
```

- [ ] **Step 2: 创建 README**

`README.md`：

```md
# AI Super Dev Toolbox

AI Super Dev Toolbox 是一个纯 Web AI 工具工作台 MVP，基于 Vue 3、Vite、TypeScript、Pinia 和 Vue Router 构建。

## 安装

```bash
pnpm install
```

## Web 启动

```bash
pnpm dev
```

## 打包

```bash
pnpm build
```

## 预览

```bash
pnpm preview
```

## 测试

```bash
pnpm test
```

## 部署

项目默认兼容 Vercel 的 SPA 部署。`vercel.json` 已配置 history 路由 rewrite。

```bash
vercel --prod
```

## 环境变量

复制 `.env.example` 创建本地 `.env`。

纯 Web 阶段只使用 mock AI provider，不要把真实 AI API Key 写入前端环境变量。

## Electron 启动方式

当前版本只做纯 Web 端，不包含 Electron 启动脚本。Electron 会在后续独立阶段接入。
```

`deploy.md`：

```md
# Vercel 部署指南

## 1. 安装依赖

```bash
pnpm install
```

## 2. 本地运行

```bash
pnpm dev
```

## 3. 生产构建

```bash
pnpm build
```

## 4. 本地预览

```bash
pnpm preview
```

## 5. Vercel 部署

```bash
vercel --prod
```

## 路由说明

项目使用 Vue Router 的 `createWebHistory`。`vercel.json` 已将所有路径 rewrite 到 `/index.html`，避免刷新 `/dashboard` 时出现 404。

## 环境变量说明

纯 Web 阶段只允许使用 `VITE_*` 变量。不要在前端环境变量中放 OpenAI、Claude、DeepSeek 等真实 API Key。
```

- [ ] **Step 3: 提交文档**

```bash
git add vercel.json .env.example README.md deploy.md
git commit -m "docs: add web deployment guide"
```

---

## Task 8: 最终验证

**Files:**
- Modify: no source files expected

- [ ] **Step 1: 运行单元测试**

Run:

```bash
pnpm test
```

Expected: PASS，Prompt System 与 AI Provider 测试全部通过。

- [ ] **Step 2: 运行生产构建**

Run:

```bash
pnpm build
```

Expected: PASS，TypeScript 与 Vite 构建成功，生成 `dist/`。

- [ ] **Step 3: 启动本地开发服务器**

Run:

```bash
pnpm dev
```

Expected: Vite 输出本地 URL，例如 `http://localhost:5173/`。

- [ ] **Step 4: 浏览器验证**

使用浏览器打开 Vite URL，检查：

- `/dashboard` 能打开。
- 首屏是工作台，不是营销页。
- 左侧导航、顶部栏、中间模块区、右侧结果区都显示。
- 输入 AI 指令并点击“执行”后，右侧显示 mock AI 结果。
- 1280、1440、1920 宽度下没有主要内容重叠。

- [ ] **Step 5: 提交最终验证记录**

如果没有文件变化，只记录命令结果到最终回复，不需要提交。如果验证过程中修复了问题，按修复文件提交：

```bash
git add <fixed-files>
git commit -m "fix: resolve web mvp verification issues"
```

---

## 自检结果

- 设计文档要求已覆盖：纯 Web、Vue/Vite/TS、Router、Pinia、Design System、AI Provider、Prompt System、Vercel、中文 README/deploy。
- 非目标已覆盖：不创建 Electron 运行时代码，不接真实 AI API Key，不实现完整工具模块。
- 计划中没有待定标记、待办标记、修复标记或未定义的后续占位。
- 后续任务中的类型和函数名与前置任务一致：`createMockAiProvider`、`renderPrompt`、`getPromptTemplate`、`AiGenerateResult`、`ToolModuleCard`。
