<template>
  <RouterLink :to="href" :class="['fb-nav-item', { 'fb-nav-item-highlight': highlight }]" @click="$emit('navigate')">
    <slot />
  </RouterLink>
</template>

<script setup lang="ts">
defineProps<{ href: string; highlight?: boolean }>()
defineEmits<{ (e: 'navigate'): void }>()
</script>
