import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { searchLayout } from '@/lib/searchLayout'

describe('search layout', () => {
  it('uses one column on a phone, two on a tablet, and three on a desktop', () => {
    expect(searchLayout.phone).toContain('grid-cols-1')
    expect(searchLayout.tablet).toContain('md:grid-cols-2')
    expect(searchLayout.desktop).toContain('xl:grid-cols-3')
    const searches = readFileSync('src/components/account/SavedSearchList.tsx', 'utf8')
    const alerts = readFileSync('src/components/account/AlertList.tsx', 'utf8')
    expect(searches).toContain('searchLayout.tablet')
    expect(alerts).toContain('searchLayout.desktop')
  })
})
