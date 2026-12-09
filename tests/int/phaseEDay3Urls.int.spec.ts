import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { oldPublicPath } from '@/lib/oldPublicUrl'

describe('phase E day 3 urls', () => {
  it('records the old site as the source of a public path', () => {
    const note = readFileSync('docs/phase-e-day-3-urls.md', 'utf8')
    expect(note).toContain('myperfectworkplace.com address becomes one path')
    expect(note).toContain('www is the same host')
    expect(note).toContain('another site is not an old public URL')
    expect(oldPublicPath('https://www.myperfectworkplace.com/offices/glendale')).toBe('/offices/glendale')
    expect(oldPublicPath('https://reatics.com/offices/glendale')).toBe('')
  })
})
