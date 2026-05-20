import { createRouter, createWebHistory } from 'vue-router'
import { dashboardRoutes } from '@/modules/dashboard/routes'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/dashboard',
    },
    ...dashboardRoutes,
  ],
})
