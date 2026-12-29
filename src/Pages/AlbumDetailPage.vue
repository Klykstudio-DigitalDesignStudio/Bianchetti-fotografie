<template>
  <section v-if="album" ref="pageSection" class="album-page">
    <div class="site-container">
      <RouterLink to="/portfolio" class="back-link"><span aria-hidden="true">←</span> {{ labels.backToPortfolio }}</RouterLink>
      <div class="album-intro">
        <div class="album-intro-copy" data-gsap-album-copy>
          <p class="eyebrow">{{ album.categoryTitle || labels.albumLabel }}</p>
          <h1 class="font-display album-title">{{ album.title }}</h1>
          <p class="lead">{{ album.summary }}</p>
          <dl class="album-stats">
            <div><dt>{{ labels.photoCountLabel }}</dt><dd>{{ album.photos.length }}</dd></div>
            <div v-if="album.location"><dt>{{ labels.locationLabel }}</dt><dd>{{ album.location }}</dd></div>
          </dl>
          <RouterLink to="/contatti" class="fb-button fb-button-outline">{{ labels.contactAlbumLabel }} <span aria-hidden="true">→</span></RouterLink>
        </div>
        <button type="button" class="album-cover" data-gsap-album-cover :aria-label="formatLabel(labels.openCover, { title: album.title })" @click="openCoverLightbox">
          <img :src="album.coverImageUrl" :alt="album.coverImageAlt" fetchpriority="high" />
        </button>
      </div>
      <section class="album-photo-section" aria-labelledby="gallery-title">
        <h2 id="gallery-title" class="font-display">{{ labels.galleryTitle }}</h2>
        <p>{{ labels.galleryDescription }}</p>
        <div class="album-photos">
          <button v-for="(photo, index) in album.photos" :key="photo._key" type="button" class="album-photo"
            data-gsap-album-photo :aria-label="formatLabel(labels.openPhoto, { number: index + 1, title: photo.title })" @click="openLightbox(index)">
            <img :src="photo.imageUrl" :alt="photo.alt" loading="lazy" decoding="async" />
          </button>
        </div>
      </section>
      <div class="album-return"><RouterLink to="/portfolio" class="back-link">← {{ labels.backToPortfolio }}</RouterLink></div>
    </div>
  </section>
  <section v-else class="album-not-found site-container">
    <RouterLink to="/portfolio" class="back-link">← {{ labels.backToPortfolio }}</RouterLink>
    <h1 class="font-display section-title">{{ labels.notFoundTitle }}</h1>
    <p>{{ labels.notFoundDescription }}</p>
  </section>
  <ContactCallout v-if="album" />

  <dialog ref="lightboxDialog" class="lightbox" aria-labelledby="lightbox-title" @cancel.prevent="closeLightbox" @close="closeLightbox" @click.self="closeLightbox">
    <template v-if="album && activeLightboxItem">
      <div class="lightbox-topbar">
        <button type="button" class="lightbox-control" :aria-pressed="isZoomed" @click="toggleZoom">{{ isZoomed ? labels.zoomOut : labels.zoomIn }}</button>
        <button type="button" class="lightbox-control" autofocus @click="closeLightbox">{{ labels.closeLightbox }} <span aria-hidden="true">×</span></button>
      </div>
      <button v-if="album.photos.length" type="button" class="lightbox-control lightbox-previous" :aria-label="labels.previousPhoto" @click="showPreviousPhoto">←</button>
      <div class="lightbox-layout">
        <div class="lightbox-image" :class="{ 'is-zoomed': isZoomed }">
          <img :src="activeLightboxItem.imageUrl" :alt="activeLightboxItem.alt" @click="toggleZoom" />
        </div>
        <div class="lightbox-copy">
          <div>
            <p class="eyebrow" aria-live="polite">{{ activeLightboxItem.kind === 'cover' ? labels.coverLabel : formatLabel(labels.photoCounter, { current: activePhotoNumber, total: album.photos.length }) }}</p>
            <h2 id="lightbox-title" class="font-display">{{ activeLightboxItem.title }}</h2>
            <p>{{ activeLightboxItem.alt }}</p>
          </div>
          <div class="lightbox-thumbnails" :aria-label="labels.thumbnailsLabel">
            <button type="button" class="lightbox-thumbnail" :aria-pressed="activeLightboxItem.kind === 'cover'" :aria-label="labels.showCover" @click="openCoverLightbox">
              <img :src="album.coverImageUrl" :alt="album.coverImageAlt" />
            </button>
            <button v-for="(photo, index) in album.photos" :key="photo._key" type="button" class="lightbox-thumbnail"
              :aria-pressed="activeLightboxItem.kind === 'photo' && index === activePhotoIndex" :aria-label="formatLabel(labels.showPhoto, { number: index + 1 })" @click="openLightbox(index)">
              <img :src="photo.imageUrl" :alt="photo.alt" />
            </button>
          </div>
        </div>
      </div>
      <button v-if="album.photos.length" type="button" class="lightbox-control lightbox-next" :aria-label="labels.nextPhoto" @click="showNextPhoto">→</button>
    </template>
  </dialog>
