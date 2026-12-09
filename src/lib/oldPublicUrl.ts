export const oldSiteHost = 'myperfectworkplace.com'

export function oldPublicPath(value: string) {
  const raw = value.trim()
  if (!raw) return ''
  try {
    const url = new URL(raw, `https://${oldSiteHost}`)
    const host = url.hostname.toLowerCase().replace(/^www\./, '')
    if (host !== oldSiteHost) return ''
    if (url.pathname === '/') return '/'
    return url.pathname.replace(/\/+$/, '')
  } catch {
    return ''
  }
}
