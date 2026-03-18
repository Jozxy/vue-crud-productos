<script setup>
import { useProductoStore } from '@/stores/producto'
import { useCarritoStore } from '@/stores/carrito'
import { RouterLink } from 'vue-router'

const productoStore = useProductoStore()
const carritoStore = useCarritoStore()

const agregar = (prod) => carritoStore.agregarAlCarrito(prod)
const eliminar = (id) => productoStore.eliminarProducto(id)
</script>

<template>
  <h1>Lista de Productos</h1>
  <RouterLink to="/productos/crear" class="btn">Crear Nuevo Producto</RouterLink>

  <div v-if="productoStore.productos.length === 0">
    <p>No hay productos registrados.</p>
  </div>

  <ul v-else>
    <li v-for="prod in productoStore.productos" :key="prod.id" class="producto-item">
      <h3>{{ prod.nombre }}</h3>
      <p>Precio: ${{ prod.precio }}</p>
      <div class="acciones">
        <button @click="agregar(prod)">Agregar al Carrito</button>
        <RouterLink :to="`/productos/${prod.id}`">Editar</RouterLink>
        <button @click="eliminar(prod.id)" class="btn-delete">Eliminar</button>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.producto-item { border: 1px solid #ccc; padding: 10px; margin: 10px 0; }
.acciones { display: flex; gap: 10px; margin-top: 10px; }
.btn-delete { background: red; color: white; border: none; cursor: pointer; }
</style>