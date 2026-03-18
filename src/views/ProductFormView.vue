<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductoStore } from '@/stores/producto'

const route = useRoute()
const router = useRouter()
const store = useProductoStore()

const esEdicion = computed(() => !!route.params.id)
const producto = ref({
  nombre: '',
  precio: ''
})

// Si es edición, cargar datos
if (esEdicion.value) {
  const prodExistente = store.obtenerProductoPorId(route.params.id)
  if (prodExistente) {
    producto.value = { ...prodExistente }
  }
}

const guardar = () => {
  const data = {
    nombre: producto.value.nombre,
    precio: Number(producto.value.precio)
  }

  if (esEdicion.value) {
    store.actualizarProducto(route.params.id, data)
  } else {
    store.crearProducto(data)
  }
  router.push('/productos')
}
</script>

<template>
  <h1>{{ esEdicion ? 'Editar Producto' : 'Crear Producto' }}</h1>
  <form @submit.prevent="guardar">
    <div>
      <label>Nombre:</label>
      <input v-model="producto.nombre" required />
    </div>
    <div>
      <label>Precio:</label>
      <input type="number" v-model="producto.precio" required />
    </div>
    <button type="submit">Guardar</button>
  </form>
</template>