import { describe, expect, it } from 'vitest'

import { wizardColumns } from '@/lib/wizardLayout'

describe('wizard layout', () => {
  it('uses one column on a phone and two columns on a desktop', () => {
    expect(wizardColumns()).toContain('grid-cols-1')
    expect(wizardColumns()).toContain('md:grid-cols-2')
  })
})
