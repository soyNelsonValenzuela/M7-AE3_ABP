<script setup>
import { storeToRefs } from 'pinia'
import { useProductsStore } from '@/stores/products'
import ProductTable from '@/components/ProductTable.vue'

const store = useProductsStore()
const { query, productosFiltrados } = storeToRefs(store)
const { setQuery } = store
</script>

<template>
  <section class="py-3">
    <h2 class="h3 mb-3">Buscar / Filtrar productos</h2>

    <form class="row gy-2 gx-2 align-items-end mb-3" @submit.prevent>
      <div class="col-12 col-md-6 col-lg-4">
        <label class="form-label" for="q">Nombre del producto</label>
        <input
          id="q"
          type="text"
          class="form-control"
          v-model.trim="query"
          placeholder="Ej: tel, audí..."
        />
      </div>
      <div class="col-12 col-md-auto">
        <button type="button" class="btn btn-outline-secondary" @click="setQuery('')">
          Limpiar
        </button>
      </div>
    </form>

    <ProductTable :items="productosFiltrados" />
  </section>
</template>

<style scoped>
/* ——— Sección / título ——— */
section {
  background: linear-gradient(180deg, color-mix(in oklab, var(--surface) 90%, transparent), var(--surface));
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 1.25rem);
  box-shadow: 0 6px 18px rgba(0,0,0,.25);
  padding: clamp(1rem, 2.5vw, 1.5rem);
}

h2.h3 {
  margin-bottom: .75rem;
  letter-spacing: -0.02em;
  font-weight: 800;
  position: relative;
  display: inline-block;
  background: var(--grad-primary);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
h2.h3::after {
  content: "";
  position: absolute;
  left: 0; bottom: -6px;
  width: 100%;
  height: 3px;
  border-radius: 999px;
  background: var(--grad-primary);
  opacity: .65;
}

/* ——— Formulario ——— */
.form-label {
  color: var(--muted);
  font-weight: 600;
  letter-spacing: .01em;
}

/* Campo de búsqueda con icono y micro-animación */
.form-control {
  border-radius: 999px;
  padding-left: 2.4rem; /* espacio para icono */
  background: color-mix(in oklab, var(--surface) 96%, black 4%);
  border: 1px solid var(--border);
  color: var(--text);
  transition: border-color .2s ease, box-shadow .2s ease, transform .08s ease;
  background-image:
    url("data:image/svg+xml,%3Csvg width='18' height='18' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='11' cy='11' r='7' stroke='%23aeb6c2' stroke-width='2'/%3E%3Cpath d='M20 20L17 17' stroke='%23aeb6c2' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: 12px 50%;
  background-size: 18px;
}
.form-control::placeholder {
  color: color-mix(in oklab, var(--muted) 80%, transparent);
}
.form-control:focus {
  outline: none;
  border-color: color-mix(in oklab, var(--color-primary) 60%, var(--border));
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--color-accent) 45%, transparent);
  transform: translateY(-1px);
}

/* ——— Botón limpiar ——— */
.btn.btn-outline-secondary {
  --_border: color-mix(in oklab, var(--border) 60%, var(--color-primary) 40%);
  color: var(--text);
  border-color: var(--_border);
  border-radius: 999px;
  font-weight: 600;
  transition: background .2s ease, border-color .2s ease, transform .08s ease;
}
.btn.btn-outline-secondary:hover,
.btn.btn-outline-secondary:focus {
  color: #fff;
  background-image: var(--grad-primary);
  border-color: transparent;
  transform: translateY(-1px);
}
.btn.btn-outline-secondary:active { transform: translateY(0); }

/* ——— Ajustes de grilla del formulario ——— */
form.row {
  margin-bottom: .75rem;
}
@media (max-width: 576px) {
  .col-12.col-md-auto {
    width: 100%;
  }
  .btn.btn-outline-secondary {
    width: 100%;
  }
}

/* ——— Espaciado con la tabla ——— */
section :deep(.table-responsive) {
  margin-top: .5rem;
}
</style>