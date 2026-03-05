import { createRouter, createWebHistory } from 'vue-router'

let router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/test'
    },
    {
      path: '/movies',
      component: () => import("@/views/movies.vue"),
      name: 'movies'
    },
    {
      path: '/test',
      component: () => import("@/views/TEST.vue"),
      name: 'test'
    },
    {
      path: '/comp',
      name: 'comp',
      component: () => import('@/components/VComposition.vue')
    }
  ]
})

export default router