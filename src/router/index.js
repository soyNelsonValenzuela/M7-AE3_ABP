import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
const BuscarView = () => import('@/views/BuscarView.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/',       name: 'home',   component: HomeView },
    { path: '/buscar', name: 'buscar', component: BuscarView },
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router