<template>
  <footer class="site-footer">
    <div class="site-container">
      <div class="footer-main">
        <div><RouterLink to="/" class="footer-brand"><BrandLogo light /></RouterLink><p class="footer-description">{{ site.footer.description }}</p></div>
        <nav class="footer-navigation" :aria-label="site.labels.footerNavigationLabel">
          <RouterLink to="/">{{ site.navigation.home }}</RouterLink><RouterLink to="/chi-sono">{{ site.navigation.about }}</RouterLink>
          <RouterLink to="/portfolio">{{ site.navigation.portfolio }}</RouterLink><RouterLink to="/contatti">{{ site.navigation.contact }}</RouterLink>
        </nav>
        <div class="footer-links">
          <a v-for="(link,index) in site.footer.links" :key="index" :href="link.href" :target="link.href.startsWith('http') ? '_blank' : undefined" :rel="link.href.startsWith('http') ? 'noopener noreferrer' : undefined">{{ link.label }} <span aria-hidden="true">→</span></a>
          <RouterLink v-if="site.footer.backToTopHref.startsWith('/') || site.footer.backToTopHref.startsWith('#')" :to="site.footer.backToTopHref.startsWith('#') ? '/' + site.footer.backToTopHref : site.footer.backToTopHref">{{ site.footer.backToTopLabel }} ↑</RouterLink>
          <a v-else :href="site.footer.backToTopHref">{{ site.footer.backToTopLabel }} ↑</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>{{ site.footer.copyrightText }}</p>
        <p class="footer-credits">{{ site.footer.creditsPrefix }} <template v-for="(credit,index) in site.footer.credits" :key="index"><span v-if="index">{{ site.footer.creditsSeparator }}</span><a :href="credit.href" target="_blank" rel="noopener noreferrer">{{ credit.label }}</a></template></p>
      </div>
    </div>
  </footer>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import BrandLogo from './BrandLogo.vue'
import { useWebsiteContent } from '../lib/pages'
const {content} = useWebsiteContent()
const site = computed(() => content.value.site)
</script>
