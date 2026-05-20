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

export function getPromptTemplate(templateId: string): PromptTemplate {
  const template = promptTemplates.find(({ id }) => id === templateId)

  if (!template) {
    throw new Error(`Prompt template not found: ${templateId}`)
  }

  return template
}
