<template>
  <section class="app-card">
    <slot />
  </section>
</template>

<style scoped>
.app-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background: var(--color-bg-card);
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(18px);
  transition:
    transform var(--motion-base),
    border-color var(--motion-base);
}

.app-card:hover {
  border-color: var(--color-border-hover);
  transform: translateY(-1px);
}
</style>
