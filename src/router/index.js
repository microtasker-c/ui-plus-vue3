import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'icon',
      component: () => import('@/views/IconView.vue'),
    },
    {
      path: '/card',
      name: 'card',
      component: () => import('@/views/CardView.vue'),
    },
    {
      path: '/dialog',
      name: 'dialog',
      component: () => import('@/views/DialogView.vue'),
    },
  ],
  linkActiveClass: 'active',
})

export default router
