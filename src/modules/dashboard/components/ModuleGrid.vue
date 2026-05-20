<script setup lang="ts">
import AppCard from '@/components/common/AppCard.vue'
import type { ToolModuleCard } from '../types'

const modules: ToolModuleCard[] = [
  {
    id: 'ai-page-generator',
    title: 'AI 页面生成器',
    description: '后续用于生成页面结构、组件建议和前端实现计划。',
    status: 'planned',
  },
  {
    id: 'sql-crud',
    title: 'SQL CRUD',
    description: '后续用于生成表结构、查询和后台 CRUD 草案。',
    status: 'planned',
  },
  {
    id: 'git-commit',
    title: 'Git Commit',
    description: '后续用于总结改动并生成规范提交信息。',
    status: 'planned',
  },
]
</script>

<template>
  <div class="module-grid">
    <AppCard v-for="module in modules" :key="module.id" class="module-card">
      <span>{{ module.status === 'ready' ? '可用' : '规划中' }}</span>
      <h3>{{ module.title }}</h3>
      <p>{{ module.description }}</p>
    </AppCard>
  </div>
</template>

<style scoped>
.module-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

.module-card {
  display: grid;
  min-width: 0;
  min-height: 164px;
  align-content: start;
  padding: var(--space-5);
}

span {
  color: var(--color-primary-soft);
  font-size: 0.75rem;
  font-weight: 700;
}

h3 {
  overflow-wrap: anywhere;
  margin: var(--space-4) 0 var(--space-2);
  font-size: 1.125rem;
  line-height: 1.35;
}

p {
  overflow-wrap: anywhere;
  margin: 0;
  color: var(--color-text-muted);
  line-height: 1.7;
}

@media (max-width: 900px) {
  .module-grid {
    grid-template-columns: 1fr;
  }
}
</style>
