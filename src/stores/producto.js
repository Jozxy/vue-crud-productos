import { defineStore } from 'pinia'

export const useProductoStore = defineStore('producto', {
  state: () => ({
    productos: [
      { id: 1, nombre: "Laptop Gamer", precio: 15000 },
      { id: 2, nombre: "Mouse Inalámbrico", precio: 500 },
      { id: 3, nombre: "Teclado Mecánico", precio: 1200 },
      { id: 4, nombre: "Monitor 24 pulgadas", precio: 3500 },
      { id: 5, nombre: "Silla Ergonómica", precio: 2800 }
    ]
  }),
  getters: {
    obtenerProductoPorId: (state) => {
      return (id) => state.productos.find((p) => p.id === id)
    }
  },
  actions: {
    crearProducto(producto) {
      producto.id = Date.now() // ID simple basado en tiempo
      this.productos.push(producto)
    },
    actualizarProducto(id, productoActualizado) {
      const index = this.productos.findIndex(p => p.id === id)
      if (index !== -1) {
        this.productos[index] = { ...productoActualizado, id }
      }
    },
    eliminarProducto(id) {
      this.productos = this.productos.filter(p => p.id !== id)
    }
  }
})