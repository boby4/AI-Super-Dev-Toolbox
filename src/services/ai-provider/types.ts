export type AiProviderId = 'mock' | 'openai' | 'claude' | 'deepseek'

export type AiGenerationMode = 'text' | 'code' | 'image'

export interface AiGenerateInput {
  prompt: string
  mode: AiGenerationMode
  language?: string
}

export interface AiTokenUsage {
  promptTokens: number
  completionTokens: number
  totalTokens: number
}

export interface AiGenerateResult {
  id: string
  provider: AiProviderId
  mode: AiGenerationMode
  content: string
  createdAt: string
  usage: AiTokenUsage
}

export interface AiProvider {
  id: AiProviderId
  generateText(input: AiGenerateInput): Promise<AiGenerateResult>
  generateCode(input: AiGenerateInput): Promise<AiGenerateResult>
  generateImage(input: AiGenerateInput): Promise<AiGenerateResult>
}
