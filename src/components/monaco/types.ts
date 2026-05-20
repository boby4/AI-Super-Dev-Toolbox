export interface MonacoEditorProps {
  modelValue: string
  language?: string
  readonly?: boolean
  lineNumbers?: 'on' | 'off' | 'relative'
  minimap?: boolean
  wordWrap?: 'on' | 'off'
  fontSize?: number
  tabSize?: number
}
