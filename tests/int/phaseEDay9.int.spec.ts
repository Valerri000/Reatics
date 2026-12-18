import { describe, expect, it } from 'vitest'

import { phaseEDay9Check, phaseEDay9Results } from '@/lib/phaseEDay9'

describe('phase E day 9', () => {
  it('records the launch checklist and the staging review', () => {
    expect(phaseEDay9Check()).toEqual({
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

  it('keeps email on the open list when the mailbox is not connected', () => {
    const open = phaseEDay9Results({})
      .filter((result) => !result.passed)
      .map((result) => result.id)
    expect(open).toEqual(['email'])
  })
})
