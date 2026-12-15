import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('search suggestion keys', () => {
  it('keeps arrow keys on the suggestion list', () => {
    const files = [
      'src/components/home/HeroSearch.tsx',
      'src/components/market/MapSearch.tsx',
      'src/components/market/MarketQueryForm.tsx',
    ]
    for (const file of files) {
      const source = readFileSync(file, 'utf8')
      expect(source).toContain('placeKeyAction')
      expect(source).toContain('autoComplete="off"')
    }
  })
})
