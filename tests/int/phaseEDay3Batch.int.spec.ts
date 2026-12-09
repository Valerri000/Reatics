import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { redirectsFromExport } from '@/lib/redirectBatch'

describe('phase E day 3 batch', () => {
  it('records an empty produced list', () => {
    const note = readFileSync('docs/phase-e-day-3-batch.md', 'utf8')
    expect(note).toContain('only while the Drupal export is in hand')
    expect(note).toContain('The export is not in hand')
    expect(note).toContain('the produced list is empty')
    expect(
      redirectsFromExport([
        { url: 'https://myperfectworkplace.com/property/201-n-brand', toPath: '/listings/201-n-brand' },
      ]),
    ).toEqual([])
  })
})
