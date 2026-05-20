<template>
  <section class="app-card">
    <slot />
  </section>
</template>

<style scoped>
.app-card {
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  background: var(--color-bg-panel);
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(18px);
  transition:
    transform var(--motion-base),
    border-color var(--motion-base),
    background var(--motion-base);
}

.app-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-border-strong);
  background: var(--color-bg-panel-strong);
}
</style>
