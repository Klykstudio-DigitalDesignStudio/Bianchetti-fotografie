<template>
  <span class="brand-logo">
    <span class="brand-mark" aria-hidden="true">
      <img :src="(light ? site.logoLightUrl : site.logoDarkUrl) || (light ? '/brand/eye-cream.svg' : '/brand/eye-ink.svg')" width="44.474" height="25.2" alt="" />
    </span>
    <span class="brand-wordmark"><span class="brand-name">{{ name || site.brandName }}</span><span class="brand-caption">{{ site.brandCaption }}</span></span>
  </span>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useWebsiteContent } from '../lib/pages'
withDefaults(defineProps<{ light?: boolean; name?: string }>(), {light:false})
const {content} = useWebsiteContent()
const site = computed(() => content.value.site)
</script>
