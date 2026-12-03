import React from 'react'

import { RevenueReport } from '@/components/billing/RevenueReport'
import { PageBanner } from '@/components/content/PageBanner'
import { currentAccount } from '@/lib/currentAccount'
import { canReadRevenue } from '@/lib/revenueAccess'
import { revenueReport, revenueSample } from '@/lib/revenueReport'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Revenue',
  robots: { index: false, follow: false },
}

export default async function RevenuePage() {
  const user = await currentAccount()
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner title="Revenue" />
      <div className="bg-sand px-inset-phone py-10 md:px-inset-tablet xl:px-inset-desktop 2xl:px-inset-wide">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-white p-8">
          <RevenueReport allowed={canReadRevenue(user)} report={revenueReport(revenueSample)} />
        </div>
      </div>
    </div>
  )
}
