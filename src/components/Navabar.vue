<template>
  <a class="skip-link" href="#main-content">{{ site.labels.skipToContent }}</a>
  <header class="site-header" @keydown.esc="closeMenu">
    <nav class="site-container header-inner" :aria-label="site.labels.navigationLabel">
      <RouterLink class="header-brand" to="/" :aria-label="site.logoAlt" @click="closeMenu"><BrandLogo /></RouterLink>
      <button ref="menuButton" class="menu-toggle" type="button" :aria-expanded="isOpen" aria-controls="mobile-menu" @click="isOpen = !isOpen">{{ isOpen ? site.labels.menuClose : site.labels.menuOpen }}</button>
      <ul class="desktop-navigation">
        <li v-for="item in items" :key="item.href"><NavItem :href="item.href" :highlight="item.href === '/contatti'">{{ item.label }} <span v-if="item.href === '/contatti'" aria-hidden="true">→</span></NavItem></li>
      </ul>
    </nav>
    <nav v-if="isOpen" id="mobile-menu" class="mobile-navigation site-container" :aria-label="site.labels.mobileNavigationLabel">
      <NavItem v-for="item in items" :key="item.href" :href="item.href" :highlight="item.href === '/contatti'" @navigate="closeMenu">{{ item.label }} <span v-if="item.href === '/contatti'" aria-hidden="true">→</span></NavItem>
    </nav>
  </header>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BrandLogo from './BrandLogo.vue'
import NavItem from './NavItem.vue'
import { useWebsiteContent } from '../lib/pages'
const {content} = useWebsiteContent()
const site = computed(() => content.value.site)
const items = computed(() => [
  {href:'/',label:site.value.navigation.home}, {href:'/chi-sono',label:site.value.navigation.about},
  {href:'/portfolio',label:site.value.navigation.portfolio}, {href:'/contatti',label:site.value.navigation.contact},
])
const route = useRoute()
const isOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
function closeMenu(event?: Event) { isOpen.value = false; if (event instanceof KeyboardEvent) menuButton.value?.focus() }
watch(() => route.fullPath, () => { isOpen.value = false })
</script>
