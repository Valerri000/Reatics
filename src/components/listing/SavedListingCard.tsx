'use client'

import React from 'react'

import { useOptionalAuth } from '@/components/auth/AuthProvider'
import { ListingCard } from '@/components/listing/ListingCard'
import { useSavedHeart } from '@/lib/saveHeart'
import type { ListingKind, PricePeriod } from '@/lib/listingPrice'

export function SavedListingCard({
  href,
  imageUrl,
  imageAlt,
  kind,
  price,
  pricePeriod = null,
  street,
  cityLine,
  propertyType,
  tone,
}: {
  href: string
  imageUrl: string
  imageAlt: string
  kind: ListingKind
  price: number | null
  pricePeriod?: PricePeriod | null
  street: string
  cityLine: string
  propertyType: string
  tone?: 'red'
}) {
  const auth = useOptionalAuth()
  const { saved, toggle } = useSavedHeart(href)
  return (
    <ListingCard
      href={href}
      imageUrl={imageUrl}
      imageAlt={imageAlt}
      kind={kind}
      price={price}
      pricePeriod={pricePeriod}
      street={street}
      cityLine={cityLine}
      propertyType={propertyType}
      tone={tone}
      saved={saved}
      signedIn={Boolean(auth?.user)}
      onSignIn={() => auth?.openSignIn()}
      onFavorite={() => {
        void toggle()
      }}
    />
  )
}
