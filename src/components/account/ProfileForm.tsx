import React from 'react'

import { brandButton } from '@/lib/buttonStyles'
import { dashboardCopy } from '@/lib/dashboardCopy'
import { dashboardFrame } from '@/lib/dashboardLayout'
import type { BrokerProfileView } from '@/lib/brokerProfile'

const fieldClass = 'mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-base text-ink'

export function ProfileForm({
  profile,
  message,
  pending = false,
  onSubmit,
}: {
  profile: BrokerProfileView
  message: string
  pending?: boolean
  onSubmit: (formData: FormData) => void
}) {
  const empty = !profile.name && !profile.title && !profile.bio && !profile.photoUrl && !profile.company
  return (
    <section className={dashboardFrame}>
      <div className="mx-auto max-w-3xl">
        {empty ? <p className="m-0 mb-6 text-base font-medium text-slate">{dashboardCopy.emptyProfile}</p> : null}
        {profile.photoUrl ? (
          <img src={profile.photoUrl} alt="" className="broker-photo" />
        ) : (
          <p className="m-0 text-sm font-medium text-slate">{dashboardCopy.emptyPhoto}</p>
        )}
        <form
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit(new FormData(event.currentTarget))
          }}
        >
          <label className="text-sm font-bold text-ink">
            First name
            <input className={fieldClass} name="firstName" defaultValue={profile.firstName} />
          </label>
          <label className="text-sm font-bold text-ink">
            Last name
            <input className={fieldClass} name="lastName" defaultValue={profile.lastName} />
          </label>
          <label className="text-sm font-bold text-ink">
            Title
            <input className={fieldClass} name="title" defaultValue={profile.title} />
          </label>
          <label className="text-sm font-bold text-ink">
            Company
            <input className={fieldClass} name="company" defaultValue={profile.company} />
          </label>
          <label className="text-sm font-bold text-ink md:col-span-2">
            Short bio
            <textarea className={fieldClass} name="bio" defaultValue={profile.bio} rows={4} />
          </label>
          <label className="text-sm font-bold text-ink">
            Office phone
            <input className={fieldClass} name="officePhone" defaultValue={profile.officePhone} />
          </label>
          <label className="text-sm font-bold text-ink">
            Mobile phone
            <input className={fieldClass} name="mobilePhone" defaultValue={profile.mobilePhone} />
          </label>
          <p className="m-0 text-sm font-bold text-ink md:col-span-2">
            Email
            <span className="mt-2 block text-base font-medium text-slate">{profile.email}</span>
          </p>
          <label className="text-sm font-bold text-ink">
            DRE number
            <input className={fieldClass} name="dreNumber" defaultValue={profile.dreNumber} />
          </label>
          <label className="text-sm font-bold text-ink">
            Markets
            <input className={fieldClass} name="markets" defaultValue={profile.markets} />
          </label>
          <label className="text-sm font-bold text-ink md:col-span-2">
            Property types
            <input className={fieldClass} name="propertyTypes" defaultValue={profile.propertyTypes} />
          </label>
          <label className="text-sm font-bold text-ink md:col-span-2">
            Photo
            <input className="mt-2 block text-sm text-ink" name="photo" type="file" accept="image/*" />
          </label>
          <button
            type="submit"
            disabled={pending}
            aria-busy={pending}
            className={`rounded-2xl px-6 py-4 text-sm font-black md:col-span-2 ${brandButton}`}
          >
            <span className="text-white">{pending ? 'Saving...' : 'Save profile'}</span>
          </button>
        </form>
        {message ? <p className="m-0 mt-4 text-sm font-medium text-slate">{message}</p> : null}
      </div>
    </section>
  )
}
