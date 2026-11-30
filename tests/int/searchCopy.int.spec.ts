import { describe, expect, it } from 'vitest'

import { searchCopy } from '@/lib/searchCopy'

describe('search copy', () => {
  it('names the empty lists and the delete confirmation', () => {
    expect(searchCopy.emptySearches).toBe('No saved searches yet.')
    expect(searchCopy.emptyAlerts).toBe('No alerts yet.')
    expect(searchCopy.deleteSearch).toBe('Delete this saved search?')
    expect(searchCopy.deleteAlert).toBe('Delete this alert?')
    expect(searchCopy.confirm).toBe('Delete permanently')
    expect(searchCopy.limit).toBe('A search can be sent to five people.')
    expect(searchCopy.waiting).toBe('Mail goes out when the mailbox is connected.')
  })
})
