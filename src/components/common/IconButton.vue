<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <button class="icon-button" type="button" :aria-label="label" :title="label">
    <slot />
  </button>
</template>

<style scoped>
.icon-button {
  display: inline-flex;
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-control);
  background: var(--color-surface-control);
  color: var(--color-text);
  cursor: pointer;
  transition:
    background var(--motion-fast),
    transform var(--motion-fast);
}

.icon-button:hover {
  background: var(--color-surface-control-hover);
  transform: translateY(-1px);
}

.icon-button:focus-visible {
  outline: 2px solid var(--color-primary-soft);
  outline-offset: 2px;
}
</style>
