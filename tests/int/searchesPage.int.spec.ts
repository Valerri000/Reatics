import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('searches page', () => {
  it('lists saved searches and alerts', () => {
    const page = readFileSync('src/app/(frontend)/account/[section]/page.tsx', 'utf8')
    expect(page).toContain('SearchesAccount')
    expect(page).toContain('AlertsAccount')
    expect(page).toContain("section === 'searches'")
    expect(page).toContain("section === 'alerts'")
    expect(page).toContain('loadSearchBoard')
  })
})
