import { describe, expect, it } from 'vitest'

import { phaseEDay7Check } from '@/lib/phaseEDay7'

describe('phase E day 7', () => {
  it('records the checks and leaves the failed ones open', () => {
    expect(phaseEDay7Check()).toEqual({
      editorPublish: true,
      editorRedirect: true,
      seekerSearch: true,
      seekerFilter: true,
      seekerSave: true,
      seekerAlert: true,
      brokerCard: true,
      brokerList: true,
      brokerHide: false,
      brokerUrl: true,
      redirectCount: true,
      redirectList: false,
      frames: true,
      corrections: true,
      open: 'broker-hide,redirect-list',
    })
  })
})
