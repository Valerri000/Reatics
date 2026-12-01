import Link from 'next/link'
import React from 'react'

import type { BrokerCard } from '@/lib/brokerCard'
import { dashboardCopy } from '@/lib/dashboardCopy'
import { brokerPageGrid, directoryFrame } from '@/lib/directoryLayout'

export function BrokerPage({
  broker,
  listings,
}: {
  broker: BrokerCard
  listings: { id: number; title: string; slug: string }[]
}) {
  return (
    <section className={directoryFrame}>
      <div className={brokerPageGrid}>
        <div>
          {broker.photoUrl ? (
            <img src={broker.photoUrl} alt="" className="broker-photo" />
          ) : (
            <p className="m-0 text-sm font-medium text-slate">{dashboardCopy.emptyPhoto}</p>
          )}
          <h1 className="m-0 mt-6 text-5xl font-black tracking-tight text-ink">{broker.name}</h1>
          {broker.title ? <p className="m-0 mt-3 text-lg font-medium text-slate">{broker.title}</p> : null}
          {broker.bio ? <p className="m-0 mt-6 max-w-xl text-base font-medium leading-relaxed text-slate">{broker.bio}</p> : null}
          {broker.company ? <p className="m-0 mt-6 text-base font-bold text-ink">{broker.company}</p> : null}
          {broker.dreNumber ? <p className="m-0 mt-2 text-sm font-medium text-slate">DRE {broker.dreNumber}</p> : null}
          {broker.markets ? <p className="m-0 mt-2 text-sm font-medium text-slate">{broker.markets}</p> : null}
          {broker.propertyTypes ? <p className="m-0 mt-2 text-sm font-medium text-slate">{broker.propertyTypes}</p> : null}
          {broker.officePhone ? <p className="m-0 mt-6 text-base font-medium text-ink">{broker.officePhone}</p> : null}
          {broker.mobilePhone ? <p className="m-0 mt-2 text-base font-medium text-ink">{broker.mobilePhone}</p> : null}
          {broker.email ? (
            <a href={`mailto:${broker.email}`} className="mt-2 block text-base font-bold no-underline">
              <span className="text-brand">{broker.email}</span>
            </a>
          ) : null}
        </div>
        <div>
          <h2 className="m-0 text-2xl font-black tracking-tight text-ink">Listings</h2>
          {listings.length === 0 ? (
            <p className="m-0 mt-6 text-base font-medium text-slate">{dashboardCopy.emptyListings}</p>
          ) : (
            <ul className="m-0 mt-6 list-none space-y-4 p-0">
              {listings.map((listing) => (
                <li key={listing.id}>
                  <Link href={`/listings/${listing.slug}`} className="text-lg font-bold no-underline">
                    <span className="text-ink">{listing.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
