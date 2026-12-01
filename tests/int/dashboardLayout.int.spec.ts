import { describe, expect, it } from 'vitest'

import { dashboardGrid } from '@/lib/dashboardLayout'

describe('dashboard layout', () => {
  it('uses one column on a phone and more columns on a desktop', () => {
    expect(dashboardGrid('space-seeker')).toContain('grid-cols-1')
    expect(dashboardGrid('space-seeker')).toContain('md:grid-cols-2')
    expect(dashboardGrid('broker')).toContain('grid-cols-1')
    expect(dashboardGrid('broker')).toContain('md:grid-cols-3')
    expect(dashboardGrid('owner')).toContain('md:grid-cols-3')
  })
})
