import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  // Usamos createWebHistory pero la base ya se configuró en vite.config.js
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/productos', name: 'productos', component: () => import('../views/ProductosView.vue') },
    { path: '/productos/crear', name: 'crear-producto', component: () => import('../views/ProductFormView.vue') },
    { path: '/productos/:id', name: 'editar-producto', component: () => import('../views/ProductFormView.vue') },
    { path: '/carrito', name: 'carrito', component: () => import('../views/CarritoView.vue') }
  ]
})

export default router