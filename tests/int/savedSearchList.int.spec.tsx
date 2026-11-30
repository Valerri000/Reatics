import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { SavedSearchList } from '@/components/account/SavedSearchList'
import { searchCopy } from '@/lib/searchCopy'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const search = {
  id: '4',
  name: 'Glendale office',
  place: 'Glendale',
  kind: 'lease' as const,
  propertyType: 'Office',
  priceMin: '',
  priceMax: '',
  squareFootageMin: '',
  squareFootageMax: '',
  keywords: '',
}

describe('saved search list', () => {
  it('shows the empty list, a saved search, and the delete confirmation', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    let removed = ''
    await act(async () => {
      root.render(
        createElement(SavedSearchList, {
          searches: [],
          notice: '',
          onRename: () => undefined,
          onDelete: () => undefined,
          onSend: () => undefined,
        }),
      )
    })
    expect(container.textContent).toContain(searchCopy.emptySearches)
    await act(async () => {
      root.render(
        createElement(SavedSearchList, {
          searches: [search],
          notice: '',
          onRename: () => undefined,
          onDelete: (id: string) => {
            removed = id
          },
          onSend: () => undefined,
        }),
      )
    })
    expect(container.textContent).toContain('Glendale office')
    const remove = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Delete')
    await act(async () => {
      remove?.click()
    })
    expect(container.textContent).toContain(searchCopy.deleteSearch)
    const confirm = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Delete permanently')
    await act(async () => {
      confirm?.click()
    })
    expect(removed).toBe('4')
    await act(async () => root.unmount())
    container.remove()
  })
})
