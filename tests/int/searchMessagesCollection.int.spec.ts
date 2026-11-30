import { describe, expect, it } from 'vitest'

import { SearchMessages } from '@/collections/SearchMessages'

describe('search messages collection', () => {
  it('stores one message for each address', () => {
    expect(SearchMessages.slug).toBe('search-messages')
    const names = SearchMessages.fields.map((field) => ('name' in field ? field.name : ''))
    expect(names).toEqual(['name', 'user', 'search', 'toAddress', 'body', 'status'])
  })
})
