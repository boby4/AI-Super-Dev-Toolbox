<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>

<template>
  <div class="feedback-state">
    <strong>{{ title }}</strong>
    <p>{{ description }}</p>
  </div>
</template>

<style scoped>
.feedback-state {
  display: grid;
  gap: 8px;
  color: var(--color-text-muted);
}

strong {
  color: var(--color-text);
  font-size: 15px;
}

p {
  margin: 0;
  line-height: 1.7;
}
</style>
