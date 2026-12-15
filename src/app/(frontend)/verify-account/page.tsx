import React from 'react'

import { longPageClass, longPageHeading } from '@/lib/longPage'
import { acceptVerification } from '@/lib/acceptVerification'
import { verificationDoneLine, verificationInvalidLine } from '@/lib/verificationMail'

export const dynamic = 'force-dynamic'

export default async function VerifyAccountPage({
  searchParams,
}: {
  searchParams: Promise<{ approval?: string }>
}) {
  const { approval } = await searchParams
  const result = await acceptVerification(approval || '')
  return (
    <section className={longPageClass}>
      <h1 className={longPageHeading}>{result === 'verified' ? verificationDoneLine : verificationInvalidLine}</h1>
    </section>
  )
}
