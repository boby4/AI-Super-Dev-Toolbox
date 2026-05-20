import { describe, expect, it } from 'vitest'
import { createMockAiProvider } from './index'

describe('ai provider', () => {
  it('generates mock text with prompt echo and token usage', async () => {
    const provider = createMockAiProvider()

    const result = await provider.generateText({
      prompt: '创建一个仪表盘',
      mode: 'text',
    })

    expect(result.provider).toBe('mock')
    expect(result.content).toContain('创建一个仪表盘')
    expect(result.usage.totalTokens).toBeGreaterThan(0)
  })

  it('generates mock code in a language fenced block', async () => {
    const provider = createMockAiProvider()

    const result = await provider.generateCode({
      prompt: 'Vue 组件',
      mode: 'code',
      language: 'vue',
    })

    expect(result.content).toContain('```vue')
  })

  it('generates mock image content with encoded image URI', async () => {
    const provider = createMockAiProvider()

    const result = await provider.generateImage({
      prompt: '暗黑 SaaS 工作台',
      mode: 'image',
    })

    expect(result.content).toContain('mock-image://')
  })
})
