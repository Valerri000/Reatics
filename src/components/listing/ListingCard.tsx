'use client'

import Link from 'next/link'
import React, { useState } from 'react'

import { Button } from '@/components/Button'
import { TextField } from '@/components/auth/TextField'
import { CloseIcon, HeartIcon } from '@/components/icons'
import { PhoneNumber } from '@/components/PhoneNumber'
import { formatListingPrice, formatRate, type ListingKind, type PricePeriod } from '@/lib/listingPrice'
import { listingHeartClass } from '@/lib/listingHeart'

const labels: Record<ListingKind, string> = {
  sale: 'For sale',
  lease: 'For lease',
  coworking: 'Coworking',
}

type ListingCardProps = {
  href: string
  imageUrl: string
  imageAlt: string
  kind: ListingKind
  price: number | null
  pricePeriod?: PricePeriod | null
  rate?: number | null
  street: string
  cityLine: string
  propertyType: string
  saved?: boolean
  signedIn?: boolean
  highlighted?: boolean
  tone?: 'red'
  onFavorite?: () => void
  onSignIn?: () => void
  onHoverChange?: (active: boolean) => void
}

export function ListingCard({
  href,
  imageUrl,
  imageAlt,
  kind,
  price,
  pricePeriod = null,
  rate = null,
  street,
  cityLine,
  propertyType,
  saved = false,
  signedIn = false,
  highlighted = false,
  tone,
  onFavorite,
  onSignIn,
  onHoverChange,
}: ListingCardProps) {
  const [hovered, setHovered] = useState(false)
  const [ratePeriod, setRatePeriod] = useState<'year' | 'month'>('year')
  const marked = highlighted || hovered
  const red = tone === 'red'
  const showRate = (kind === 'lease' || kind === 'coworking') && rate != null

  function hover(active: boolean) {
    if (!window.matchMedia('(min-width: 768px)').matches) return
    setHovered(active)
    onHoverChange?.(active)
  }

  function saveListing() {
    if (!signedIn) {
      onSignIn?.()
      return
    }
    onFavorite?.()
  }

  return (
    <article
      className={`relative overflow-hidden rounded-xl bg-white shadow-sm ${
        marked
          ? `cursor-pointer border-2 ${red ? 'border-red-600' : 'border-brand'}`
          : `border ${red ? 'border-red-100' : 'border-line'}`
      }`}
      onMouseEnter={() => hover(true)}
      onMouseLeave={() => hover(false)}
    >
      <button
        type="button"
        aria-label={saved ? 'Saved' : 'Save listing'}
        className={`${listingHeartClass} ${red ? 'text-red-600' : 'text-brand'}`}
        onClick={saveListing}
      >
        <HeartIcon filled={saved} />
      </button>
      <Link href={href}>
        <span className="relative block h-60 overflow-hidden">
          <img src={imageUrl} alt={imageAlt} className="cover-photo" />
          <span className="absolute left-4 top-4 z-10 flex gap-2">
            <span className={`rounded px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white ${red ? 'bg-red-600' : 'bg-brand'}`}>
              {labels[kind]}
            </span>
            {propertyType ? (
              <span className="rounded bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-ink shadow-sm">
                {propertyType}
              </span>
            ) : null}
          </span>
        </span>
      </Link>
      <div className="p-6">
        <Link href={href} className="block">
          <span className="block text-xl font-bold text-ink">{formatListingPrice(kind, price, pricePeriod)}</span>
          <span className="mt-1 block text-sm text-slate">{street}</span>
          <span className="block text-sm text-gray">{cityLine}</span>
        </Link>
        {showRate && rate != null ? (
          <button
            type="button"
            className="mt-1 block text-sm text-gray transition-colors hover:text-brand active:text-brand"
            onClick={() => setRatePeriod((period) => (period === 'year' ? 'month' : 'year'))}
          >
            {formatRate(rate, ratePeriod)}
          </button>
        ) : null}
        {kind === 'lease' || kind === 'coworking' ? (
          <Link href={`${href}#availabilities`} className="mt-2 block text-base">
            <span className={red ? 'text-red-600' : 'text-brand'}>Availabilities</span>
          </Link>
        ) : null}
      </div>
      <div className={`flex items-center justify-between border-t px-6 py-4 ${red ? 'border-red-50' : 'border-line'}`}>
        <span className="text-xs font-semibold uppercase tracking-widest text-slate">{propertyType}</span>
        {kind === 'coworking' ? <PhoneNumber size="md" tone={red ? 'red' : 'brand'} /> : <ContactPanel listingHref={href} />}
      </div>
    </article>
  )
}

export function ContactPanel({ listingHref = '' }: { listingHref?: string }) {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})
  const [pending, setPending] = useState(false)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    const next: { name?: string; email?: string; message?: string } = {}
    if (!name.trim()) next.name = 'Enter your name.'
    if (!email.trim()) next.email = 'Enter your email address.'
    if (!message.trim()) next.message = 'Enter your message.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setPending(true)
    try {
      if (listingHref) {
        const { sendListingContact } = await import('@/lib/sendListingContact')
        const result = await sendListingContact({ name, email, message, listing: listingHref })
        if (!result.ok) return
      }
      setName('')
      setEmail('')
      setMessage('')
      setSent(true)
    } finally {
      setPending(false)
    }
  }

  return (
    <div>
      <button
        type="button"
        className="text-base font-bold text-accent transition-colors hover:text-brand-deep active:text-brand-deep"
        onClick={() => setOpen((value) => !value)}
      >
        Contact
      </button>
      {open ? (
        <div className="fixed inset-0 z-40 bg-white p-4 md:absolute md:inset-auto md:right-0 md:top-full md:z-30 md:w-80 md:border md:border-line">
          <button
            type="button"
            aria-label="Close"
            className="absolute right-4 top-4 text-ink transition-colors hover:text-brand active:text-brand md:hidden"
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </button>
          {sent ? (
            <div>
              <p className="pr-10 text-[20px] font-bold text-ink">Your message has been sent.</p>
              <Button
                className="mt-6 w-full"
                type="button"
                onClick={() => {
                  setOpen(false)
                  setSent(false)
                }}
              >
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <p className="pr-10 text-[20px] font-bold text-ink">Contact the broker</p>
              <div className="mt-4 space-y-4">
                <TextField
                  label="Name"
                  name="name"
                  value={name}
                  placeholder="Your name"
                  error={errors.name}
                  onChange={setName}
                />
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  value={email}
                  placeholder="Your email address"
                  error={errors.email}
                  onChange={setEmail}
                />
                <label className="block">
                  <span className="mb-2 block text-base font-semibold leading-6 text-ink">
                    Message
                  </span>
                  <textarea
                    name="message"
                    value={message}
                    placeholder="Your message"
                    onChange={(event) => setMessage(event.target.value)}
                    className={`h-28 w-full bg-white px-3 py-3 text-base text-ink outline-none placeholder:text-placeholder ${
                      errors.message ? 'border-2 border-brand' : 'border border-hairline'
                    }`}
                  />
                  {errors.message ? (
                    <p className="mt-2 text-sm text-brand">{errors.message}</p>
                  ) : null}
                </label>
              </div>
              <Button className="mt-6 w-full" type="submit" disabled={pending} aria-busy={pending}>
                {pending ? 'Sending...' : 'Send'}
              </Button>
            </form>
          )}
        </div>
      ) : null}
    </div>
  )
}
