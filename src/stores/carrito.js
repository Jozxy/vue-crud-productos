import { defineStore } from 'pinia'

export const useCarritoStore = defineStore('carrito', {
  state: () => ({
    carrito: []
  }),
  getters: {
    totalArticulos: (state) => {
      return state.carrito.reduce((acc, item) => acc + item.cantidad, 0)
    },
    totalPrecio: (state) => {
      return state.carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0)
    }
  },
  actions: {
    agregarAlCarrito(producto) {
      const existe = this.carrito.find(item => item.id === producto.id)
      if (existe) {
        existe.cantidad++
      } else {
        this.carrito.push({ ...producto, cantidad: 1 })
      }
    },
    eliminarDelCarrito(id) {
      this.carrito = this.carrito.filter(item => item.id !== id)
    },
    vaciarCarrito() {
      this.carrito = []
    }
  }
})