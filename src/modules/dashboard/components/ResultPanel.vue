<script setup lang="ts">
import { storeToRefs } from 'pinia'
import EmptyState from '@/components/feedback/EmptyState.vue'
import ErrorState from '@/components/feedback/ErrorState.vue'
import LoadingState from '@/components/feedback/LoadingState.vue'
import { useAiWorkspaceStore } from '@/app/store/ai-workspace.store'

const aiWorkspace = useAiWorkspaceStore()
const { error, loading, result } = storeToRefs(aiWorkspace)
</script>

<template>
  <aside class="result-panel">
    <header>
      <strong>AI 结果区</strong>
      <span>Mock Provider</span>
    </header>

    <LoadingState v-if="loading" label="AI 正在处理指令..." />
    <ErrorState v-else-if="error" :message="error" />
    <pre v-else-if="result">{{ result.content }}</pre>
    <EmptyState
      v-else
      title="等待指令"
      description="在顶部输入 AI 指令后，这里会显示 mock provider 的结构化结果。"
    />
  </aside>
</template>

<style scoped>
.result-panel {
  display: grid;
  min-width: 0;
  min-height: 520px;
  align-content: start;
  gap: var(--space-5);
  padding: var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background: var(--color-bg-panel);
  backdrop-filter: blur(18px);
}

header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

strong {
  overflow-wrap: anywhere;
}

span {
  flex: 0 0 auto;
  color: var(--color-text-muted);
  font-size: 0.75rem;
}

pre {
  overflow: auto;
  max-width: 100%;
  margin: 0;
  color: var(--color-text);
  font-family:
    ui-monospace,
    SFMono-Regular,
    Consolas,
    Liberation Mono,
    monospace;
  line-height: 1.7;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
