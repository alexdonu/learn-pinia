import { createRouter, createWebHistory } from 'vue-router'
import DefaultPage from '@/views/DefaultPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'default',
      component: DefaultPage,
    },
    {
      path: '/todo-details/:id',
      name: 'todo-details',
      component: () => import('../views/TodoDetailsPage.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../components/NotFound.vue'),
    },
  ],
})

export default router
