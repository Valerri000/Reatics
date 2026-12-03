import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { ReferralForm } from '@/components/listing/ReferralForm'
import { referralColumns } from '@/lib/referralLayout'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('referral form', () => {
  it('shows an empty form, an error, and the stored referral', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    const stored: string[] = []
    await act(async () => {
      root.render(
        createElement(ReferralForm, {
          listing: '1000-e-walnut',
          onStore: async (input) => {
            stored.push(input.email)
          },
        }),
      )
    })
    expect(container.textContent).toContain('Coworking referral')
    expect(container.textContent).toContain('The 10% fee is tracked later.')
    expect(container.querySelector('div.' + referralColumns().split(' ')[0])?.className).toContain('md:grid-cols-2')
    const form = container.querySelector('form')
    await act(async () => {
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
    expect(container.textContent).toContain('Enter your name.')
    expect(container.textContent).toContain('Enter your email address.')
    expect(container.textContent).toContain('Enter your message.')
    expect(stored).toEqual([])
    const name = container.querySelector('input[name="name"]')
    const email = container.querySelector('input[name="email"]')
    const message = container.querySelector('textarea[name="message"]')
    await act(async () => {
      const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set
      const setText = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set
      set?.call(name, 'Avery Lane')
      name?.dispatchEvent(new Event('input', { bubbles: true }))
      set?.call(email, 'avery@example.com')
      email?.dispatchEvent(new Event('input', { bubbles: true }))
      setText?.call(message, 'A desk for two in Glendale.')
      message?.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await act(async () => {
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
    expect(stored).toEqual(['avery@example.com'])
    expect(container.textContent).toContain('Your referral has been stored.')
    expect(container.textContent).not.toContain('provider')
    await act(async () => root.unmount())
    container.remove()
  })
})
