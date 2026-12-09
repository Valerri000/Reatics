import { describe, expect, it } from 'vitest'

import { domainHold } from '@/lib/domainHold'

describe('domain hold', () => {
  it('leaves myperfectworkplace.com on the Drupal site', () => {
    expect(domainHold()).toEqual({
      host: 'myperfectworkplace.com',
      switched: false,
      drupalUp: true,
      dnsChanged: false,
    })
  })
})
