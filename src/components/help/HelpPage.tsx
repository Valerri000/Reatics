import React from 'react'

import { dashboardCopy } from '@/lib/dashboardCopy'
import { helpSlotFile, helpVideoSlots } from '@/lib/helpSlots'

export function HelpPage() {
  return (
    <section className="bg-sand px-inset-phone py-16 md:px-inset-tablet xl:px-inset-desktop 2xl:px-inset-wide">
      <div className="mx-auto max-w-5xl">
        <p className="m-0 text-[10px] font-black uppercase tracking-[0.2em] text-gray">Help</p>
        <h1 className="m-0 mt-6 text-5xl font-black tracking-tight text-ink">Help</h1>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {helpVideoSlots.map((slot) => {
            const file = helpSlotFile(slot)
            return (
              <article key={slot.id} className="rounded-[2rem] border border-line bg-white p-6">
                <h2 className="m-0 text-xl font-black text-ink">{slot.title}</h2>
                {file ? (
                  <video src={file} controls className="mt-6 w-full" />
                ) : (
                  <p className="m-0 mt-6 text-sm font-medium text-slate">{dashboardCopy.emptyHelp}</p>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
