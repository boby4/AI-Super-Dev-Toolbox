import { defineStore } from 'pinia'

export interface ModuleNavItem {
  id: string
  label: string
  path: string
  description: string
}

export const useAppShellStore = defineStore('app-shell', {
  state: () => ({
    sidebarCollapsed: false,
    activeModuleId: 'dashboard',
    modules: [
      {
        id: 'dashboard',
        label: '工作台',
        path: '/dashboard',
        description: 'AI 工具总览与指令入口',
      },
    ] as ModuleNavItem[],
  }),
  actions: {
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },
    setActiveModule(moduleId: string) {
      this.activeModuleId = moduleId
    },
  },
})
