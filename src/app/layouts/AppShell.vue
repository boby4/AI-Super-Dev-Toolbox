<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { PanelLeft } from 'lucide-vue-next'
import { RouterLink, RouterView } from 'vue-router'
import IconButton from '@/components/common/IconButton.vue'
import { useAppShellStore } from '@/app/store/app-shell.store'

const appShellStore = useAppShellStore()
const { modules, sidebarCollapsed } = storeToRefs(appShellStore)
</script>

<template>
  <div class="app-shell" :class="{ 'app-shell--collapsed': sidebarCollapsed }">
    <aside class="app-shell__sidebar">
      <RouterLink class="app-shell__brand" to="/dashboard" aria-label="AI SaaS dashboard">
        <span class="app-shell__brand-mark">AI</span>
        <span class="app-shell__brand-text">SaaS Toolbox</span>
      </RouterLink>

      <nav class="app-shell__nav" aria-label="Primary navigation">
        <RouterLink
          v-for="module in modules"
          :key="module.id"
          class="app-shell__nav-item"
          :to="module.path"
          active-class="app-shell__nav-item--active"
          @click="appShellStore.setActiveModule(module.id)"
        >
          <span class="app-shell__nav-label">{{ module.label }}</span>
          <span class="app-shell__nav-description">{{ module.description }}</span>
        </RouterLink>
      </nav>
    </aside>

    <div class="app-shell__main">
      <header class="app-shell__topbar">
        <IconButton label="Toggle sidebar" @click="appShellStore.toggleSidebar">
          <PanelLeft :size="18" stroke-width="2" />
        </IconButton>
        <div class="app-shell__topbar-title">
          <span>Workspace</span>
          <small>AI SaaS deployment console</small>
        </div>
      </header>

      <main class="app-shell__workspace">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-shell {
  display: grid;
  grid-template-columns: 17rem minmax(0, 1fr);
  min-height: 100vh;
  color: var(--color-text-primary);
  transition: grid-template-columns var(--motion-slow);
}

.app-shell--collapsed {
  grid-template-columns: 5rem minmax(0, 1fr);
}

.app-shell__sidebar {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: var(--space-6);
  padding: var(--space-5);
  border-right: 1px solid var(--color-border-subtle);
  background: var(--color-bg-shell);
  backdrop-filter: blur(18px);
}

.app-shell__brand {
  display: flex;
  min-height: 2.75rem;
  align-items: center;
  gap: var(--space-3);
}

.app-shell__brand-mark {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--color-primary-500), #22c55e);
  color: white;
  font-size: 0.875rem;
  font-weight: 800;
}

.app-shell__brand-text,
.app-shell__nav-description,
.app-shell__topbar-title small {
  color: var(--color-text-secondary);
}

.app-shell__brand-text {
  overflow: hidden;
  font-size: 0.95rem;
  font-weight: 700;
  white-space: nowrap;
  transition: opacity var(--motion-base);
}

.app-shell__nav {
  display: grid;
  gap: var(--space-2);
}

.app-shell__nav-item {
  display: grid;
  min-height: 4.25rem;
  gap: var(--space-1);
  padding: var(--space-3);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  transition:
    background var(--motion-base),
    border-color var(--motion-base),
    color var(--motion-base);
}

.app-shell__nav-item:hover,
.app-shell__nav-item--active {
  border-color: var(--color-border-strong);
  background: var(--color-bg-hover);
  color: var(--color-text-primary);
}

.app-shell__nav-label {
  overflow: hidden;
  font-size: 0.95rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.app-shell__nav-description {
  overflow: hidden;
  font-size: 0.78rem;
  line-height: 1.35;
}

.app-shell__main {
  display: grid;
  min-width: 0;
  grid-template-rows: auto 1fr;
}

.app-shell__topbar {
  display: flex;
  min-height: 4.5rem;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4) var(--space-6);
  border-bottom: 1px solid var(--color-border-subtle);
  background: rgba(8, 17, 31, 0.62);
  backdrop-filter: blur(16px);
}

.app-shell__topbar-title {
  display: grid;
  gap: var(--space-1);
  font-weight: 700;
}

.app-shell__topbar-title small {
  font-size: 0.8rem;
  font-weight: 500;
}

.app-shell__workspace {
  min-width: 0;
  padding: var(--space-6);
}

.app-shell--collapsed .app-shell__brand-text,
.app-shell--collapsed .app-shell__nav-description {
  opacity: 0;
  pointer-events: none;
}

.app-shell--collapsed .app-shell__sidebar {
  padding-inline: var(--space-4);
}

.app-shell--collapsed .app-shell__nav-item {
  min-height: 3rem;
  place-items: center;
  padding-inline: var(--space-2);
}

@media (max-width: 760px) {
  .app-shell,
  .app-shell--collapsed {
    grid-template-columns: 1fr;
  }

  .app-shell__sidebar {
    position: sticky;
    top: 0;
    z-index: 10;
    flex-direction: row;
    align-items: center;
    padding: var(--space-3) var(--space-4);
    border-right: 0;
    border-bottom: 1px solid var(--color-border-subtle);
  }

  .app-shell__nav {
    grid-auto-flow: column;
    overflow-x: auto;
  }

  .app-shell__nav-item {
    min-width: 8rem;
    min-height: 3.25rem;
  }

  .app-shell__topbar {
    min-height: 4rem;
    padding-inline: var(--space-4);
  }

  .app-shell__workspace {
    padding: var(--space-4);
  }
}
</style>
