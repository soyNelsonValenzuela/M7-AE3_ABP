// Pinia store moderno con Composition API
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

/**
 * Estructura de producto:
 * { codigo: "0001", nombre: "Audifonos", stock: 100, precio: 30000, color: "blue", destacado: true }
 */
export const useProductsStore = defineStore('products', () => {
  // ---- STATE ----
  const productos = ref([
    { codigo: '0001', nombre: 'Audífonos',  stock: 100, precio: 30000, color: 'blue', destacado: true  },
    { codigo: '0002', nombre: 'Televisor',  stock: 500, precio: 10000, color: 'red',  destacado: false },
    { codigo: '0003', nombre: 'Teléfono',   stock: 200, precio: 20000, color: 'red',  destacado: false },
    { codigo: '0004', nombre: 'Reloj',      stock: 300, precio: 40000, color: 'red',  destacado: true  },
  ])
  const query = ref('')

  // ---- GETTERS (computed) ----
  // Cantidad de productos registrados (no suma stock, solo cuántos ítems hay)
  const totalProductos = computed(() => productos.value.length)

  // Suma de stock total (suma del campo stock de todos los productos)
  const stockTotal = computed(() =>
    productos.value.reduce((acc, p) => acc + Number(p.stock || 0), 0)
  )

  // Listado de productos con stock > 0
  const productosConStock = computed(() =>
    productos.value.filter(p => Number(p.stock) > 0)
  )

  // Filtro por nombre usando el campo query (case-insensitive, trim)
  const productosFiltrados = computed(() => {
    const q = query.value.trim().toLowerCase()
    if (!q) return productosConStock.value
    return productosConStock.value.filter(p =>
      String(p.nombre ?? '').toLowerCase().includes(q)
    )
  })

  // ---- ACTIONS ----
function setQuery(val) { query.value = String(val ?? '').trim() }

  function upsertProducto(nuevo) {
    // normalización mínima
    const item = {
      codigo: String(nuevo.codigo ?? '').trim(),
      nombre: String(nuevo.nombre ?? '').trim(),
      stock: Number(nuevo.stock ?? 0),
      precio: Number(nuevo.precio ?? 0),
      color: String(nuevo.color ?? '').trim(),
      destacado: Boolean(nuevo.destacado),
    }
    const idx = productos.value.findIndex(p => p.codigo === item.codigo)
    if (idx >= 0) {
      productos.value[idx] = item
    } else {
      productos.value.push(item)
    }
  }

  return {
    // state
    productos, query,
    // getters
    totalProductos, stockTotal, productosConStock, productosFiltrados,
    // actions
    setQuery, upsertProducto,
  }
})