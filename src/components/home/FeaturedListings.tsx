'use client'

import Link from 'next/link'
import React from 'react'

import { useAuth } from '@/components/auth/AuthProvider'
import { HomeSection } from '@/components/home/HomeSection'
import { HeartIcon } from '@/components/icons'
import { designPhoto, propertyPhotos } from '@/lib/homeImages'
import { emptyFeatured, featuredCardClass } from '@/lib/homeListings'
import { formatListingPrice, type ListingKind } from '@/lib/listingPrice'
import { listingCardFields } from '@/lib/placeList'
import { useSavedHeart } from '@/lib/saveHeart'

type FeaturedCard = ReturnType<typeof listingCardFields>

const kindLabel: Record<ListingKind, string> = {
  sale: 'For sale',
  lease: 'For lease',
  coworking: 'Coworking',
}

const kindBadge: Record<ListingKind, string> = {
  lease: 'bg-brand',
  coworking: 'bg-[#16a34a]',
  sale: 'bg-ink',
}

export function FeaturedListings({ listings }: { listings: FeaturedCard[] }) {
  return (
    <HomeSection id="featured" tone="mist">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="m-0 text-3xl font-bold text-ink">Featured commercial properties</h2>
            <p className="m-0 mt-2 text-slate">Hand-picked listings for top-tier office and retail space.</p>
          </div>
          <Link href="/featured" className="shrink-0 text-sm font-semibold">
            <span className="text-brand">View all listings →</span>
          </Link>
        </div>
        {listings.length === 0 ? (
          <p className="m-0 mt-8 text-base font-semibold text-ink">{emptyFeatured}</p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {listings.map((listing, index) => (
              <div key={listing.href} className={featuredCardClass(index)}>
                <PropertyCard
                  imageUrl={designPhoto(listing.imageUrl, propertyPhotos, index)}
                  imageAlt={listing.imageAlt}
                  kind={listing.kind}
                  badge={listing.propertyType}
                  price={formatListingPrice(listing.kind, listing.price, listing.pricePeriod)}
                  street={listing.street}
                  cityLine={listing.cityLine}
                  category={listing.propertyType || listing.title}
                  action={listing.kind === 'coworking' ? 'call' : 'contact'}
                  href={listing.href}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </HomeSection>
  )
}

function PropertyCard({
  imageUrl,
  imageAlt,
  kind,
  badge,
  price,
  street,
  cityLine,
  category,
  action,
  href,
  onSave,
}: {
  imageUrl: string
  imageAlt: string
  kind: ListingKind
  badge: string
  price: string
  street: string
  cityLine: string
  category: string
  action: 'contact' | 'call'
  href: string
}) {
  const auth = useAuth()
  const { saved, toggle } = useSavedHeart(href)

  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="relative h-48">
        <Link href={href} className="absolute inset-0">
          <img src={imageUrl} alt={imageAlt} className="cover-photo" />
        </Link>
        <span className="absolute left-3 top-3 z-10 flex gap-2">
          <span className={`rounded px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white ${kindBadge[kind]}`}>
            {kindLabel[kind]}
          </span>
          {badge ? (
            <span className="rounded bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-ink shadow-sm">
              {badge}
            </span>
          ) : null}
        </span>
        <button
          type="button"
          aria-label={saved ? 'Saved' : 'Save listing'}
          aria-pressed={saved}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand shadow-sm transition-transform hover:scale-105 active:scale-95"
          onClick={() => {
            if (!auth.user) {
              auth.openSignIn()
              return
            }
            void toggle()
          }}
        >
          <HeartIcon filled={saved} />
        </button>
      </div>
      <div className="px-4 pb-4 pt-4">
        <Link href={href} className="block no-underline">
          <span className="block text-xl font-bold text-ink">{price}</span>
          {street ? <span className="mt-1 block text-sm text-ink">{street}</span> : null}
          {cityLine ? <span className="block text-sm text-gray">{cityLine}</span> : null}
        </Link>
      </div>
      <div className="flex items-center justify-between border-t border-line px-4 py-3">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-slate">{category}</span>
        {action === 'call' ? (
          <a href="tel:18885189168" className="group text-sm font-semibold">
            <span className="text-accent transition-colors group-hover:text-brand-deep group-active:text-brand-deep">Call Now</span>
          </a>
        ) : (
          <Link href="/contact" className="group text-sm font-semibold">
            <span className="text-accent transition-colors group-hover:text-brand-deep group-active:text-brand-deep">Contact Agent</span>
          </Link>
        )}
      </div>
    </article>
  )
}
