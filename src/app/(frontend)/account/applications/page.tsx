import Link from 'next/link'
import React from 'react'

import { PageBanner } from '@/components/content/PageBanner'
import { currentAccount } from '@/lib/currentAccount'
import { dashboardFrame } from '@/lib/dashboardLayout'
import { loadAccountDeals } from '@/lib/leaseLoad'

export const dynamic = 'force-dynamic'

export default async function ApplicationsPage() {
  const account = await currentAccount()
  const deals = await loadAccountDeals(account)
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner title="Applications" />
      <section className={dashboardFrame}>
        <div className="mx-auto grid max-w-3xl gap-4">
          {!account ? <p className="m-0 text-base text-slate">Sign in to see applications.</p> : null}
          {account && deals.length === 0 ? <p className="m-0 text-base text-slate">No applications yet.</p> : null}
          {account && deals.length > 0 ? (
            <p className="m-0 text-base text-slate">Select an application to open it.</p>
          ) : null}
          {deals.map((deal) => (
            <Link
              key={deal.id}
              href={`/account/applications/${deal.id}`}
              className="flex cursor-pointer flex-col gap-4 rounded-[2rem] border border-line bg-white p-6 no-underline transition-colors hover:border-brand hover:bg-sand active:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:flex-row sm:items-center sm:justify-between"
            >
              <span>
                <span className="block text-xl font-black text-ink">{deal.listingTitle || deal.title}</span>
                <span className="mt-2 block text-sm text-slate">
                  {deal.decision === 'approved' ? 'Approved' : deal.decision === 'declined' ? 'Declined' : 'Waiting'}
                </span>
              </span>
              <span className="shrink-0 text-sm font-bold text-brand">View application {'\u2192'}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
