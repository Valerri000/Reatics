import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { importLogCount } from '@/lib/phaseEImportLog'
import { migratedListingDraft, migratedListingSearchable } from '@/lib/migratedListing'
import { loadMigratedRows, searchRowsFromImport } from '@/lib/migrationLoad'

describe('phase E day 1 drafts', () => {
  it('keeps migrated listings off search', () => {
    const note = readFileSync('docs/phase-e-day-1-drafts.md', 'utf8')
    const listing = migratedListingDraft({ title: 'Imported office', slug: 'imported-office' })
    expect(note).toContain('stays a draft until the batch is approved')
    expect(note).toContain('The import log has no rows.')
    expect(note).toContain('not loaded into search')
    expect(migratedListingSearchable(listing)).toBe(false)
    expect(loadMigratedRows({ exportPresent: false, reviewAccepted: true, rows: 1 }).loaded).toBe(0)
    expect(loadMigratedRows({ exportPresent: true, reviewAccepted: true, rows: 1 }).reason).toBe('draft')
    expect(searchRowsFromImport()).toEqual([])
    expect(importLogCount()).toBe(0)
  })
})
