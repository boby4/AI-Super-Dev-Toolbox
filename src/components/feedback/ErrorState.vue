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
  border: 1px solid rgba(248, 113, 113, 0.34);
  border-radius: var(--radius-md);
  background: rgba(127, 29, 29, 0.28);
  color: #fecaca;
  padding: var(--space-4);
  line-height: 1.5;
}
</style>
