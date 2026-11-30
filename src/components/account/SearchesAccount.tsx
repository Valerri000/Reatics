'use client'

import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

import { SavedSearchList, type SavedSearchItem } from '@/components/account/SavedSearchList'
import { deleteNamedSearch, renameNamedSearch, sendNamedSearch } from '@/lib/searchActions'

export function SearchesAccount({ searches }: { searches: SavedSearchItem[] }) {
  const router = useRouter()
  const [notice, setNotice] = useState('')

  return (
    <SavedSearchList
      searches={searches}
      notice={notice}
      onRename={(id, name) => {
        void renameNamedSearch(id, name).then((result) => {
          setNotice(result.message)
          if (result.ok) router.refresh()
        })
      }}
      onDelete={(id) => {
        void deleteNamedSearch(id).then((result) => {
          setNotice(result.message)
          if (result.ok) router.refresh()
        })
      }}
      onSend={(id, recipients) => {
        void sendNamedSearch(id, recipients).then((result) => {
          setNotice(result.message)
          if (result.ok) router.refresh()
        })
      }}
    />
  )
}
