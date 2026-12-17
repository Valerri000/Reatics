import { describe, expect, it } from 'vitest'

import { day9SitemapPath, day9SitemapRow, day9SitemapXml } from '@/lib/day9Sitemap'

describe('day 9 sitemap', () => {
  it('lists published indexable pages and leaves drafts, home, and the map out', () => {
    expect(day9SitemapPath).toBe('/sitemap.xml')
    expect(
      day9SitemapRow({
        collection: 'cities',
        slug: 'glendale',
        status: 'published',
        robots: 'index',
        sitemap: true,
      }),
    ).toBe('/glendale')
    expect(
      day9SitemapRow({
        collection: 'cities',
        slug: 'glendale',
        status: 'draft',
        robots: 'index',
        sitemap: true,
      }),
    ).toBeNull()
    expect(
      day9SitemapRow({
        collection: 'pages',
        slug: 'home',
        status: 'published',
        robots: 'index',
        sitemap: true,
      }),
    ).toBeNull()
    const xml = day9SitemapXml(['/map', '/glendale'])
    expect(xml).toContain('/glendale')
    expect(xml).not.toContain('<loc>/map</loc>')
  })
})
