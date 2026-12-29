<template>
  <section class="contact-page section-space">
    <div class="site-container contact-page-layout">
      <div class="contact-page-copy">
        <h1 class="font-display page-title preserve-lines">{{ page.title }}</h1>
        <p class="lead preserve-lines">{{ page.description }}</p>
        <div v-if="content.site.social.cards.length" class="contact-social-links">
          <a v-for="(card,index) in content.site.social.cards" :key="index" :href="card.href" target="_blank" rel="noopener noreferrer">{{ card.title }} <span aria-hidden="true">↗</span></a>
        </div>
        <div class="contact-eye" aria-hidden="true"><img src="/brand/eye-contact.svg" width="138.023" height="78.2069" alt="" /></div>
      </div>
      <div class="contact-page-panel">
        <h2 class="font-display">{{ page.panelTitle }}</h2>
        <p class="preserve-lines">{{ page.panelDescription }}</p>
        <ContactChannels />
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useWebsiteContent } from '../lib/pages'
import { applySeo } from '../lib/seo'
import { toAbsoluteUrl } from '../lib/site'
import ContactChannels from '../components/ContactChannels.vue'
const {content} = useWebsiteContent()
const page = computed(() => content.value.contactPage)
watchEffect(() => applySeo({
  ...page.value.seo,image:page.value.seo.imageUrl,siteTitle:content.value.site.seoTitleSuffix,path:'/contatti',
  jsonLd:{'@context':'https://schema.org','@type':'ContactPage',name:page.value.title,url:toAbsoluteUrl('/contatti'),description:page.value.description},
}))
</script>
