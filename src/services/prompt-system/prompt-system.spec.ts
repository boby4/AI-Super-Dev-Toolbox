import { describe, expect, it } from 'vitest'
import { getPromptTemplate, renderPrompt } from './index'

describe('prompt system', () => {
  it('renders dashboard command prompt with provided variables', () => {
    const prompt = renderPrompt('dashboard-command', {
      task: '生成一个登录页',
      language: '中文',
    })

    expect(prompt.templateId).toBe('dashboard-command')
    expect(prompt.content).toContain('生成一个登录页')
    expect(prompt.content).toContain('中文')
  })

  it('throws when rendering a missing template', () => {
    expect(() => renderPrompt('missing-template', {})).toThrow(
      'Prompt template not found: missing-template',
    )
  })

  it('returns the dashboard command template metadata', () => {
    const template = getPromptTemplate('dashboard-command')

    expect(template.title).toBe('工作台 AI 指令')
    expect(template.variables).toEqual(['task', 'language'])
  })
})
