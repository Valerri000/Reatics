'use client'

import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

import { SavedSearchList, type SavedSearchItem } from '@/components/account/SavedSearchList'
import { deleteNamedSearch, renameNamedSearch, saveSearchAlert, sendNamedSearch } from '@/lib/searchActions'

export function SearchesAccount({ searches }: { searches: SavedSearchItem[] }) {
  const router = useRouter()
  const [notice, setNotice] = useState('')

  return (
    <SavedSearchList
      searches={searches}
      notice={notice}
      onRename={(id, name) =>
        renameNamedSearch(id, name).then((result) => {
          setNotice(result.message)
          if (result.ok) router.refresh()
        })
      }
      onDelete={(id) =>
        deleteNamedSearch(id).then((result) => {
          setNotice(result.message)
          if (result.ok) router.refresh()
        })
      }
      onSend={(id, recipients) =>
        sendNamedSearch(id, recipients).then((result) => {
          setNotice(result.message)
          if (result.ok) router.refresh()
        })
      }
      onAlert={(id, cadence, months) =>
        saveSearchAlert(id, cadence, months).then((result) => {
          setNotice(result.message)
          if (result.ok) router.refresh()
        })
      }
    />
  )
}
