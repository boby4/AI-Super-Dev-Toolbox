<script setup lang="ts">
import { SendHorizontal } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { useAiWorkspaceStore } from '@/app/store/ai-workspace.store'

const aiWorkspace = useAiWorkspaceStore()
const { input, loading } = storeToRefs(aiWorkspace)
</script>

<template>
  <form class="command-bar" @submit.prevent="aiWorkspace.runCommand">
    <label class="command-bar__label" for="dashboard-command">AI 指令</label>
    <div class="command-bar__control">
      <input
        id="dashboard-command"
        v-model="input"
        type="text"
        placeholder="例如：帮我生成一个 SaaS 登录页结构"
        autocomplete="off"
      />
      <button type="submit" :disabled="loading">
        <SendHorizontal :size="18" stroke-width="2" aria-hidden="true" />
        <span>{{ loading ? '执行中' : '执行' }}</span>
      </button>
    </div>
  </form>
</template>

<style scoped>
.command-bar {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background: var(--color-bg-card);
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(18px);
}

.command-bar__label {
  color: var(--color-text-muted);
  font-size: 0.82rem;
  font-weight: 700;
}

.command-bar__control {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--space-3);
  align-items: center;
}

input {
  min-width: 0;
  width: 100%;
  min-height: 46px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-control);
  background: var(--color-surface-control);
  color: var(--color-text);
  outline: none;
  padding: 0 var(--space-4);
  transition:
    border-color var(--motion-fast),
    background var(--motion-fast);
}

input:focus {
  border-color: var(--color-border-active);
  background: var(--color-surface-control-hover);
}

input::placeholder {
  color: var(--color-text-muted);
}

button {
  display: inline-flex;
  min-height: 46px;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border: 1px solid var(--color-border-active);
  border-radius: var(--radius-control);
  background: var(--color-primary);
  color: var(--color-text);
  cursor: pointer;
  font-weight: 700;
  padding: 0 var(--space-4);
  transition:
    background var(--motion-fast),
    opacity var(--motion-fast);
}

button:hover:not(:disabled) {
  background: var(--color-primary-soft);
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.58;
}

@media (max-width: 640px) {
  .command-bar__control {
    grid-template-columns: 1fr;
  }
}
</style>
