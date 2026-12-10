import React from 'react'

import { statisticsFrameColumns } from '@/lib/statisticsFrames'
import type { StatisticsReport } from '@/lib/statisticsReport'

const labels = [
  ['signups', 'Sign-ups'],
  ['activeSubscriptions', 'Active subscriptions'],
  ['listingsWaiting', 'Waiting listings'],
  ['listingsAvailable', 'Available listings'],
  ['listingsUnavailable', 'Unavailable listings'],
  ['alerts', 'Alerts'],
  ['savedListings', 'Saved listings'],
  ['inquiries', 'Inquiries'],
  ['referrals', 'Coworking referrals'],
] as const

export function StatisticsScreen({ allowed, report }: { allowed: boolean; report: StatisticsReport }) {
  if (!allowed) {
    return <p className="m-0 text-base font-medium text-slate">An owner can read statistics.</p>
  }
  return (
    <div>
      <p className="m-0 text-[10px] font-black uppercase tracking-widest text-slate">Listings by status</p>
      <div className={`mt-4 ${statisticsFrameColumns()}`}>
        {labels.map(([key, label]) => (
          <p key={key} className="m-0">
            <span className="block text-[10px] font-black uppercase tracking-widest text-slate">{label}</span>
            <span className="mt-1 block text-2xl font-black text-ink">{report[key]}</span>
          </p>
        ))}
        <p className="m-0 text-sm font-medium text-slate md:col-span-2">Stripe remains the accounting source.</p>
        <p className="m-0 text-sm font-medium text-slate md:col-span-2">The revenue report stays the money view.</p>
      </div>
    </div>
  )
}
