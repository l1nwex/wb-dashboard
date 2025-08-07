import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/incomes' },
  { path: '/incomes', component: () => import('./pages/Incomes.vue') },
  { path: '/orders', component: () => import('./pages/Orders.vue') },
  { path: '/sales', component: () => import('./pages/Sales.vue') },
  { path: '/stocks', component: () => import('./pages/Stocks.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
