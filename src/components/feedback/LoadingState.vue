<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
  }>(),
  {
    label: 'Loading',
  },
)
</script>

<template>
  <div class="loading-state" role="status" aria-live="polite">
    <span class="loading-state__spinner" aria-hidden="true" />
    <span>{{ label }}</span>
  </div>
</template>

<style scoped>
.loading-state {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text-muted);
}

.loading-state__spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid var(--color-spinner-track);
  border-top-color: var(--color-primary-soft);
  border-radius: 999px;
  animation: loading-state-spin 700ms linear infinite;
}

@keyframes loading-state-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
