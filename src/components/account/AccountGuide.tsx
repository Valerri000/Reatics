import Link from 'next/link'
import React from 'react'

import { accountGuide } from '@/lib/accountGuide'

export function AccountGuide({ role, verified }: { role?: string | null; verified?: boolean | null }) {
  const guide = accountGuide(role, verified)
  if (!guide) return null
  return (
    <div className="mb-8 rounded-[2rem] border border-line bg-white p-8">
      <p className="m-0 text-[10px] font-black uppercase tracking-[0.2em] text-brand">Your next steps</p>
      <h2 className="m-0 mt-3 text-3xl font-black tracking-tight text-ink">{guide.heading}</h2>
      <p className="m-0 mt-4 max-w-3xl text-base font-medium leading-7 text-slate">{guide.intro}</p>
      <ol className="m-0 mt-6 grid list-decimal gap-4 pl-5">
        {guide.steps.map((step) => (
          <li key={step.href} className="text-base font-medium leading-7 text-ink">
            {step.text}{' '}
            <Link href={step.href} className="font-bold text-brand no-underline">
              {step.label}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
