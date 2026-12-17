import { legalPageSeeds, publishedLegalPage } from '@/lib/legalPages'

export function day9Legal() {
  return legalPageSeeds.map((page) => ({
    slug: page.slug,
    status: page.status,
    robots: page.robots,
    sitemap: page.sitemap,
    published: publishedLegalPage(page.slug, page),
    copyInHand: false,
  }))
}

export function day9LegalReady() {
  return day9Legal().every(
    (page) =>
      page.copyInHand === false &&
      page.published === false &&
      page.robots === 'noindex' &&
      page.sitemap === false,
  )
}
