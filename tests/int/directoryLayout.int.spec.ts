import { describe, expect, it } from 'vitest'

import { brokerPageGrid, directoryGrid } from '@/lib/directoryLayout'

describe('directory layout', () => {
  it('uses one column on a phone and two on a desktop', () => {
    expect(directoryGrid).toContain('grid-cols-1')
    expect(directoryGrid).toContain('md:grid-cols-2')
    expect(brokerPageGrid).toContain('grid-cols-1')
    expect(brokerPageGrid).toContain('lg:grid-cols-[1.2fr_0.8fr]')
  })
})
