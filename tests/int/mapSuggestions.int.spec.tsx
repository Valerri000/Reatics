import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { MapSearch } from '@/components/market/MapSearch'

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}))

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const los = {
  href: '/listings/los-robles',
  imageUrl: '/los.jpg',
  imageAlt: 'Los Robles',
  kind: 'lease' as const,
  price: 4500,
  street: '260 S Los Robles Ave',
  city: 'Los Angeles',
  cityLine: 'Los Angeles, CA',
  propertyType: 'Office',
}

const flower = {
  href: '/listings/flower',
  imageUrl: '/flower.jpg',
  imageAlt: 'Flower',
  kind: 'lease' as const,
  price: 3200,
  street: '700 S Flower St',
  city: 'Glendale',
  cityLine: 'Glendale, CA',
  propertyType: 'Office',
}

describe('map suggestion keys', () => {
  it('fills the field and searches like the search button', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(MapSearch, { listings: [los, flower], points: [], token: '', place: '' }))
    })
    const input = container.querySelector('input[name="place"]') as HTMLInputElement
    await act(async () => {
      setValue(input, 'lo')
    })
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    expect(input.value).toBe('Los Angeles')
    expect(container.textContent).toContain('700 S Flower St')
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    expect(input.value).toBe('260 S Los Robles Ave')
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })
    expect(input.value).toBe('260 S Los Robles Ave')
    expect(container.querySelector('a[href="/listings/los-robles"]')).not.toBeNull()
    expect(container.querySelector('a[href="/listings/flower"]')).toBeNull()
    await act(async () => root.unmount())
    container.remove()
  })
})

function setValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
  setter?.call(input, value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
  input.dispatchEvent(new Event('change', { bubbles: true }))
}
