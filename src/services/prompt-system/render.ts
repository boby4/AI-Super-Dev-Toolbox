import { getPromptTemplate } from './templates'
import type { RenderedPrompt } from './types'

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
