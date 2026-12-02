import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { ListingRemoval } from '@/components/listing/ListingRemoval'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('listing removal view', () => {
  it('shows leased, lost, and withdrawn', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    const reasons: string[] = []
    await act(async () => {
      root.render(
        createElement(ListingRemoval, {
          slug: '201-n-brand',
          onRemove: async (input) => {
            reasons.push(input.reason)
            return 'This listing is no longer available.'
          },
        }),
      )
    })
    expect(container.textContent).toContain('Leased')
    expect(container.textContent).toContain('Lost')
    expect(container.textContent).toContain('Withdrawn')
    const lost = container.querySelector('input[value="lost"]') as HTMLInputElement
    await act(async () => {
      lost.click()
    })
    const form = container.querySelector('form')
    await act(async () => {
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
    expect(reasons).toEqual(['lost'])
    expect(container.textContent).toContain('This listing is no longer available.')
    await act(async () => root.unmount())
    container.remove()
  })
})
