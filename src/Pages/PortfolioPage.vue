<template>
  <section class="portfolio-page section-space">
    <div class="site-container">
      <div class="portfolio-page-heading">
        <div><h1 class="font-display page-title preserve-lines">{{ page.title }}</h1><p class="lead preserve-lines">{{ page.description }}</p></div>
        <div class="portfolio-eye" aria-hidden="true"><img src="/brand/eye-portfolio.svg" width="153.359" height="86.897" alt="" /></div>
      </div>
      <div class="portfolio-filters" role="group" :aria-label="page.filtersLabel">
        <button type="button" class="filter-button" :aria-pressed="selectedCategory === ''" aria-controls="portfolio-grid" @click="selectedCategory = ''">{{ page.allLabel }}</button>
        <button v-for="category in content.categories" :key="category._id" type="button" class="filter-button" :aria-pressed="selectedCategory === category._id" aria-controls="portfolio-grid" @click="selectedCategory = category._id">{{ category.title }}</button>
      </div>
      <p class="portfolio-count" role="status" aria-live="polite">{{ content.site.labels.albumShown }} {{ filteredAlbums.length }} / {{ content.home.albums.length }}</p>
      <div id="portfolio-grid" class="album-grid portfolio-grid">
        <AlbumCard v-for="album in filteredAlbums" :key="album._id" :album="album" :show-summary="false" />
      </div>
      <p v-if="!filteredAlbums.length" class="empty-portfolio">{{ page.emptyMessage }}</p>
    </div>
  </section>
  <ContactCallout />
</template>
<script setup lang="ts">
import { computed, ref, watch, watchEffect } from 'vue'
import { useWebsiteContent } from '../lib/pages'
import { applySeo } from '../lib/seo'
import { toAbsoluteUrl } from '../lib/site'
import AlbumCard from '../components/AlbumCard.vue'
import ContactCallout from '../components/ContactCallout.vue'
const {content} = useWebsiteContent()
const page = computed(() => content.value.portfolioPage)
const selectedCategory = ref('')
const filteredAlbums = computed(() => content.value.home.albums.filter(album => !selectedCategory.value || album.categoryId === selectedCategory.value))
watch(() => content.value.categories, categories => { if (!categories.some(category => category._id === selectedCategory.value)) selectedCategory.value = '' })
watchEffect(() => applySeo({
  ...page.value.seo, image:page.value.seo.imageUrl,siteTitle:content.value.site.seoTitleSuffix,path:'/portfolio',
  jsonLd:{'@context':'https://schema.org','@type':'CollectionPage',name:page.value.title,url:toAbsoluteUrl('/portfolio'),description:page.value.description},
}))
</script>
