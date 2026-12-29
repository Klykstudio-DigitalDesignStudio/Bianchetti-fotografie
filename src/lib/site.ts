const rawSiteUrl = import.meta.env.VITE_SITE_URL?.trim()

export const siteName = import.meta.env.VITE_SITE_NAME?.trim() || 'Francesca Bianchetti'
export const siteTitleSuffix = 'Francesca Bianchetti Fotografia'
export const siteDefaultDescription =
    'Francesca Bianchetti, fotografia di ritratto e progetti fotografici. Guarda gli album e scrivimi per parlare del servizio che cerchi.'

export function getSiteUrl() {
    if (rawSiteUrl) {
        return rawSiteUrl.replace(/\/+$/, '')
    }

    if (typeof window !== 'undefined') {
        return window.location.origin.replace(/\/+$/, '')
    }

    return 'https://example.com'
}

export function toAbsoluteUrl(path = '/') {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`
    return `${getSiteUrl()}${normalizedPath}`
}

export function buildPageTitle(title?: string, suffix = siteTitleSuffix) {
    const cleanTitle = title?.trim().replace(/\s+/g, ' ')

    if (!cleanTitle) {
        return suffix
    }

    if (cleanTitle === suffix || suffix.startsWith(cleanTitle + ' ')) {
        return suffix
    }

    return `${cleanTitle} | ${suffix}`
}

