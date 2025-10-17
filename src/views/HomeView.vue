<script setup>
import { storeToRefs } from 'pinia'
import { useProductsStore } from '@/stores/products'
import ProductTable from '@/components/ProductTable.vue'

const store = useProductsStore()
const { totalProductos, stockTotal, productosConStock } = storeToRefs(store)
</script>

<template>
  <section class="py-3">
    <h1 class="display-5 fw-bold mb-3">TecnoChile</h1>
    <p class="text-muted mb-4">
      Sistema de gestión de productos (SPA con Vue 3, Router y Pinia).
    </p>

    <div class="row g-3 mb-4">
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card shadow-sm h-100">
          <div class="card-body">
            <div class="text-muted small">Productos registrados</div>
            <div class="fs-2 fw-semibold">{{ totalProductos }}</div>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6 col-lg-4">
        <div class="card shadow-sm h-100">
          <div class="card-body">
            <div class="text-muted small">Stock total</div>
            <div class="fs-2 fw-semibold">{{ stockTotal }}</div>
          </div>
        </div>
      </div>
    </div>

    <h2 class="h4 mb-3">Listado de productos con stock</h2>
    <ProductTable :items="productosConStock" />
  </section>
</template>

<style>
section {
  background: linear-gradient(180deg, color-mix(in oklab, var(--surface) 90%, transparent), var(--surface));
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  padding: clamp(1.5rem, 3vw, 2.5rem);
}

h1.display-5 {
  background: var(--grad-primary);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}
p.text-muted {
  font-size: 1.05rem;
  color: color-mix(in oklab, var(--muted) 85%, transparent);
}

.card {
  border: none;
  border-radius: var(--radius-lg);
  background: linear-gradient(180deg, color-mix(in oklab, var(--surface) 88%, transparent), var(--surface));
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  overflow: hidden;
  position: relative;
}
.card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(91, 124, 250, 0.15), rgba(255, 77, 141, 0.1));
  opacity: 0;
  transition: opacity 0.25s ease;
}
.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.35);
}
.card:hover::before {
  opacity: 1;
}

.card-body {
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.card .text-muted.small {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 600;
  font-size: 0.75rem;
  color: color-mix(in oklab, var(--muted) 80%, transparent);
}

.card .fs-2 {
  font-size: clamp(1.8rem, 4vw, 2.4rem);
  font-weight: 800;
  color: color-mix(in oklab, var(--color-primary) 85%, var(--text));
  margin-top: 0.25rem;
}

h2.h4 {
  font-weight: 800;
  letter-spacing: -0.01em;
  color: var(--text);
  position: relative;
  display: inline-block;
  margin-top: 1rem;
}
h2.h4::after {
  content: "";
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 100%;
  height: 3px;
  border-radius: 999px;
  background: var(--grad-primary);
  opacity: 0.6;
}

@media (max-width: 768px) {
  section {
    padding: 1rem;
  }
  .card-body {
    padding: 1rem 1.2rem;
  }
}
</style>
