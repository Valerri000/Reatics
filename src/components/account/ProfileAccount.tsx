'use client'

import { useRouter } from 'next/navigation'
import React, { useState, startTransition } from 'react'

import { ProfileForm } from '@/components/account/ProfileForm'
import { useAuth } from '@/components/auth/AuthProvider'
import { dashboardCopy } from '@/lib/dashboardCopy'
import { dashboardFrame } from '@/lib/dashboardLayout'
import type { BrokerProfileView } from '@/lib/brokerProfile'
import { photoSizeMessage } from '@/lib/photoSize'
import { saveBrokerProfile } from '@/lib/profileActions'

function profileKey(profile: BrokerProfileView | null) {
  if (!profile) return ''
  return [
    profile.photoUrl,
    profile.firstName,
    profile.lastName,
    profile.title,
    profile.bio,
    profile.company,
    profile.officePhone,
    profile.mobilePhone,
    profile.dreNumber,
    profile.markets,
    profile.propertyTypes,
    profile.email,
  ].join('|')
}

export function ProfileAccount({ profile }: { profile: BrokerProfileView | null }) {
  const router = useRouter()
  const auth = useAuth()
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  const incoming = profileKey(profile)
  const [seen, setSeen] = useState(incoming)
  const [shown, setShown] = useState(profile)
  if (incoming !== seen) {
    setSeen(incoming)
    setShown(profile)
  }
  const view = shown ?? profile
  if (!view) {
    return (
      <section className={dashboardFrame}>
        <p className="m-0 text-base font-medium text-slate">{dashboardCopy.signIn}</p>
      </section>
    )
  }
  return (
    <ProfileForm
      key={profileKey(view)}
      profile={view}
      message={message}
      pending={pending}
      onSubmit={(formData) => {
        if (pending) return
        const photo = formData.get('photo')
        if (photo instanceof File && photo.size > 0) {
          const tooBig = photoSizeMessage(photo.size)
          if (tooBig) {
            setMessage(tooBig)
            return
          }
        }
        setPending(true)
        setMessage('')
        void saveBrokerProfile(formData)
          .then((result) => {
            setMessage(result.message)
            if (!result.ok) return
            setShown(result.profile)
            if (auth.user) {
              auth.replaceUser({
                ...auth.user,
                firstName: result.profile.firstName,
                lastName: result.profile.lastName,
              })
            }
            startTransition(() => router.refresh())
          })
          .finally(() => setPending(false))
      }}
    />
  )
}
