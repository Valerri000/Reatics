import Link from 'next/link'
import React from 'react'

import type { BrokerCard } from '@/lib/brokerCard'
import { dashboardCopy } from '@/lib/dashboardCopy'

export function DirectoryCard({ broker }: { broker: BrokerCard }) {
  return (
    <article className="rounded-[2rem] border border-line bg-white p-6">
      {broker.photoUrl ? (
        <img src={broker.photoUrl} alt="" className="broker-photo" />
      ) : (
        <p className="m-0 text-sm font-medium text-slate">{dashboardCopy.emptyPhoto}</p>
      )}
      <h2 className="m-0 mt-4 text-xl font-black tracking-tight text-ink">{broker.name}</h2>
      {broker.title ? <p className="m-0 mt-1 text-sm font-medium text-slate">{broker.title}</p> : null}
      {broker.company ? <p className="m-0 mt-4 text-sm font-bold text-ink">{broker.company}</p> : null}
      {broker.dreNumber ? <p className="m-0 mt-2 text-sm font-medium text-slate">DRE {broker.dreNumber}</p> : null}
      {broker.markets ? <p className="m-0 mt-2 text-sm font-medium text-slate">{broker.markets}</p> : null}
      {broker.propertyTypes ? <p className="m-0 mt-2 text-sm font-medium text-slate">{broker.propertyTypes}</p> : null}
      <Link href={broker.href} className="mt-6 inline-flex rounded-2xl bg-brand px-5 py-3 text-sm font-black no-underline transition-colors hover:bg-brand-deep active:bg-brand-deep">
        <span className="text-white">View profile</span>
      </Link>
    </article>
  )
}
