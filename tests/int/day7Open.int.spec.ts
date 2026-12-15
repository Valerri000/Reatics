import { describe, expect, it } from 'vitest'

import { openChecks } from '@/lib/day7Open'

describe('day 7 open checks', () => {
  it('keeps a failed check until it is fixed', () => {
    expect(
      openChecks([
        { id: 'editor-publish', passed: true },
        { id: 'broker-hide', passed: false },
        { id: 'redirect-list', passed: false },
      ]),
    ).toEqual(['broker-hide', 'redirect-list'])
  })
})
