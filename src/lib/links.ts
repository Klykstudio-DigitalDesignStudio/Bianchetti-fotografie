export function safeHref(value: unknown, fallback = '/') {
  function valid(input: unknown): input is string {
    if (typeof input !== 'string' || !input || /[\u0000-\u0020\u007f\\]/.test(input)) return false
    if (/^(\/(?!\/)|#)/.test(input)) return true
    if (/^mailto:/i.test(input)) return /^mailto:[^\s@?]+@[^\s@?]+\.[^\s@?]+(?:\?[^\r\n]*)?$/i.test(input) && !/%0[ad]/i.test(input)
    if (/^tel:/i.test(input)) return /^tel:\+?[\d()-]+$/i.test(input)
    try {
      const url = new URL(input)
      return /^https?:$/.test(url.protocol) && /^https?:\/\//i.test(input) && Boolean(url.hostname) && !url.username && !url.password
    } catch { return false }
  }
  const href = typeof value === 'string' ? value.trim() : ''
  return valid(href) ? href : valid(fallback) ? fallback : ''
}

export function contactHref(value: unknown, kind: 'email' | 'whatsapp') {
  const raw = typeof value === 'string' ? value.trim() : ''
  const destination = kind === 'email' && !raw.toLowerCase().startsWith('mailto:') ? 'mailto:' + raw
    : kind === 'whatsapp' && /^[+\d\s()-]+$/.test(raw) ? 'https://wa.me/' + raw.replace(/\D/g, '') : raw
  const href = safeHref(destination, '')
  if (kind === 'email') return /^mailto:/i.test(href) && !/@(?:[^?]+\.)?example\.(?:com|org|net)(?:\?|$)/i.test(href) ? href : ''
  if (!href) return ''
  try {
    const url = new URL(href)
    return url.protocol === 'https:' && url.hostname === 'wa.me' && /^\/[1-9]\d{6,14}$/.test(url.pathname) && url.pathname !== '/393331234567' ? href : ''
  } catch { return '' }
}

export function formatLabel(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce((label, [key, value]) => label.replaceAll('{' + key + '}', String(value)), template)
}
