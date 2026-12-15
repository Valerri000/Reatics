import { describe, expect, it } from 'vitest'

import { drupalExportOnHand } from '@/lib/drupalInventory'
import { redirectPass } from '@/lib/redirectPass'

describe('redirect pass', () => {
  it('counts zero rows while the old URL list is absent', () => {
    expect(drupalExportOnHand.present).toBe(false)
    expect(redirectPass()).toEqual({
      listInHand: false,
      checklist: 0,
      oldUrls: 0,
      redirects: 0,
      missing: 0,
      extra: 0,
    })
  })
})
