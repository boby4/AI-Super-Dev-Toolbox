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