</template>

<script setup lang="ts">
import { onServerPrefetch, computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRoute } from 'vue-router'
import { getAlbumBySlug, type AlbumPhoto, type PhotoAlbum } from '../lib/content'
import { applySeo } from '../lib/seo'
import { toAbsoluteUrl } from '../lib/site'
import { useWebsiteContent } from '../lib/pages'
import { formatLabel } from '../lib/links'
import ContactCallout from '../components/ContactCallout.vue'

gsap.registerPlugin(ScrollTrigger)

const route = useRoute()
const {content: website} = useWebsiteContent()
const labels = computed(() => website.value.site.labels)
let isDisposed = false
const pageSection = ref<HTMLElement | null>(null)
const album = ref<PhotoAlbum | null>(null)
const activePhotoIndex = ref<number | null>(null)
const isCoverActive = ref(false)
const isZoomed = ref(false)
const lightboxDialog = ref<HTMLDialogElement | null>(null)
let animationCleanup: Array<() => void> = []

const activePhoto = computed(() => {
    if (!album.value || activePhotoIndex.value === null) {
        return null
    }

    return album.value.photos[activePhotoIndex.value] || null
})

const activeLightboxItem = computed<
    | { kind: 'cover'; title: string; alt: string; imageUrl: string }
    | ({ kind: 'photo' } & AlbumPhoto)
    | null
>(() => {
    if (!album.value) {
        return null
    }

    if (isCoverActive.value) {
        return {
            kind: 'cover',
            title: album.value.title,
            alt: album.value.coverImageAlt,
            imageUrl: album.value.coverImageUrl,
        }
    }

    if (!activePhoto.value) {
        return null
    }

    return {
        kind: 'photo',
        ...activePhoto.value,
    }
})

const activePhotoNumber = computed(() => {
    return activePhotoIndex.value === null ? 0 : activePhotoIndex.value + 1
})

function openLightbox(index: number) {
    if (!album.value?.photos[index]) return
    isCoverActive.value = false
    activePhotoIndex.value = index
    isZoomed.value = false
    document.body.style.overflow = 'hidden'
}

function openCoverLightbox() {
    isCoverActive.value = true
    activePhotoIndex.value = null
    isZoomed.value = false
    document.body.style.overflow = 'hidden'
}

function closeLightbox() {
    activePhotoIndex.value = null
    isCoverActive.value = false
    isZoomed.value = false
    document.body.style.overflow = ''
    lightboxDialog.value?.close()
}

watch(activeLightboxItem, async (item) => {
    await nextTick()
    if (item && !lightboxDialog.value?.open) lightboxDialog.value?.showModal()
})

function toggleZoom() {
    if (!activeLightboxItem.value) {
        return
    }

    isZoomed.value = !isZoomed.value
}

function showPreviousPhoto() {
    if (!album.value?.photos.length) {
        return
    }

    if (isCoverActive.value) {
        isCoverActive.value = false
        activePhotoIndex.value = album.value.photos.length - 1
        isZoomed.value = false
        return
    }

    if (activePhotoIndex.value === null) {
        return
    }

    if (activePhotoIndex.value === 0) {
        isCoverActive.value = true
        activePhotoIndex.value = null
        isZoomed.value = false
        return
    }

    activePhotoIndex.value = activePhotoIndex.value - 1
    isZoomed.value = false
}

