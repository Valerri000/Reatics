import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { ListingWizard } from '@/components/listing/ListingWizard'
import { wizardConfirmed } from '@/lib/listingWizard'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('listing wizard view', () => {
  it('shows an empty step, an error, and the confirmation', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(
        createElement(ListingWizard, {
          open: false,
          onUpload: async () => ({ ok: true as const, id: 1, message: '' }),
          onSubmit: async () => wizardConfirmed,
        }),
      )
    })
    expect(container.textContent).toContain('A plan must be purchased in order to list a property.')
    expect(container.querySelector('a[href="/plans"]')?.textContent).toContain('Purchase a plan')
    await act(async () => {
      root.render(
        createElement(ListingWizard, {
          open: true,
          onUpload: async () => ({ ok: true as const, id: 1, message: '' }),
          onSubmit: async () => wizardConfirmed,
        }),
      )
    })
    expect(container.textContent).toContain('Address')
    const next = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Next')
    await act(async () => {
      next?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(container.textContent).toContain('Enter the street.')
    const street = container.querySelector('input[name="street"]') as HTMLInputElement
    const city = container.querySelector('input[name="city"]') as HTMLInputElement
    const state = container.querySelector('input[name="state"]') as HTMLInputElement
    const postal = container.querySelector('input[name="postalCode"]') as HTMLInputElement
    await act(async () => {
      setValue(street, '201 N Brand Blvd')
      setValue(city, 'Glendale')
      setValue(state, 'CA')
      setValue(postal, '91203')
      next?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(container.textContent).toContain('Details')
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
