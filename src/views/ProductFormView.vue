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

const cancelar = () => router.push('/productos')
</script>

<template>
  <div class="form-container">
    <div class="form-card">
      <h1 class="form-title">
        {{ esEdicion ? '✏️ Editar Producto' : '➕ Nuevo Producto' }}
      </h1>
      
      <form @submit.prevent="guardar" class="form">
        <div class="form-group">
          <label class="form-label">Nombre del Producto</label>
          <input 
            v-model="producto.nombre" 
            type="text" 
            required 
            placeholder="Ej: Laptop Gamer"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label class="form-label">Precio</label>
          <input 
            v-model="producto.precio" 
            type="number" 
            required 
            min="0"
            step="0.01"
            placeholder="Ej: 15000"
            class="form-input"
          />
        </div>
        
        <div class="form-actions">
          <button type="button" @click="cancelar" class="btn btn-cancel">
            Cancelar
          </button>
          <button type="submit" class="btn btn-submit">
            {{ esEdicion ? 'Actualizar' : 'Crear' }} Producto
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.form-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.form-card {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  width: 100%;
  max-width: 500px;
}

.form-title {
  text-align: center;
  color: #333;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-weight: 600;
  color: #555;
  font-size: 1rem;
}

.form-input {
  padding: 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.btn {
  flex: 1;
  padding: 1rem;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-cancel {
  background: #e0e0e0;
  color: #555;
}

.btn-cancel:hover {
  background: #d0d0d0;
  transform: translateY(-2px);
}

.btn-submit {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
}

@media (max-width: 768px) {
  .form-card {
    padding: 2rem;
    margin: 1rem;
  }
  
  .form-actions {
    flex-direction: column;
  }
}
</style>