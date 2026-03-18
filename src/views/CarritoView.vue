<script setup>
import { useCarritoStore } from '@/stores/carrito'
import { RouterLink } from 'vue-router'

const store = useCarritoStore()
</script>

<template>
  <div class="cart-container">
    <h1 class="page-title">🛒 Tu Carrito</h1>
    
    <div v-if="store.carrito.length === 0" class="empty-cart">
      <div class="empty-icon">🛒</div>
      <h2>Tu carrito está vacío</h2>
      <p>¡Agrega algunos productos!</p>
      <RouterLink to="/productos" class="btn btn-primary">
        Ver Productos
      </RouterLink>
    </div>

    <div v-else class="cart-content">
      <div class="cart-items">
        <div v-for="item in store.carrito" :key="item.id" class="cart-item">
          <div class="item-image">📦</div>
          <div class="item-details">
            <h3 class="item-name">{{ item.nombre }}</h3>
            <p class="item-price">${{ item.precio.toLocaleString() }} MXN</p>
            <p class="item-quantity">Cantidad: {{ item.cantidad }}</p>
          </div>
          <div class="item-total">
            <p class="subtotal">
              ${{ (item.precio * item.cantidad).toLocaleString() }} MXN
            </p>
            <button @click="store.eliminarDelCarrito(item.id)" class="btn-remove">
              🗑️
            </button>
          </div>
        </div>
      </div>

      <div class="cart-summary">
        <h2>Resumen del Pedido</h2>
        <div class="summary-row">
          <span>Total de artículos:</span>
          <span class="summary-value">{{ store.totalArticulos }}</span>
        </div>
        <div class="summary-row total">
          <span>Total a pagar:</span>
          <span class="summary-value total-price">${{ store.totalPrecio.toLocaleString() }} MXN</span>
        </div>
        <div class="summary-actions">
          <button @click="store.vaciarCarrito" class="btn btn-clear">
            Vaciar Carrito
          </button>
          <button class="btn btn-checkout">
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-container {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.page-title {
  color: white;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.empty-cart {
  background: white;
  padding: 4rem 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.empty-icon {
  font-size: 6rem;
  margin-bottom: 1rem;
  animation: bounce 1s ease infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

.empty-cart h2 {
  color: #333;
  margin-bottom: 0.5rem;
  font-size: 2rem;
}

.empty-cart p {
  color: #666;
  margin-bottom: 2rem;
  font-size: 1.2rem;
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.cart-item:hover {
  transform: translateX(5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.item-image {
  font-size: 3rem;
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
}

.item-details {
  flex: 1;
}

.item-name {
  font-size: 1.3rem;
  color: #333;
  margin-bottom: 0.3rem;
}

.item-price {
  color: #667eea;
  font-weight: bold;
  font-size: 1.1rem;
}

.item-quantity {
  color: #888;
  font-size: 0.9rem;
}

.item-total {
  text-align: right;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}

.subtotal {
  font-size: 1.3rem;
  font-weight: bold;
  color: #333;
}

.btn-remove {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.2rem;
  transition: all 0.3s ease;
}

.btn-remove:hover {
  transform: scale(1.1);
  box-shadow: 0 5px 15px rgba(250, 112, 154, 0.4);
}

.cart-summary {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  height: fit-content;
  position: sticky;
  top: 100px;
}

.cart-summary h2 {
  color: #333;
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
  border-bottom: 2px solid #667eea;
  padding-bottom: 0.5rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.summary-value {
  font-weight: bold;
  color: #555;
}

.summary-row.total {
  border-top: 2px solid #e0e0e0;
  padding-top: 1rem;
  margin-top: 1rem;
  font-size: 1.3rem;
}

.total-price {
  color: #667eea;
  font-size: 1.8rem;
}

.summary-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
}

.btn {
  padding: 1rem;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-clear {
  background: #e0e0e0;
  color: #555;
}

.btn-clear:hover {
  background: #d0d0d0;
}

.btn-checkout {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  color: white;
}

.btn-checkout:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(67, 233, 123, 0.4);
}

.btn-primary {
  display: inline-block;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 50px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
}

@media (max-width: 968px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
  
  .cart-summary {
    position: static;
  }
  
  .cart-item {
    flex-wrap: wrap;
  }
  
  .item-total {
    width: 100%;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #e0e0e0;
  }
}
</style>