import { describe, expect, it } from 'vitest'

import { phaseEDay5Check } from '@/lib/phaseEDay5'

describe('phase E day 5', () => {
  it('checks the editor guide against the local revision', () => {
    expect(phaseEDay5Check()).toEqual({
      owner: true,
      manager: true,
      moderator: false,
      hire: 'A new hire can publish a city page and change a title without a developer.',
      publishSteps: 9,
      blocked: true,
      titleKeepsSlug: true,
      seo: 'Page title, Meta description, Index, Canonical URL, H1, Image alt, Social title, Social description, Include in sitemap',
      fromPath: '/glendale',
      toPath: '/glendale-ca',
      status: 301,
      legal: true,
      shots: 'staging',
      draft: true,
      redirect: true,
      statistics: true,
      matches: true,
      monday: 'city,seo,redirect,statistics',
      phone: true,
      desktop: true,
    })
  })
})
