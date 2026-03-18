<script setup>
import { useCarritoStore } from '@/stores/carrito'
const store = useCarritoStore()
</script>

<template>
  <h1>Tu Carrito</h1>
  
  <div v-if="store.carrito.length === 0">
    <p>El carrito está vacío.</p>
  </div>

  <div v-else>
    <ul>
      <li v-for="item in store.carrito" :key="item.id">
        {{ item.nombre }} - ${{ item.precio }} x {{ item.cantidad }}
        <button @click="store.eliminarDelCarrito(item.id)">Eliminar</button>
      </li>
    </ul>
    <h3>Total Artículos: {{ store.totalArticulos }}</h3>
    <h2>Total a Pagar: ${{ store.totalPrecio }}</h2>
    <button @click="store.vaciarCarrito()">Vaciar Carrito</button>
  </div>
</template>