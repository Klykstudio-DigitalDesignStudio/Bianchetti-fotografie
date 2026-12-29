<template>
  <section class="about-page-intro section-space">
    <div class="site-container about-page-layout">
      <div class="about-page-copy">
        <h1 class="font-display page-title preserve-lines">{{ page.title }}</h1>
        <h2 class="font-display about-page-subtitle">{{ page.subtitle }}</h2>
        <p class="lead preserve-lines">{{ page.description }}</p>
        <Bottone as="a" :href="page.cta.href">{{ page.cta.label }} <span aria-hidden="true">→</span></Bottone>
      </div>
      <div class="about-page-portrait">
        <img :src="page.imageUrl" :alt="page.imageAlt" class="about-page-photo" fetchpriority="high" />
        <div class="about-ribbons" aria-hidden="true"><img src="/brand/about-ribbons.png" width="540" height="304" alt="" /></div>
      </div>
    </div>
  </section>
  <WaveDivider colors="cream-lilac" />
  <section class="process-section section-space">
    <div class="site-container">
      <h2 class="font-display section-title preserve-lines">{{ page.processTitle }}</h2>
      <div class="process-grid">
        <article v-for="(step,index) in page.steps" :key="step._key || index"><p class="eyebrow">{{ step.number }}</p><h3 class="font-display">{{ step.title }}</h3><p class="preserve-lines">{{ step.description }}</p></article>
      </div>
    </div>
  </section>
  <WaveDivider colors="lilac-cream" />
  <section class="portfolio-bridge section-space">
    <div class="site-container about-layout">
      <div class="bridge-photo"><img :src="page.portfolioImageUrl" :alt="page.portfolioImageAlt" loading="lazy" decoding="async" /></div>
      <div class="about-page-copy"><h2 class="font-display section-title preserve-lines">{{ page.portfolioTitle }}</h2><Bottone as="a" :href="page.portfolioCta.href">{{ page.portfolioCta.label }} <span aria-hidden="true">→</span></Bottone></div>
    </div>
  </section>
  <ContactCallout />
</template>
<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useWebsiteContent } from '../lib/pages'
import { applySeo } from '../lib/seo'
import { toAbsoluteUrl } from '../lib/site'
import Bottone from '../components/Bottone.vue'
import WaveDivider from '../components/WaveDivider.vue'
import ContactCallout from '../components/ContactCallout.vue'
const {content} = useWebsiteContent()
const page = computed(() => content.value.aboutPage)
watchEffect(() => applySeo({
  ...page.value.seo, image:page.value.seo.imageUrl || page.value.imageUrl, siteTitle:content.value.site.seoTitleSuffix,path:'/chi-sono',
  jsonLd:{'@context':'https://schema.org','@type':'AboutPage',name:page.value.title,url:toAbsoluteUrl('/chi-sono'),description:page.value.description},
}))
</script>
