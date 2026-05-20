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
  display: inline-grid;
  width: 2.5rem;
  height: 2.5rem;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  background: var(--color-bg-panel);
  color: var(--color-text-primary);
  cursor: pointer;
  transition:
    transform var(--motion-fast),
    border-color var(--motion-base),
    background var(--motion-base);
}

.icon-button:hover {
  transform: translateY(-1px);
  border-color: var(--color-border-strong);
  background: var(--color-bg-hover);
}

.icon-button:focus-visible {
  outline: 2px solid var(--color-primary-400);
  outline-offset: 2px;
}
</style>
