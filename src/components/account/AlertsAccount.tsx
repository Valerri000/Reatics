'use client'

import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

import { AlertList, type AlertItem } from '@/components/account/AlertList'
import { deleteSearchAlert, updateSearchAlert } from '@/lib/searchActions'
import type { AlertCadence, AlertMonths } from '@/lib/alertSchedule'

export function AlertsAccount({ alerts }: { alerts: AlertItem[] }) {
  const router = useRouter()
  const [notice, setNotice] = useState('')

  return (
    <AlertList
      alerts={alerts}
      notice={notice}
      onUpdate={(id, cadence: AlertCadence, months: AlertMonths) => {
        void updateSearchAlert(id, cadence, months).then((result) => {
          setNotice(result.message)
          if (result.ok) router.refresh()
        })
      }}
      onDelete={(id) => {
        void deleteSearchAlert(id).then((result) => {
          setNotice(result.message)
          if (result.ok) router.refresh()
        })
      }}
    />
  )
}
