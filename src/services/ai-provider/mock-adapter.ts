import type {
  AiGenerateInput,
  AiGenerateResult,
  AiGenerationMode,
  AiProvider,
  AiProviderId,
} from './types'

const MOCK_PROVIDER_ID: AiProviderId = 'mock'

function estimateTokens(value: string): number {
  return Math.max(1, Math.ceil(value.length / 4))
}

function createResult(
  mode: AiGenerationMode,
  input: AiGenerateInput,
  content: string,
): AiGenerateResult {
  const promptTokens = estimateTokens(input.prompt)
  const completionTokens = estimateTokens(content)

  return {
    id: `${MOCK_PROVIDER_ID}-${mode}-${Date.now()}`,
    provider: MOCK_PROVIDER_ID,
    mode,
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
    id: MOCK_PROVIDER_ID,
    async generateText(input) {
      return createResult('text', input, `Mock text response for: ${input.prompt}`)
    },
    async generateCode(input) {
      const language = input.language ?? 'text'
      const content = [
        `\`\`\`${language}`,
        `// Mock code response for: ${input.prompt}`,
        'export default {}',
        '```',
      ].join('\n')

      return createResult('code', input, content)
    },
    async generateImage(input) {
      return createResult('image', input, `mock-image://${encodeURIComponent(input.prompt)}`)
    },
  }
}
