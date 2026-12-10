import React from 'react'

import { StatisticsScreen } from '@/components/billing/StatisticsScreen'
import { PageBanner } from '@/components/content/PageBanner'
import { currentAccount } from '@/lib/currentAccount'
import { canReadStatistics } from '@/lib/statisticsAccess'
import { loadStatistics } from '@/lib/loadStatistics'
import { statisticsReport, emptyStatisticsRecords } from '@/lib/statisticsReport'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Statistics',
  robots: { index: false, follow: false },
}

export default async function StatisticsPage() {
  const user = await currentAccount()
  const allowed = canReadStatistics(user)
  const report = allowed ? await loadStatistics() : statisticsReport(emptyStatisticsRecords)
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner title="Statistics" />
      <div className="bg-sand px-inset-phone py-10 md:px-inset-tablet xl:px-inset-desktop 2xl:px-inset-wide">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-white p-8">
          <StatisticsScreen allowed={allowed} report={report} />
        </div>
      </div>
    </div>
  )
}
