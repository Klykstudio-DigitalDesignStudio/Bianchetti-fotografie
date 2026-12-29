<template>
  <WaveDivider colors="cream-lime" />
  <section class="page-callout">
    <div class="site-container callout-layout">
      <div><h2 class="font-display section-title">{{ callout.title }}</h2><p class="lead">{{ callout.description }}</p><Bottone as="a" :href="callout.href" class="fb-button-dark">{{ callout.label }} <span aria-hidden="true">→</span></Bottone></div>
      <div class="bloom-motif" aria-hidden="true"><img src="/brand/bloom-ink.svg" width="193.171" height="193.235" alt="" /></div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useWebsiteContent } from '../lib/pages'
import Bottone from './Bottone.vue'
import WaveDivider from './WaveDivider.vue'
const {content} = useWebsiteContent()
const callout = computed(() => content.value.site.callout)
</script>
