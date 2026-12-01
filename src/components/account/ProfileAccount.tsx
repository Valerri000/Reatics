'use client'

import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

import { ProfileForm } from '@/components/account/ProfileForm'
import { dashboardCopy } from '@/lib/dashboardCopy'
import { dashboardFrame } from '@/lib/dashboardLayout'
import type { BrokerProfileView } from '@/lib/brokerProfile'
import { saveBrokerProfile } from '@/lib/profileActions'

export function ProfileAccount({ profile }: { profile: BrokerProfileView | null }) {
  const router = useRouter()
  const [message, setMessage] = useState('')
  if (!profile) {
    return (
      <section className={dashboardFrame}>
        <p className="m-0 text-base font-medium text-slate">{dashboardCopy.signIn}</p>
      </section>
    )
  }
  return (
    <ProfileForm
      profile={profile}
      message={message}
      onSubmit={(formData) => {
        void saveBrokerProfile(formData).then((result) => {
          setMessage(result.message)
          if (result.ok) router.refresh()
        })
      }}
    />
  )
}
