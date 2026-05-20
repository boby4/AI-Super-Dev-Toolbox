<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>

<template>
  <div class="error-state" role="alert">
    {{ message }}
  </div>
</template>

<style scoped>
.error-state {
  border: 1px solid var(--color-danger-border);
  border-radius: var(--radius-control);
  background: var(--color-danger-bg);
  color: var(--color-danger-text);
  padding: 12px 14px;
  line-height: 1.5;
}
</style>
