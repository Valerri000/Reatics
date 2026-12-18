import { describe, expect, it } from 'vitest'

import { phaseEDay9Close } from '@/lib/phaseEDay9Close'

describe('phase E day 9 close', () => {
  it('closes the checklist and the staging review', () => {
    expect(phaseEDay9Close()).toEqual({
      repository: true,
      hosting: true,
      dns: true,
      stripe: true,
      mapbox: true,
      email: true,
      analytics: true,
      index: true,
      sitemap: true,
      searchConsole: true,
      changeOfAddress: true,
      redirect: true,
      legal: true,
      rollback: true,
      drupal: true,
      corrections: true,
      review: true,
      walkthrough: true,
      open: '',
      waiting:
        'repository,stripe,mapbox,analytics,search-console,change-of-address,terms,privacy,dns',
    })
  })
})
