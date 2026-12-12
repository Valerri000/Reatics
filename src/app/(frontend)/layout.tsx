import { Inter } from 'next/font/google'
import { cookies, headers as getHeaders } from 'next/headers'
import { getPayload } from 'payload'
import React, { Suspense } from 'react'

import { SiteShell } from '@/components/SiteShell'
import { TurnstileGate } from '@/components/TurnstileGate'
import config from '@/payload.config'
import type { AccountUser } from '@/lib/account'
import { loadSavedListingSlugs } from '@/lib/loadFavorites'
import { turnstileSiteKey } from '@/lib/turnstile'
import { turnstileCookie, turnstilePassValid } from '@/lib/turnstilePass'

import './styles.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
})

export const metadata = {
  description: 'Commercial real estate listings, brokers, and coworking.',
  title: 'Reatics',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const headers = await getHeaders()
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers })
  const account: AccountUser | null = user
    ? {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        adminRole: user.adminRole,
        verified: user.verified,
        dreValidated: user.dreValidated,
        subscriptionStatus: user.subscriptionStatus,
      }
    : null
  const savedSlugs = user ? await loadSavedListingSlugs(user.id) : []
  const jar = await cookies()
  const passed = turnstilePassValid(jar.get(turnstileCookie)?.value, process.env.PAYLOAD_SECRET?.trim() || '')

  return (
    <html className={inter.variable} lang="en">
      <body className={`${inter.className} font-sans`}>
        <TurnstileGate passed={passed} siteKey={turnstileSiteKey({ TURNSTILE_SITE_KEY: process.env.TURNSTILE_SITE_KEY })}>
          <Suspense>
            <SiteShell user={account} savedSlugs={savedSlugs}>
              {children}
            </SiteShell>
          </Suspense>
        </TurnstileGate>
      </body>
    </html>
  )
}
