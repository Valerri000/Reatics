'use client'

import React from 'react'

import { HeartIcon } from '@/components/icons'
import { listingHeartClass } from '@/lib/listingHeart'
import { useSavedHeart } from '@/lib/saveHeart'

export function ListingHeart({
  href,
  signedIn,
  onSignIn,
}: {
  href: string
  signedIn: boolean
  onSignIn: () => void
}) {
  const { saved, toggle } = useSavedHeart(href)

  function press() {
    if (!signedIn) {
      onSignIn()
      return
    }
    void toggle()
  }

  return (
    <button
      type="button"
      aria-label={saved ? 'Saved' : 'Save listing'}
      className={`${listingHeartClass} text-brand`}
      onClick={() => {
        void press()
      }}
    >
      <HeartIcon filled={saved} />
    </button>
  )
}
