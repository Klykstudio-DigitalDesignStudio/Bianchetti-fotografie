<template>
  <section id="hero-section" ref="heroSection" class="home-hero">
    <div class="site-container hero-layout">
      <div class="hero-copy" data-gsap-hero-copy>
        <p class="eyebrow">{{ heroContent.eyebrow }}</p>
        <h1 class="font-display hero-title">{{ heroContent.title }}</h1>
        <div class="hero-introduction">
          <h2 class="hero-subtitle">{{ heroContent.subtitle }}</h2>
          <p class="lead">{{ heroContent.description }}</p>
        </div>
        <div class="hero-actions">
          <Bottone as="a" :href="heroContent.primaryCta.href" variant="full">{{ heroContent.primaryCta.label }} <span aria-hidden="true">→</span></Bottone>
          <Bottone as="a" :href="heroContent.secondaryCta.href" variant="outline">{{ heroContent.secondaryCta.label }} <span aria-hidden="true">→</span></Bottone>
        </div>
      </div>
      <div class="hero-media" data-gsap-hero-media @mouseenter="stopHeroSlider" @mouseleave="startHeroSlider" @focusin="stopHeroSlider" @focusout="startHeroSlider">
        <div class="hero-photo">
          <img v-for="(photo, index) in featuredImages" :key="photo.albumSlug + photo._key" :src="photo.imageUrl" :alt="index === activeHeroSlide ? photo.alt : ''" :aria-hidden="index !== activeHeroSlide"
            :fetchpriority="index === 0 ? 'high' : 'auto'" :class="{ 'is-active': index === activeHeroSlide }" />
        </div>
        <div class="hero-signature">
          <RouterLink v-if="currentHeroImage" :to="{ name: 'album-detail', params: { slug: currentHeroImage.albumSlug } }" class="featured-caption">
            <span class="eyebrow">{{ labels.featuredLabel }}</span>
            <span>{{ currentHeroImage.albumTitle }} <span aria-hidden="true">→</span></span>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>

  <div class="eye-divider" aria-hidden="true"><div class="eye-track"><div v-for="copy in 2" :key="copy" class="eye-group"><img v-for="index in 16" :key="index" :src="index % 2 ? '/brand/eye-pink.svg' : '/brand/eye-lime.svg'" width="108.77" height="61.6317" alt="" /></div></div></div>

  <section id="gallery" ref="gallerySection" class="gallery-section section-space">
    <div class="site-container" data-gsap-panel>
      <div class="section-heading gallery-heading" data-gsap-heading>
        <div>
          <p class="eyebrow">{{ galleryContent.eyebrow }}</p>
          <h2 class="font-display section-title">{{ galleryContent.title }}</h2>
          <p class="lead">{{ galleryContent.description }}</p>
        </div>
        <p class="album-counter" role="status">{{ labels.albumShown }} <strong>{{ String(visibleAlbums.length).padStart(2, '0') }} / {{ String(albums.length).padStart(2, '0') }}</strong></p>
      </div>
      <div id="album-grid" class="album-grid">
        <AlbumCard v-for="album in visibleAlbums" :key="album._id" :album="album" />
      </div>
      <Bottone as="a" :href="galleryContent.portfolioCta.href" variant="outline" class="gallery-toggle full-portfolio-link">{{ galleryContent.portfolioCta.label }} <span aria-hidden="true">→</span></Bottone>
    </div>
  </section>

  <picture class="wave-transition" aria-hidden="true">
    <source media="(max-width: 639px)" srcset="/brand/wave-cream-lilac-mobile.svg" />
    <img src="/brand/wave-cream-lilac.svg" width="1440" height="86" alt="" />
  </picture>
  <section id="about" ref="aboutSection" class="about-section section-space">
    <div class="site-container about-layout">
      <div class="about-media" data-gsap-about-media><img :src="aboutContent.imageUrl" :alt="aboutContent.imageAlt" loading="lazy" decoding="async" /></div>
      <div class="about-copy" data-gsap-about-copy>
        <p class="eyebrow">{{ aboutContent.role }}</p>
        <h2 class="font-display section-title">{{ aboutContent.title }}</h2>
        <p class="lead">{{ aboutContent.firstParagraph }}</p>
        <p>{{ aboutContent.secondParagraph }}</p>
        <Bottone as="a" :href="aboutContent.cta.href" class="about-more">{{ aboutContent.cta.label }} <span aria-hidden="true">→</span></Bottone>
      </div>
    </div>
  </section>
  <picture class="wave-transition" aria-hidden="true">
    <source media="(max-width: 639px)" srcset="/brand/wave-lilac-lime-mobile.svg" />
    <img src="/brand/wave-lilac-lime.svg" width="1440" height="86" alt="" />
  </picture>

  <section id="info" ref="infoSection" class="info-section">
    <div class="site-container info-layout">
      <div v-if="socialContent.cards.length" class="social-panel" data-gsap-info-left>
        <p class="eyebrow">{{ socialContent.eyebrow }}</p>
        <h2 class="font-display section-title">{{ socialContent.title }}</h2>
        <p class="lead">{{ socialContent.description }}</p>
        <div class="social-cards">
          <a v-for="(card, index) in socialContent.cards" :key="card.title + index" :href="card.href" target="_blank" rel="noopener noreferrer" class="social-card">
            <span class="eyebrow">{{ card.label }}</span>
            <span class="social-card-title font-display">{{ card.title }} <span aria-hidden="true">↗</span></span>
            <span>{{ card.description }}</span>
          </a>
        </div>
      </div>
      <div class="contact-panel" data-gsap-info-right>
        <div class="contact-heading">
          <div>
            <p class="eyebrow">{{ contactContent.eyebrow }}</p>
            <h2 class="font-display section-title">{{ contactContent.title }}</h2>
          </div>
          <div class="bloom-motif" aria-hidden="true"><img src="/brand/bloom-ink.svg" width="193.171" height="193.235" alt="" /></div>
        </div>
        <p class="lead">{{ contactContent.description }}</p>
        <ContactChannels />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Bottone from '../components/Bottone.vue'
