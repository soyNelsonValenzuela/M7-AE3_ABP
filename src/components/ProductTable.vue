<script setup>
const props = defineProps({
  items: {
    type: Array,
    default: () => []
  }
}) 
</script>

<template>
  <div class="table-responsive">
    <table class="table table-hover align-middle">
      <thead class="table-light">
        <tr>
          <th scope="col">Código</th>
          <th scope="col">Nombre</th>
          <th scope="col" class="text-end">Stock</th>
          <th scope="col" class="text-end">Precio</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in items" :key="p.codigo">
          <td class="fw-medium">{{ p.codigo }}</td>
          <td>
            <span>{{ p.nombre }}</span>
            <span v-if="p.destacado" class="badge text-bg-warning ms-2">Destacado</span>
            <div class="small text-muted">Color: {{ p.color }}</div>
          </td>
          <td class="text-end">{{ p.stock }}</td>
          <td class="text-end">${{ Intl.NumberFormat('es-CL').format(p.precio) }}</td>
        </tr>
        <tr v-if="!items.length">
          <td colspan="4" class="text-center text-muted py-4">No hay productos que mostrar.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.table {
  --table-bg: color-mix(in oklab, var(--surface) 94%, transparent);
  border-color: transparent;
  background: var(--table-bg);
  border: 1px solid var(--table-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  transition: all 0.3s ease;
}

.table thead {
  background: linear-gradient(
    135deg,
    color-mix(in oklab, var(--color-primary) 30%, var(--surface) 70%),
    color-mix(in oklab, var(--color-accent) 25%, var(--surface) 75%)
  );
  color: #fff;
  font-weight: 700;
  letter-spacing: 0.02em;
  border-bottom: 1px solid var(--border);
}

.table tbody tr {
  transition: background 0.25s ease, transform 0.15s ease;
}
.table tbody tr:hover {
  background: color-mix(in oklab, var(--surface) 80%, var(--color-primary) 10%);
  transform: translateY(-2px);
}

.table td,
.table th {
  border-color: color-mix(in oklab, var(--border) 70%, transparent);
  padding-block: 0.9rem;
  vertical-align: middle;
}

td.fw-medium {
  font-weight: 600;
  color: color-mix(in oklab, var(--color-primary) 80%, var(--text));
}

.badge.text-bg-warning {
  background: var(--grad-primary);
  color: #fff;
  border: none;
  box-shadow: 0 0 10px rgba(255, 77, 141, 0.4);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.table td.text-muted {
  color: var(--muted) !important;
}

.table-responsive {
  border-radius: var(--radius-lg);
  background: color-mix(in oklab, var(--surface) 98%, transparent);
  padding: 0.5rem;
}

.text-end {
  font-variant-numeric: tabular-nums;
}

@media (max-width: 768px) {
  .table-responsive {
    overflow-x: auto;
    scrollbar-color: var(--color-primary) var(--surface);
    scrollbar-width: thin;
  }
  .table-responsive::-webkit-scrollbar {
    height: 6px;
  }
  .table-responsive::-webkit-scrollbar-thumb {
    background: var(--color-primary);
    border-radius: 999px;
  }
}
</style>
