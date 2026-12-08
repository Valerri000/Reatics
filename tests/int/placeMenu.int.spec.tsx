import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { PlaceMenu } from '@/components/home/PlaceMenu'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const catalog = {
  cities: ['Glendale', 'Goleta', 'Pasadena'],
  addresses: ['303 N Glenoaks Blvd', '707 S Grady Way', '201 N Brand Blvd'],
}

describe('place menu', () => {
  it('shows city and address groups for the typed text', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    const picked: string[] = []
    await act(async () => {
      root.render(createElement(PlaceMenu, { query: 'glen', catalog, onPick: (value) => picked.push(value) }))
    })
    expect(container.textContent).toContain('City')
    expect(container.textContent).toContain('Glendale')
    expect(container.textContent).not.toContain('Goleta')
    expect(container.textContent).toContain('Address')
    expect(container.textContent).toContain('303 N Glenoaks Blvd')
    expect(container.textContent).not.toContain('707 S Grady Way')
    expect(container.textContent).not.toContain('201 N Brand Blvd')
    expect([...container.querySelectorAll('mark')].map((mark) => mark.textContent)).toEqual(['Glen', 'Glen'])
    const option = container.querySelector('button')
    await act(async () => {
      option?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    })
    expect(picked[0]).toBe('Glendale')
    await act(async () => root.unmount())
    container.remove()
  })
})
