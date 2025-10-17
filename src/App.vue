<script setup>
import { RouterLink, RouterView } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
</script>

<template>
  <header>
    <Navbar />
  </header>

  <main class="container py-4">
    <RouterView />
  </main>

  <footer class="border-top py-4 mt-5">
    <Footer />
  </footer>
</template>

<style scoped>
/* Nada intrusivo: Bootstrap hace la mayor parte del trabajo */
</style>