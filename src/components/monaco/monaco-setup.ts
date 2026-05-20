import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker'
import TsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker'
import CssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker'
import HtmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker'
import JsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker'

export function configureMonacoEnv(): void {
  window.MonacoEnvironment = {
    getWorker(_: string, label: string): Worker {
      switch (label) {
        case 'typescript':
        case 'javascript':
          return new TsWorker()
        case 'css':
        case 'scss':
        case 'less':
          return new CssWorker()
        case 'html':
        case 'handlebars':
        case 'razor':
          return new HtmlWorker()
        case 'json':
          return new JsonWorker()
        default:
          return new EditorWorker()
      }
    },
  }
}

export function defineAiDarkTheme(monaco: typeof import('monaco-editor')): void {
  monaco.editor.defineTheme('ai-toolbox-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [{ token: '', background: '#0b1020' }],
    colors: {
      'editor.background': '#0b1020',
      'editor.foreground': '#ffffff',
      'editor.lineHighlightBackground': '#111827',
      'editor.selectionBackground': '#7c3aed33',
      'editor.inactiveSelectionBackground': '#7c3aed22',
      'editorCursor.foreground': '#ffffff',
      'editorLineNumber.foreground': '#a1a1aa',
      'editorLineNumber.activeForeground': '#ffffff',
      'editor.selectionHighlightBackground': '#8b5cf633',
      'editorBracketMatch.background': '#7c3aed22',
      'editorBracketMatch.border': '#7c3aed44',
      'editorWidget.background': '#111827',
      'editorWidget.border': 'rgb(255 255 255 / 10%)',
      'editorSuggestWidget.background': '#111827',
      'editorSuggestWidget.border': 'rgb(255 255 255 / 10%)',
      'editorSuggestWidget.selectedBackground': 'rgb(124 58 237 / 16%)',
      'input.background': 'rgb(255 255 255 / 6%)',
      'input.border': 'rgb(255 255 255 / 10%)',
      'input.foreground': '#ffffff',
      'focusBorder': '#8b5cf666',
      'scrollbar.shadow': '#00000000',
      'scrollbarSlider.background': 'rgb(255 255 255 / 10%)',
      'scrollbarSlider.hoverBackground': 'rgb(255 255 255 / 16%)',
      'scrollbarSlider.activeBackground': 'rgb(255 255 255 / 22%)',
      'minimap.background': '#0b1020',
    },
  })
}
