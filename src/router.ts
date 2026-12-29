import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import Homepage from './Pages/Homepage.vue'
import AlbumDetailPage from './Pages/AlbumDetailPage.vue'
import AboutPage from './Pages/AboutPage.vue'
import PortfolioPage from './Pages/PortfolioPage.vue'
import ContactPage from './Pages/ContactPage.vue'
import NotFoundPage from './Pages/NotFoundPage.vue'

export const routes = [
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage },
    { path: '/chi-sono', name: 'about', component: AboutPage },
    { path: '/portfolio', name: 'portfolio', component: PortfolioPage },
    { path: '/contatti', alias: '/contattami', name: 'contact', component: ContactPage },
    {
        path: '/',
        name: 'Homepage',
        component: Homepage
    },
    {
        path: '/portfolio/:slug',
        alias: '/album/:slug',
        name: 'album-detail',
        component: AlbumDetailPage
    }
]

export function createSiteRouter() { return createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes,
    scrollBehavior(to, _from, savedPosition) {
        if (savedPosition) return savedPosition
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        if (to.hash) {
            return {
                el: to.hash,
                top: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) + 16,
                behavior,
            }
        }

        return { top: 0 }
    }
}) }

export default createSiteRouter()
