import { promptTemplates } from './templates'
import type { PromptTemplate, RenderedPrompt } from './types'

export function getPromptTemplate(templateId: string): PromptTemplate {
  const template = promptTemplates.find(({ id }) => id === templateId)

  if (!template) {
    throw new Error(`Prompt template not found: ${templateId}`)
  }

  return template
}

export function renderPrompt(
  templateId: string,
  variables: Record<string, string>,
): RenderedPrompt {
  const template = getPromptTemplate(templateId)
  let content = template.content

  for (const variableName of template.variables) {
    content = content.replaceAll(`{${variableName}}`, variables[variableName] ?? '')
  }

  return {
    templateId: template.id,
    title: template.title,
    content,
    variables,
  }
}
