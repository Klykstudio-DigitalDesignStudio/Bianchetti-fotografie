<template>
  <section class="section-space"><div class="site-container not-found-page">
    <h1 class="font-display page-title">{{ content.site.labels.pageNotFoundTitle }}</h1>
    <p class="lead">{{ content.site.labels.pageNotFoundDescription }}</p>
    <Bottone as="a" href="/">{{ content.site.labels.backToHome }}</Bottone>
    <Bottone as="a" href="/portfolio" variant="outline">{{ content.site.labels.backToPortfolio }}</Bottone>
  </div></section>
</template>
<script setup lang="ts">
import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import Bottone from '../components/Bottone.vue'
import { useWebsiteContent } from '../lib/pages'
import { applySeo } from '../lib/seo'
const {content} = useWebsiteContent()
const route = useRoute()
watchEffect(() => applySeo({title:content.value.site.labels.pageNotFoundTitle,description:content.value.site.labels.pageNotFoundDescription,siteTitle:content.value.site.seoTitleSuffix,path:route.path,noindex:true}))
</script>
