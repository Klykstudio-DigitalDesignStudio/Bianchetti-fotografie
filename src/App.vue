<template>
  <div class="site-shell">
    <Navabar />
    <main id="main-content" tabindex="-1"><router-view /></main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Footer from './components/Footer.vue'
import Navabar from './components/Navabar.vue'
</script>
