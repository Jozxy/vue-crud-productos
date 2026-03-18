<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="home">
    <div class="hero">
      <h1 class="hero-title">🛍️ CRUD de Productos</h1>
      <p class="hero-subtitle">Gestiona tu inventario de forma simple y elegante</p>
      
      <div class="hero-buttons">
        <RouterLink to="/productos" class="btn btn-primary">
          <span>📦</span> Ver Productos
        </RouterLink>
        <RouterLink to="/productos/crear" class="btn btn-secondary">
          <span>✨</span> Crear Producto
        </RouterLink>
        <RouterLink to="/carrito" class="btn btn-accent">
          <span>🛒</span> Mi Carrito
        </RouterLink>
      </div>
    </div>
    
    <div class="features">
      <h2 class="features-title">Características</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">➕</div>
          <h3>Crear Productos</h3>
          <p>Agrega nuevos productos fácilmente</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">✏️</div>
          <h3>Editar</h3>
          <p>Modifica la información cuando necesites</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🗑️</div>
          <h3>Eliminar</h3>
          <p>Remueve productos que ya no necesites</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🛒</div>
          <h3>Carrito</h3>
          <p>Agrega productos y calcula el total</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
  animation: fadeIn 0.8s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  margin-bottom: 3rem;
}

.hero-title {
  font-size: 3rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
  animation: slideDown 0.8s ease;
}

.hero-subtitle {
  font-size: 1.3rem;
  color: #666;
  margin-bottom: 2.5rem;
  animation: slideDown 0.8s ease 0.2s backwards;
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-30px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero-buttons {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  animation: slideUp 0.8s ease 0.4s backwards;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn span {
  font-size: 1.3rem;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
}

.btn-secondary {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.btn-secondary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(245, 87, 108, 0.4);
}

.btn-accent {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
}

.btn-accent:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(79, 172, 254, 0.4);
}

.features {
  background: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.features-title {
  text-align: center;
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 3rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;
}

.feature-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  color: #667eea;
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
}

.feature-card p {
  color: #666;
  font-size: 1rem;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
}
</style>