import { describe, expect, it } from 'vitest'

import { phaseEDay10Check, phaseEDay10Results } from '@/lib/phaseEDay10'

describe('phase E day 10', () => {
  it('records the freeze, the packet for Vee, and the open list', () => {
    expect(phaseEDay10Check()).toEqual({
      freeze: true,
      milestone: true,
      clicks: true,
      redirects: true,
      launch: true,
      openList: true,
      review: true,
      phase2: true,
      open: '',
      waiting:
        'drupal-export,search-console,dns,terms,privacy,mapbox,stripe,dre,coworking,sample-listings,github,object-storage,content-manager',
    })
  })

  it('keeps contact email on the open list when the mailbox is not connected', () => {
    const open = phaseEDay10Results({})
      .filter((result) => !result.passed)
      .map((result) => result.id)
    expect(open).toEqual(['open'])
  })
})
