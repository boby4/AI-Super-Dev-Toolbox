import { defineStore } from 'pinia'
import { createMockAiProvider, type AiGenerateResult } from '@/services/ai-provider'
import { renderPrompt } from '@/services/prompt-system'

const provider = createMockAiProvider()
const AI_COMMAND_ERROR = 'AI 指令执行失败。'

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
          language: '中文',
        })
      } catch (error) {
        this.error = error instanceof Error ? error.message || AI_COMMAND_ERROR : AI_COMMAND_ERROR
      } finally {
        this.loading = false
      }
    },
  },
})
