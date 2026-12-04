import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { ProfileForm } from '@/components/account/ProfileForm'
import { dashboardCopy } from '@/lib/dashboardCopy'
import type { BrokerProfileView } from '@/lib/brokerProfile'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const empty: BrokerProfileView = {
  firstName: '',
  lastName: '',
  name: '',
  title: '',
  bio: '',
  officePhone: '',
  mobilePhone: '',
  email: 'ada@example.com',
  company: '',
  dreNumber: '',
  markets: '',
  propertyTypes: '',
  photoUrl: '',
}

describe('profile form', () => {
  it('shows the broker profile fields and the empty state', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(ProfileForm, { profile: empty, message: '', onSubmit: () => undefined }))
    })
    expect(container.textContent).toContain(dashboardCopy.emptyProfile)
    expect(container.textContent).toContain(dashboardCopy.emptyPhoto)
    expect(container.textContent).toContain('Short bio')
    expect(container.textContent).toContain('Office phone')
    expect(container.textContent).toContain('Mobile phone')
    expect(container.textContent).toContain('ada@example.com')
    expect(container.textContent).toContain('DRE number')
    expect(container.textContent).toContain('Markets')
    expect(container.textContent).toContain('Property types')
    expect(container.textContent?.toLowerCase().includes('add listing')).toBe(false)
    expect(container.querySelector('input[name="photo"]')).toBeTruthy()
    const save = container.querySelector('button[type="submit"]')
    expect(save?.textContent).toBe('Save profile')
    expect(save?.className).toContain('hover:bg-brand-deep')
    expect(save?.hasAttribute('disabled')).toBe(false)
    await act(async () => root.unmount())
    container.remove()
  })

  it('shows that the save is underway', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(createElement(ProfileForm, { profile: empty, message: '', pending: true, onSubmit: () => undefined }))
    })
    const save = container.querySelector('button[type="submit"]')
    expect(save?.textContent).toBe('Saving...')
    expect(save?.hasAttribute('disabled')).toBe(true)
    expect(save?.getAttribute('aria-busy')).toBe('true')
    await act(async () => root.unmount())
    container.remove()
  })
})
