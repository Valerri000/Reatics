import React from 'react'

import { referralColumns } from '@/lib/referralLayout'
import { revenueMoney, type revenueReport } from '@/lib/revenueReport'

type Report = ReturnType<typeof revenueReport>

const labels = [
  ['newSubscriptions', 'New subscriptions'],
  ['activeSubscriptions', 'Active subscriptions'],
  ['churn', 'Churn'],
  ['grossCharges', 'Gross charges'],
  ['refunds', 'Refunds'],
  ['couponDiscounts', 'Coupon discounts'],
  ['compedAccounts', 'Comped accounts'],
] as const

export function RevenueReport({ allowed, report }: { allowed: boolean; report: Report }) {
  if (!allowed) {
    return <p className="m-0 text-base font-medium text-slate">An owner can read this report.</p>
  }
  return (
    <div className={referralColumns()}>
      {labels.map(([key, label]) => (
        <p key={key} className="m-0">
          <span className="block text-[10px] font-black uppercase tracking-widest text-slate">{label}</span>
          <span className="mt-1 block text-2xl font-black text-ink">{figure(key, report)}</span>
        </p>
      ))}
      <p className="m-0 text-sm font-medium text-slate md:col-span-2">Stripe remains the accounting source.</p>
    </div>
  )
}

function figure(key: (typeof labels)[number][0], report: Report) {
  if (key === 'grossCharges' || key === 'refunds' || key === 'couponDiscounts') return revenueMoney(report[key])
  return String(report[key])
}
