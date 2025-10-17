# 🧩 M7-AE3-ABP — TecnoChile: Panel de Gestión de Productos

Este proyecto corresponde a la **Actividad Evaluada N°3 (ABP)** del módulo **Desarrollo Front-End con Vue.js** del Bootcamp **Talento Digital / UNAB**.  
El objetivo fue construir una **SPA (Single Page Application)** que gestione un listado de productos, aplicando conceptos de **ruteo**, **estado global** y **componentización** en Vue 3.

---

## 🚀 Tecnologías utilizadas

- **Vue 3** (Composition API)
- **Vite** como entorno de desarrollo moderno  
  *(en reemplazo de Vue-CLI, por velocidad y compatibilidad con ES Modules)*
- **Pinia** como gestor de estado  
  *(sucesor oficial de Vuex, recomendado por el equipo de Vue)*
- **Vue Router 4** para navegación SPA
- **Bootstrap 5.3** vía CDN
- **CSS personalizado** con variables y gradientes en  
  [`src/assets/vibrant-theme.css`](src/assets/vibrant-theme.css)

---

## 🧠 Objetivos pedagógicos cumplidos

| Requisito del enunciado | Implementación |
|--------------------------|----------------|
| SPA con **Vue Router** | 2 vistas principales: `HomeView` y `BuscarView` |
| Gestión de **estado global** con Vuex | Implementado con **Pinia** (equivalente moderno) |
| Vista principal con `h1`, menú y resumen de datos | Componente `HomeView.vue` con tarjetas de métricas |
| Filtro / búsqueda de productos por nombre | `BuscarView.vue` + `ProductTable.vue` |
| Cálculo de contadores globales (total productos, stock total) | Getters reactivos en `products.js` |
| Componentización y reactividad | Componentes: `Navbar`, `ProductTable`, `Footer` |
| Uso de framework CSS (Bootstrap) | Bootstrap 5.3 + tema personalizado (`vibrant-theme.css`) |

---

## 🧩 Estructura del proyecto

```
src/
├── assets/
│   ├── vibrant-theme.css
│   └── main.css
├── components/
│   ├── Navbar.vue
│   ├── ProductTable.vue
│   └── Footer.vue
├── stores/
│   └── products.js
├── views/
│   ├── HomeView.vue
│   └── BuscarView.vue
├── router/
│   └── index.js
├── App.vue
└── main.js
```

---

## 🧱 Lógica de la aplicación

La **store Pinia** `products.js` mantiene un arreglo reactivo de productos, con propiedades:

```js
{ codigo, nombre, stock, precio, color, destacado }
```

### Getters principales
- `totalProductos`: cantidad de registros.
- `stockTotal`: suma total de unidades.
- `productosConStock`: solo ítems con stock > 0.
- `productosFiltrados`: filtrado dinámico según `query`.

### Acciones
- `setQuery(valor)`: actualiza el filtro global.
- `upsertProducto(item)`: inserta o actualiza un producto por código.

El **estado es reactivo** y compartido entre las vistas `Home` y `Buscar`.

---

## 💻 Instrucciones de uso

### 1. Clonar el repositorio
```bash
git clone https://github.com/tuusuario/m7-ae3-abp.git
cd m7-ae3-abp
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Ejecutar en modo desarrollo
```bash
npm run dev
```
Abrir la aplicación en [http://localhost:5173](http://localhost:5173).

### 4. Compilar para producción
```bash
npm run build
```

---

## 🎨 Diseño y tema

El archivo [`vibrant-theme.css`](src/assets/vibrant-theme.css) redefine variables CSS para crear un aspecto **vibrante y moderno**, con soporte de modo oscuro/claro, gradientes, radios suaves y sombras profundas.  
Colores principales:
- Azul eléctrico `#5b7cfa`
- Magenta neón `#ff4d8d`
- Cian brillante `#22d3ee`
- Superficie oscura `#161922`

---

## 🧾 Autor

**Nelson Valenzuela**  
Desarrollador Web Fullstack — Bootcamp Talento Digital / UNAB  
GitHub: [@soyNelsonValenzuela](https://github.com/soyNelsonValenzuela)

---

## ⚙️ Notas técnicas y justificación

- **Pinia →** reemplaza completamente a Vuex en Vue 3, manteniendo la reactividad, los getters y las acciones.  
- **Vite →** reemplaza a Vue-CLI como entorno oficial recomendado, mejorando la velocidad de desarrollo.  
- Se respetan todos los objetivos del PDF original, solo actualizando el stack a las prácticas modernas de Vue 3.

---

## 🧪 Verificación

| Prueba | Resultado |
|--------|------------|
| Inicio renderiza métricas correctas | ✅ |
| Buscar filtra por nombre (case-insensitive) | ✅ |
| “Limpiar” resetea el filtro global | ✅ |
| Router navega sin recargar página | ✅ |
| Estado sincronizado entre vistas | ✅ |
| Bootstrap y tema personalizado cargan sin errores | ✅ |

---

> Proyecto académico entregado como parte del módulo **M7: Desarrollo Front-End con Vue.js**.  
> Licencia MIT – Uso educativo.
