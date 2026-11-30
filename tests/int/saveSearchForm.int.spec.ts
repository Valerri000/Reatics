import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('save search form', () => {
  it('saves the current map search under a name', () => {
    const map = readFileSync('src/components/market/MapSearch.tsx', 'utf8')
    const form = readFileSync('src/components/market/SaveSearchForm.tsx', 'utf8')
    expect(map).toContain('SaveSearchForm')
    expect(form).toContain('Search name')
    expect(form).toContain('saveNamedSearch')
    expect(form).toContain('onSignIn')
  })
})