import AlbumCard from '../components/AlbumCard.vue'
import ContactChannels from '../components/ContactChannels.vue'
import { useWebsiteContent } from '../lib/pages'
import { applySeo } from '../lib/seo'
import { toAbsoluteUrl } from '../lib/site'

gsap.registerPlugin(ScrollTrigger)

const { content: website, ready } = useWebsiteContent()
const labels = computed(() => website.value.site.labels)
let isDisposed = false
const initialVisibleAlbums = 6
const heroSection = ref<HTMLElement | null>(null)
const gallerySection = ref<HTMLElement | null>(null)
const aboutSection = ref<HTMLElement | null>(null)

const infoSection = ref<HTMLElement | null>(null)
const albums = computed(() => website.value.home.albums)
const aboutContent = computed(() => website.value.home.about)
const contactContent = computed(() => website.value.home.contact)
const galleryContent = computed(() => website.value.home.gallery)
const heroContent = computed(() => website.value.home.hero)

const socialContent = computed(() => website.value.site.social)
const featuredImages = computed(() => website.value.home.featuredImages)
const activeHeroSlide = ref(0)

const isHeroPaused = ref(false)

let heroSliderInterval: ReturnType<typeof setInterval> | null = null
let animationCleanup: Array<() => void> = []


const currentHeroImage = computed(() => {
    return featuredImages.value[activeHeroSlide.value] || featuredImages.value[0]
})

const visibleAlbums = computed(() => albums.value.slice(0, initialVisibleAlbums))

function stopHeroSlider() {
    if (!heroSliderInterval) {
        return
    }

    clearInterval(heroSliderInterval)
    heroSliderInterval = null
}


function startHeroSlider() {
    stopHeroSlider()

    if (isHeroPaused.value || featuredImages.value.length <= 1) {
        activeHeroSlide.value = 0
        return
    }

    heroSliderInterval = setInterval(() => {
        activeHeroSlide.value = (activeHeroSlide.value + 1) % featuredImages.value.length
    }, 6500)
}

function clearAnimations() {
    animationCleanup.forEach((cleanup) => cleanup())
    animationCleanup = []
    ScrollTrigger.refresh()
}

function setupScrollAnimation(target: HTMLElement | null, animation: () => void) {
    if (!target) {
        return
    }

    const context = gsap.context(animation, target)
    animationCleanup.push(() => context.revert())
}

function setupHomepageAnimations() {
    clearAnimations()

    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
    }

    setupScrollAnimation(heroSection.value, () => {
        const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } })
        timeline
            .from('[data-gsap-hero-copy] > *', {
                y: 24,
                opacity: 0,
                duration: 0.8,
                stagger: 0.08,
            })
            .from(
                '[data-gsap-hero-media]',
                {
                    y: 28,
                    opacity: 0,
                    scale: 0.98,
                    duration: 1,
                },
                0.18
            )
    })

    setupScrollAnimation(gallerySection.value, () => {
        gsap.from('[data-gsap-panel]', {
            y: 40,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: gallerySection.value,
                start: 'top 78%',
                once: true,
            },
        })

        gsap.from('[data-gsap-card]', {
            y: 34,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: gallerySection.value,
                start: 'top 70%',
                once: true,
            },
        })
    })

    setupScrollAnimation(aboutSection.value, () => {
        const timeline = gsap.timeline({
            defaults: { ease: 'power2.out' },
            scrollTrigger: {
                trigger: aboutSection.value,
                start: 'top 75%',
                once: true,
            },
        })

        timeline
            .from('[data-gsap-about-media]', {
                y: 36,
                opacity: 0,
                duration: 0.9,
            })
            .from(
                '[data-gsap-about-copy] > *',
                {
                    y: 22,
                    opacity: 0,
                    duration: 0.75,
                    stagger: 0.08,
                },
                0.16
            )
    })


    setupScrollAnimation(infoSection.value, () => {
        gsap.from('[data-gsap-info-left], [data-gsap-info-right]', {
            y: 34,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: infoSection.value,
                start: 'top 76%',
                once: true,
            },
        })
    })
}

function updateHomepageSeo() {
    const heroImage = featuredImages.value[0]?.imageUrl || aboutContent.value.imageUrl

    applySeo({
        title: website.value.homeSeo.title,
        siteTitle: website.value.site.seoTitleSuffix,
        description: website.value.homeSeo.description,
        path: '/',
        image: website.value.homeSeo.imageUrl || heroImage,
        type: 'website',
        jsonLd: [
            {
                '@context': 'https://schema.org',
                '@type': 'Person',
                name: website.value.site.brandName,
                jobTitle: aboutContent.value.role,
                description: `${aboutContent.value.firstParagraph} ${aboutContent.value.secondParagraph}`,
                image: aboutContent.value.imageUrl,
                url: toAbsoluteUrl('/'),
                sameAs: website.value.site.social.cards.map(card => card.href),
            },
            {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: website.value.site.brandName,
                url: toAbsoluteUrl('/'),
                description: heroContent.value.description,
            },
        ],
    })
}

if (import.meta.env.SSR) updateHomepageSeo()

onMounted(async () => {
    await ready
    if (isDisposed) return




    activeHeroSlide.value = 0

    isHeroPaused.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    startHeroSlider()
    await nextTick()
    updateHomepageSeo()
    setupHomepageAnimations()
})

onBeforeUnmount(() => {
    isDisposed = true
    stopHeroSlider()
    clearAnimations()
})

</script>
