import { createRouter, createWebHistory } from 'vue-router'
import Products from '/src/App.vue'

const routes = [
  {
    path: '/products',
    name: 'Products',
    component: Products,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router