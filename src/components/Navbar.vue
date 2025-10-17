<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom sticky-top">
    <div class="container">
      <RouterLink class="navbar-brand fw-bold" to="/">TecnoChile</RouterLink>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
        aria-controls="mainNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNavbar">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/">Inicio</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/buscar"> Productos </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: color-mix(in oklab, var(--surface) 90%, transparent);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  transition: background 0.3s ease, box-shadow 0.3s ease;
}

.navbar.sticky-top {
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
}

.navbar-brand {
  font-weight: 800;
  font-size: 1.4rem;
  letter-spacing: -0.03em;
  background: var(--grad-primary);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  transition: opacity 0.25s ease;
}
.navbar-brand:hover {
  opacity: 0.85;
  text-shadow: 0 0 12px color-mix(in oklab, var(--color-primary) 60%, transparent);
}

.nav-link {
  color: var(--text);
  font-weight: 500;
  letter-spacing: 0.02em;
  position: relative;
  padding: 0.5rem 0.75rem;
  transition: color 0.3s ease;
}

.nav-link::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0%;
  height: 2px;
  border-radius: 999px;
  background: var(--grad-primary);
  transition: width 0.25s ease;
}

.nav-link:hover,
.nav-link:focus {
  color: var(--color-primary);
}
.nav-link:hover::after,
.nav-link:focus::after {
  width: 100%;
}

.router-link-active {
  color: var(--color-primary) !important;
  font-weight: 600;
}
.router-link-active::after {
  width: 100%;
}

.navbar-toggler {
  border: none;
  background: transparent;
  color: var(--text);
}
.navbar-toggler-icon {
  filter: invert(1) opacity(0.9);
  transition: filter 0.3s ease;
}
.navbar-toggler:hover .navbar-toggler-icon {
  filter: invert(1) brightness(1.4);
}
</style>