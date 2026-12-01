import Link from 'next/link'
import React from 'react'

import { dashboardCopy } from '@/lib/dashboardCopy'
import type { DashboardLink } from '@/lib/dashboardLinks'
import { dashboardFrame, dashboardGrid } from '@/lib/dashboardLayout'

export function SeekerDashboard({ links, signedIn }: { links: DashboardLink[]; signedIn: boolean }) {
  return (
    <section className={dashboardFrame}>
      <div className="mx-auto max-w-5xl">
        {signedIn ? null : <p className="m-0 mb-8 text-base font-medium text-slate">{dashboardCopy.signIn}</p>}
        <div className={dashboardGrid('space-seeker')}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-[2rem] border border-line bg-white p-8 no-underline">
              <span className="text-2xl font-black tracking-tight text-ink">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
