<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { PanelLeft } from 'lucide-vue-next'
import { RouterLink, RouterView } from 'vue-router'
import IconButton from '@/components/common/IconButton.vue'
import { useAppShellStore } from '@/app/store/app-shell.store'

const shell = useAppShellStore()
const { modules, sidebarCollapsed } = storeToRefs(shell)
</script>

<template>
  <div class="app-shell" :class="{ 'is-collapsed': sidebarCollapsed }">
    <aside class="sidebar">
      <RouterLink class="brand" to="/dashboard" aria-label="AI SaaS dashboard">
        <span class="brand-mark">AI</span>
        <span v-if="!sidebarCollapsed" class="brand-text">SaaS Toolbox</span>
      </RouterLink>

      <nav class="nav-list" aria-label="Primary navigation">
        <RouterLink
          v-for="module in modules"
          :key="module.id"
          class="nav-item"
          :to="module.path"
          @click="shell.setActiveModule(module.id)"
        >
          <span>{{ module.label }}</span>
          <small v-if="!sidebarCollapsed">{{ module.description }}</small>
        </RouterLink>
      </nav>
    </aside>

    <main class="workspace">
      <header class="topbar">
        <IconButton label="Toggle sidebar" @click="shell.toggleSidebar">
          <PanelLeft :size="18" stroke-width="2" />
        </IconButton>
        <div class="topbar-title">
          <strong>Workspace</strong>
          <small>AI SaaS deployment console</small>
        </div>
      </header>

      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  min-height: 100vh;
  background: var(--color-bg-page);
  color: var(--color-text);
  transition: grid-template-columns var(--motion-base);
}

.app-shell.is-collapsed {
  grid-template-columns: 92px minmax(0, 1fr);
}

.sidebar {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 28px;
  padding: var(--space-shell);
  border-right: 1px solid var(--color-border);
  background: var(--color-shell-sidebar);
  backdrop-filter: blur(20px);
}

.brand {
  display: flex;
  min-height: 44px;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  display: inline-flex;
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: var(--color-primary);
  color: white;
  font-weight: 800;
}

.brand-text,
.nav-item small,
.topbar-title small {
  color: var(--color-text-muted);
}

.brand-text {
  overflow: hidden;
  font-size: 0.95rem;
  font-weight: 700;
  white-space: nowrap;
  transition: opacity var(--motion-base);
}

.nav-list {
  display: grid;
  gap: 10px;
}

.nav-item {
  display: grid;
  min-height: 4.25rem;
  gap: 4px;
  padding: 12px;
  border: 1px solid transparent;
  border-radius: var(--radius-control);
  color: var(--color-text-muted);
  transition:
    background var(--motion-fast),
    border-color var(--motion-fast),
    color var(--motion-fast);
}

.nav-item.router-link-active,
.nav-item:hover {
  border-color: var(--color-border-active);
  background: var(--color-surface-hover);
  color: var(--color-text);
}

.nav-item span {
  overflow: hidden;
  font-size: 0.95rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nav-item small {
  overflow: hidden;
  font-size: 0.78rem;
  line-height: 1.35;
}

.workspace {
  min-width: 0;
  padding: var(--space-shell);
}

.topbar {
  display: flex;
  min-height: 58px;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}

.topbar-title {
  display: grid;
  gap: 4px;
  font-weight: 700;
}

.topbar-title small {
  font-size: 0.8rem;
  font-weight: 500;
}

.app-shell.is-collapsed .sidebar {
  padding-inline: 16px;
}

.app-shell.is-collapsed .nav-item {
  min-height: 3rem;
  place-items: center;
  padding-inline: 8px;
}

@media (max-width: 1180px) {
  .app-shell,
  .app-shell.is-collapsed {
    grid-template-columns: 92px minmax(0, 1fr);
  }

  .sidebar {
    padding-inline: 16px;
  }

  .brand-text,
  .nav-item small {
    display: none;
  }

  .nav-item {
    min-height: 3rem;
    place-items: center;
    padding-inline: 8px;
  }
}

@media (max-width: 720px) {
  .app-shell,
  .app-shell.is-collapsed {
    grid-template-columns: 1fr;
  }

  .sidebar {
    border-right: 0;
    border-bottom: 1px solid var(--color-border);
  }
}
</style>
