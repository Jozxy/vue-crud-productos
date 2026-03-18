<script setup>
import { useProductoStore } from '@/stores/producto'
import { useCarritoStore } from '@/stores/carrito'
import { RouterLink } from 'vue-router'

const productoStore = useProductoStore()
const carritoStore = useCarritoStore()

const agregar = (prod) => {
  carritoStore.agregarAlCarrito(prod)
}
const eliminar = (id) => productoStore.eliminarProducto(id)
</script>

<template>
  <div class="productos-container">
    <div class="header-section">
      <h1 class="page-title">📦 Productos</h1>
      <RouterLink to="/productos/crear" class="btn-create">
        <span>➕</span> Nuevo Producto
      </RouterLink>
    </div>

    <div v-if="productoStore.productos.length === 0" class="empty-state">
      <div class="empty-icon">📭</div>
      <h2>No hay productos</h2>
      <p>¡Comienza agregando tu primer producto!</p>
      <RouterLink to="/productos/crear" class="btn btn-primary">
        Crear Producto
      </RouterLink>
    </div>

    <div v-else class="products-grid">
      <div v-for="prod in productoStore.productos" :key="prod.id" class="product-card">
        <div class="product-image">
          <div class="product-placeholder">📦</div>
        </div>
        <div class="product-info">
          <h3 class="product-name">{{ prod.nombre }}</h3>
          <p class="product-price">${{ prod.precio.toLocaleString() }} MXN</p>
        </div>
        <div class="product-actions">
          <button @click="agregar(prod)" class="btn-action btn-cart" title="Agregar al carrito">
            🛒
          </button>
          <RouterLink :to="`/productos/${prod.id}`" class="btn-action btn-edit" title="Editar">
            ✏️
          </RouterLink>
          <button @click="eliminar(prod.id)" class="btn-action btn-delete" title="Eliminar">
            🗑️
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.productos-container {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.header-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.page-title {
  color: white;
  font-size: 2.5rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.btn-create {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: white;
  color: #667eea;
  text-decoration: none;
  border-radius: 50px;
  font-weight: bold;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.btn-create:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.empty-state {
  background: white;
  padding: 4rem 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.empty-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
}

.empty-state h2 {
  color: #333;
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: #666;
  margin-bottom: 2rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.product-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  animation: slideUp 0.5s ease;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.product-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.product-image {
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-placeholder {
  font-size: 5rem;
  opacity: 0.8;
}

.product-info {
  padding: 1.5rem;
}

.product-name {
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 0.5rem;
}

.product-price {
  font-size: 1.8rem;
  color: #667eea;
  font-weight: bold;
}

.product-actions {
  display: flex;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  background: #f8f9fa;
  border-top: 1px solid #e9ecef;
}

.btn-action {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 1.2rem;
  transition: all 0.3s ease;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-cart {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
}

.btn-cart:hover {
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(79, 172, 254, 0.4);
}

.btn-edit {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  color: white;
}

.btn-edit:hover {
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(67, 233, 123, 0.4);
}

.btn-delete {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  color: white;
}

.btn-delete:hover {
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(250, 112, 154, 0.4);
}

@media (max-width: 768px) {
  .header-section {
    flex-direction: column;
    text-align: center;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>