function showNextPhoto() {
    if (!album.value?.photos.length) {
        return
    }

    if (isCoverActive.value) {
        isCoverActive.value = false
        activePhotoIndex.value = 0
        isZoomed.value = false
        return
    }

    if (activePhotoIndex.value === null) {
        return
    }

    activePhotoIndex.value = (activePhotoIndex.value + 1) % album.value.photos.length
    isZoomed.value = false
}

function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Tab' && lightboxDialog.value?.open) {
        const controls = lightboxDialog.value.querySelectorAll<HTMLButtonElement>('button')
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first?.focus()
        }
        return
    }
    if (event.key === 'Escape') {
        closeLightbox()
        return
    }

    if (activePhotoIndex.value === null && !isCoverActive.value) {
        return
    }

    if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showPreviousPhoto()
        return
    }

    if (event.key === 'ArrowRight') {
        event.preventDefault()
        showNextPhoto()
    }
}

function clearAnimations() {
    animationCleanup.forEach((cleanup) => cleanup())
    animationCleanup = []
    ScrollTrigger.refresh()
}

function setupAlbumAnimations() {
    clearAnimations()

    if (!pageSection.value || typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
    }

    const context = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } })

        timeline
            .from('[data-gsap-album-cover]', {
                y: 28,
                duration: 0.9,
            })
            .from(
                '[data-gsap-album-copy] > *',
                {
                    y: 24,
                    duration: 0.75,
                    stagger: 0.08,
                },
                0.14
            )

        gsap.from('[data-gsap-album-photo]', {
            y: 30,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '[data-gsap-album-photo]',
                start: 'top 82%',
                once: true,
            },
        })
    }, pageSection.value)

    animationCleanup.push(() => context.revert())
}

function updateAlbumSeo(currentAlbum: PhotoAlbum | null, slug: string) {
    if (!currentAlbum) {
        applySeo({
            title: labels.value.notFoundTitle,
            description: labels.value.notFoundDescription,
            siteTitle: website.value.site.seoTitleSuffix,
            path: `/portfolio/${slug}`,
            noindex: true,
        })
        return
    }

    applySeo({
        title: currentAlbum.seo?.title || currentAlbum.title,
        description: currentAlbum.seo?.description || currentAlbum.summary,
        siteTitle: website.value.site.seoTitleSuffix,
        path: `/portfolio/${currentAlbum.slug}`,
        image: currentAlbum.seo?.imageUrl || currentAlbum.coverImageUrl,
        type: 'article',
        jsonLd: [
            {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                    {
                        '@type': 'ListItem',
                        position: 1,
                        name: website.value.site.navigation.home,
                        item: toAbsoluteUrl('/'),
                    },
                    {
                        '@type': 'ListItem',
                        position: 2,
                        name: currentAlbum.title,
                        item: toAbsoluteUrl(`/portfolio/${currentAlbum.slug}`),
                    },
                ],
            },
            {
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                name: currentAlbum.title,
                description: currentAlbum.summary,
                url: toAbsoluteUrl(`/portfolio/${currentAlbum.slug}`),
                about: currentAlbum.location,
                creator: {
                    '@type': 'Person',
                    name: website.value.site.brandName,
                },
                primaryImageOfPage: currentAlbum.coverImageUrl,
            },
        ],
    })
}

if (!import.meta.env.SSR) watch(
    () => route.params.slug,
    async (slugParam) => {
        const slug = typeof slugParam === 'string' ? slugParam : ''
        const loadedAlbum = await getAlbumBySlug(slug)
        if (isDisposed || route.params.slug !== slugParam) return
        album.value = loadedAlbum
        closeLightbox()
        await nextTick()
        updateAlbumSeo(album.value, slug)
        setupAlbumAnimations()
    },
    { immediate: true }
)

onServerPrefetch(async () => {
    const slug = String(route.params.slug || '')
    album.value = website.value.home.albums.find(item => item.slug === slug) || await getAlbumBySlug(slug)
    updateAlbumSeo(album.value, slug)
})

onMounted(() => {
    window.addEventListener('keydown', handleKeydown)
})

watch(() => website.value.site, () => updateAlbumSeo(album.value, String(route.params.slug || '')))

onBeforeUnmount(() => {
    isDisposed = true
    closeLightbox()
    window.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
    clearAnimations()
})
</script>
