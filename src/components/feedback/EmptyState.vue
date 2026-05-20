<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>

<template>
  <div class="empty-state">
    <h2>{{ title }}</h2>
    <p>{{ description }}</p>
  </div>
</template>

<style scoped>
.empty-state {
  display: grid;
  justify-items: center;
  gap: var(--space-2);
  padding: var(--space-10) var(--space-6);
  color: var(--color-text-secondary);
  text-align: center;
}

.empty-state h2 {
  margin: 0;
  color: var(--color-text-primary);
  font-size: 1.125rem;
}

.empty-state p {
  max-width: 34rem;
  margin: 0;
  line-height: 1.6;
}
</style>
