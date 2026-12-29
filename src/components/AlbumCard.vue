<template>
  <RouterLink :to="{name:'album-detail',params:{slug:album.slug}}" class="album-card" data-gsap-card>
    <article>
      <div class="album-card-photo"><img :src="album.coverImageUrl" :alt="album.coverImageAlt" loading="lazy" decoding="async" /></div>
      <div class="album-card-copy">
        <div class="album-card-meta"><p class="eyebrow">{{ album.categoryTitle || labels.albumLabel }}</p><span aria-hidden="true">→</span></div>
        <h3 class="font-display">{{ album.title }}</h3>
        <p v-if="showSummary" class="album-summary">{{ album.summary }}</p>
        <span v-if="showSummary" class="album-card-action">{{ labels.openAlbum }} <span aria-hidden="true">→</span></span>
      </div>
    </article>
  </RouterLink>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useWebsiteContent } from '../lib/pages'
import type { PhotoAlbum } from '../lib/content'
withDefaults(defineProps<{album:PhotoAlbum;showSummary?:boolean}>(),{showSummary:true})
const {content} = useWebsiteContent()
const labels = computed(() => content.value.site.labels)
</script>
