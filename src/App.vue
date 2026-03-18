<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useCarritoStore } from './stores/carrito'
const carritoStore = useCarritoStore()
</script>

<template>
  <header>
    <nav class="navbar">
      <RouterLink to="/">Inicio</RouterLink>
      <RouterLink to="/productos">Productos</RouterLink>
      <RouterLink to="/carrito">
        Carrito ({{ carritoStore.totalArticulos }})
      </RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style>
/* Estilos básicos para el menú */
.navbar {
  display: flex;
  gap: 20px;
  padding: 1rem;
  background: #333;
}
.navbar a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}
main { padding: 20px; }
</style>