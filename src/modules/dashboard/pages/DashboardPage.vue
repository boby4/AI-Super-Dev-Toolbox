<script setup lang="ts">
import CommandBar from '../components/CommandBar.vue'
import ModuleGrid from '../components/ModuleGrid.vue'
import ResultPanel from '../components/ResultPanel.vue'
</script>

<template>
  <section class="dashboard-page">
    <div class="main-column">
      <div class="hero">
        <p>AI Super Dev Toolbox</p>
        <h1>统一你的 AI 开发工具工作台</h1>
        <span>纯 Web MVP 已准备好承载后续模块。</span>
      </div>

      <CommandBar />
      <ModuleGrid />
    </div>

    <ResultPanel />
  </section>
</template>

<style scoped>
.dashboard-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 360px);
  gap: var(--space-5);
  align-items: start;
}

.main-column {
  display: grid;
  min-width: 0;
  gap: var(--space-5);
}

.hero {
  min-width: 0;
  padding: var(--space-8);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background:
    linear-gradient(135deg, rgb(124 58 237 / 24%), transparent),
    var(--color-bg-card);
}

.hero p,
.hero span {
  color: var(--color-text-muted);
}

.hero p {
  margin: 0 0 var(--space-3);
  font-weight: 700;
}

.hero h1 {
  max-width: 720px;
  overflow-wrap: anywhere;
  margin: 0 0 var(--space-3);
  font-size: 2.25rem;
  line-height: 1.15;
}

@media (max-width: 1180px) {
  .dashboard-page {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: var(--space-6);
  }

  .hero h1 {
    font-size: 1.9rem;
  }
}
</style>
