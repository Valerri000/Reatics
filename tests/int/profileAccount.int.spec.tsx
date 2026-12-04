import { createRoot, type Root } from 'react-dom/client'
import { act, createElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { ProfileAccount } from '@/components/account/ProfileAccount'
import { AuthProvider, useAuth } from '@/components/auth/AuthProvider'
import type { BrokerProfileView } from '@/lib/brokerProfile'
import { saveBrokerProfile } from '@/lib/profileActions'

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}))

vi.mock('@/lib/profileActions', () => ({
  saveBrokerProfile: vi.fn(),
}))

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const empty: BrokerProfileView = {
  firstName: '',
  lastName: '',
  name: '',
  title: '',
  bio: '',
  officePhone: '',
  mobilePhone: '',
  email: 'nia@example.com',
  company: '',
  dreNumber: '',
  markets: '',
  propertyTypes: '',
  photoUrl: '',
}

const saved: BrokerProfileView = {
  ...empty,
  firstName: 'Nia',
  lastName: 'Cole',
  name: 'Nia Cole',
  title: 'Broker',
  photoUrl: '/nia.jpg',
}

function HeaderName() {
  const auth = useAuth()
  return <p>{auth.user?.firstName || 'Account'}</p>
}

describe('profile account', () => {
  it('shows the saved photo and name without another page load', async () => {
    vi.mocked(saveBrokerProfile).mockResolvedValue({
      ok: true,
      message: 'Profile saved.',
      profile: saved,
    })
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(
        createElement(AuthProvider, {
          user: { id: 4, email: 'nia@example.com', firstName: 'Ada', lastName: 'Cole' },
          children: createElement('div', null, createElement(HeaderName), createElement(ProfileAccount, { profile: empty })),
        }),
      )
    })
    expect(container.textContent).toContain('No photo yet.')
    expect(container.textContent).toContain('Ada')
    const form = container.querySelector('form')
    await act(async () => {
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
    expect(container.querySelector('img.broker-photo')?.getAttribute('src')).toBe('/nia.jpg')
    expect(container.textContent).not.toContain('No photo yet.')
    expect((container.querySelector('input[name="title"]') as HTMLInputElement).value).toBe('Broker')
    expect(container.textContent).toContain('Nia')
    expect(container.textContent).toContain('Profile saved.')
    expect(container.textContent).not.toContain('Ada')
    await act(async () => root.unmount())
    container.remove()
  })

  it('marks the button while the save is still running', async () => {
    let finish: (result: { ok: true; message: string; profile: BrokerProfileView }) => void = () => undefined
    vi.mocked(saveBrokerProfile).mockImplementation(
      () =>
        new Promise((resolve) => {
          finish = resolve
        }),
    )
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(
        createElement(AuthProvider, {
          user: { id: 4, email: 'nia@example.com', firstName: 'Ada', lastName: 'Cole' },
          children: createElement(ProfileAccount, { profile: empty }),
        }),
      )
    })
    const form = container.querySelector('form')
    await act(async () => {
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
    const save = container.querySelector('button[type="submit"]')
    expect(save?.textContent).toBe('Saving...')
    expect(save?.hasAttribute('disabled')).toBe(true)
    await act(async () => {
      finish({ ok: true, message: 'Profile saved.', profile: saved })
    })
    expect(container.querySelector('button[type="submit"]')?.textContent).toBe('Save profile')
    expect(container.textContent).toContain('Profile saved.')
    await act(async () => root.unmount())
    container.remove()
  })
})
