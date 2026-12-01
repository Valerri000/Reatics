import React from 'react'

import { dashboardCopy } from '@/lib/dashboardCopy'
import { dashboardFrame } from '@/lib/dashboardLayout'

export function InquiriesAccount({ signedIn }: { signedIn: boolean }) {
  return (
    <section className={dashboardFrame}>
      <div className="mx-auto max-w-3xl">
        {!signedIn ? <p className="m-0 text-base font-medium text-slate">{dashboardCopy.signIn}</p> : null}
        {signedIn ? (
          <div className="rounded-[2.5rem] border border-line bg-white px-8 py-16 text-center">
            <h2 className="m-0 text-2xl font-black tracking-tight text-ink">{dashboardCopy.emptyInquiries}</h2>
          </div>
        ) : null}
      </div>
    </section>
  )
}
