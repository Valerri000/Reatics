import React from 'react'

import { brandButton } from '@/lib/buttonStyles'

export function PlanRequired() {
  return (
    <div className="rounded-[2rem] border border-line bg-white px-8 py-16 text-center">
      <h2 className="m-0 text-2xl font-black tracking-tight text-ink">
        A plan must be purchased in order to list a property.
      </h2>
      <a
        href="/plans"
        className={`mt-8 inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-bold no-underline md:h-14 ${brandButton}`}
      >
        <span className="text-white">Purchase a plan</span>
      </a>
    </div>
  )
}
