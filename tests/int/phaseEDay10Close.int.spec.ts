import { describe, expect, it } from 'vitest'

import { phaseEDay10Close } from '@/lib/phaseEDay10Close'

describe('phase E day 10 close', () => {
  it('closes the freeze and the packet for Vee', () => {
    expect(phaseEDay10Close()).toEqual({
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
})
