<template>
  <picture class="wave-transition" aria-hidden="true">
    <source media="(max-width: 639px)" :srcset="'/brand/wave-' + colors + '-mobile.svg'" />
    <img :src="'/brand/wave-' + colors + '.svg'" width="1440" height="86" alt="" />
  </picture>
</template>
<script setup lang="ts">
defineProps<{colors:'cream-lilac'|'lilac-cream'|'cream-lime'|'lilac-lime'}>()
</script>
