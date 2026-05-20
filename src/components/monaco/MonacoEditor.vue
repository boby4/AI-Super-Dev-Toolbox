<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch, shallowRef } from 'vue'
import type { MonacoEditorProps } from './types'
import { configureMonacoEnv, defineAiDarkTheme } from './monaco-setup'
import LoadingState from '@/components/feedback/LoadingState.vue'
import ErrorState from '@/components/feedback/ErrorState.vue'

const props = withDefaults(defineProps<MonacoEditorProps>(), {
  language: 'typescript',
  readonly: false,
  lineNumbers: 'on',
  minimap: true,
  wordWrap: 'off',
  fontSize: 14,
  tabSize: 2,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const containerRef = ref<HTMLDivElement>()
const editorInstance = shallowRef<import('monaco-editor').editor.IStandaloneCodeEditor>()
const loading = ref(true)
const error = ref('')

let monacoRef: typeof import('monaco-editor') | null = null

async function initEditor(): Promise<void> {
  configureMonacoEnv()

  const monaco = await import('monaco-editor')
  monacoRef = monaco

  defineAiDarkTheme(monaco)

  if (!containerRef.value) return

  const instance = monaco.editor.create(containerRef.value, {
    value: props.modelValue,
    language: props.language,
    readOnly: props.readonly,
    theme: 'ai-toolbox-dark',
    fontSize: props.fontSize,
    tabSize: props.tabSize,
    lineNumbers: props.lineNumbers,
    minimap: props.minimap ? { scale: 1, showSlider: 'mouseover' } : { enabled: false },
    wordWrap: props.wordWrap,
    automaticLayout: true,
    scrollBeyondLastLine: false,
    renderLineHighlight: 'line',
    bracketPairColorization: { enabled: true },
    padding: { top: 12, bottom: 12 },
    overviewRulerBorder: false,
    hideCursorInOverviewRuler: true,
    guides: { indentation: true, bracketPairs: true },
    suggest: { showWords: false, showIcons: true },
    smoothScrolling: true,
    cursorBlinking: 'smooth',
    cursorSmoothCaretAnimation: 'on',
    roundedSelection: true,
    occurrencesHighlight: 'singleFile',
    folding: true,
    foldingHighlight: true,
    renderWhitespace: 'selection',
    tabCompletion: 'on',
    wordBasedSuggestions: 'off',
    scrollbar: {
      verticalScrollbarSize: 8,
      horizontalScrollbarSize: 8,
    },
  })

  instance.onDidChangeModelContent(() => {
    emit('update:modelValue', instance.getValue())
  })

  editorInstance.value = instance
}

onMounted(async () => {
  try {
    await initEditor()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Monaco Editor 加载失败'
  } finally {
    loading.value = false
  }
})

onBeforeUnmount(() => {
  editorInstance.value?.dispose()
})

watch(
  () => props.modelValue,
  (value) => {
    const editor = editorInstance.value
    if (editor && value !== editor.getValue()) {
      editor.setValue(value)
    }
  },
)

watch(
  () => props.language,
  (lang) => {
    if (monacoRef) {
      const model = editorInstance.value?.getModel()
      if (model) {
        monacoRef.editor.setModelLanguage(model, lang)
      }
    }
  },
)

watch(
  () => props.readonly,
  (val) => {
    editorInstance.value?.updateOptions({ readOnly: val })
  },
)
</script>

<template>
  <div class="monaco-wrapper">
    <LoadingState v-if="loading" label="Monaco Editor 加载中..." />
    <ErrorState v-else-if="error" :message="error" />

    <div
      v-show="!loading && !error"
      ref="containerRef"
      class="monaco-container"
    />
  </div>
</template>

<style scoped>
.monaco-wrapper {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  overflow: hidden;
  background: var(--color-bg-page);
  min-height: 200px;
}

.monaco-container {
  width: 100%;
  min-height: 200px;
}
</style>
