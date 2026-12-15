'use client'

import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

import { searchUses } from '@/components/home/HeroSearch'
import { PlaceMenu } from '@/components/home/PlaceMenu'
import { placeKeyAction, placeOptions, shownPlace, stepPlaceIndex } from '@/lib/placeKeys'
import type { PlaceCatalog } from '@/lib/placeSuggestions'

const emptyPlaces: PlaceCatalog = { cities: [], addresses: [] }

const coworkingUses = searchUses.coworking.filter((item) => item !== 'all')
const deskLabels = ['1-2 Desks', '3-4 Desks', '5-10 Desks', '11-20 Desks', '25+ Team']

export function MarketQueryForm({
  mode,
  places = emptyPlaces,
}: {
  mode: 'coworking' | 'commercial'
  places?: PlaceCatalog
}) {
  const router = useRouter()
  const [place, setPlace] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [choice, setChoice] = useState(mode === 'coworking' ? coworkingUses[0] : 'sale')
  const options = placeOptions(place, places)
  const shown = shownPlace(place, active, options)
  const coworking = mode === 'coworking'
  const accent = coworking
    ? 'rounded-[2rem] bg-brand px-10 py-5 shadow-xl shadow-brand/20 transition-colors hover:bg-brand-deep active:bg-brand-deep'
    : 'rounded-[1.5rem] bg-ink px-8 py-4 transition-colors hover:bg-brand active:bg-brand'
  const shell = coworking
    ? 'glass-red max-w-3xl rounded-[2.5rem] shadow-2xl ring-1 ring-white'
    : 'max-w-3xl rounded-[2rem] bg-white/80 shadow-xl ring-1 ring-white'

  function runSearch(nextPlace: string) {
    const params = new URLSearchParams()
    if (nextPlace.trim()) params.set('place', nextPlace.trim())
    if (mode === 'coworking') {
      params.set('kind', 'coworking')
      params.set('use', choice)
    } else {
      params.set('kind', choice)
      params.set('use', 'all')
    }
    setPlace(nextPlace)
    setActive(-1)
    setMenuOpen(false)
    router.push(`/featured?${params.toString()}`)
  }

  function onPlaceKey(event: React.KeyboardEvent<HTMLInputElement>) {
    const action = placeKeyAction(event.key, active, options)
    if (action.type === 'move') {
      event.preventDefault()
      setMenuOpen(true)
      setActive((current) => stepPlaceIndex(current, options.length, event.key))
      return
    }
    if (action.type === 'pick') {
      event.preventDefault()
      runSearch(action.value)
    }
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    runSearch(shown)
  }

  return (
    <form id={coworking ? 'cowork-search' : undefined} onSubmit={submit} className="relative z-20">
      <div className={`flex flex-col gap-2 p-2 md:flex-row ${shell}`}>
        <label className={`relative z-30 block flex-1 bg-white text-left ${coworking ? 'rounded-[2rem] p-5' : 'rounded-[1.5rem] p-4'}`}>
          <span className="mb-2 ml-1 block text-[10px] font-black uppercase tracking-widest text-slate-400">
            Market Search
          </span>
          <span className="flex items-center gap-3">
            {coworking ? (
              <svg className="h-4 w-4 shrink-0 text-brand" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M16 16l4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            ) : null}
            <input
              name="place"
              aria-label="City, state, county, or ZIP"
              value={shown}
              placeholder="City, state, or ZIP..."
              role="combobox"
              aria-expanded={menuOpen}
              aria-autocomplete="list"
              autoComplete="off"
              onFocus={() => setMenuOpen(true)}
              onBlur={() => setMenuOpen(false)}
              onKeyDown={onPlaceKey}
              onChange={(event) => {
                setPlace(event.target.value)
                setMenuOpen(true)
                setActive(-1)
              }}
              className="w-full bg-transparent text-lg font-bold text-slate-800 outline-none placeholder:text-slate-300"
            />
          </span>
          {menuOpen ? (
            <PlaceMenu
              query={place}
              catalog={places}
              active={active}
              onPick={(value) => {
                setPlace(value)
                setMenuOpen(false)
                setActive(-1)
              }}
            />
          ) : null}
        </label>
        <label className={`block bg-white text-left md:w-56 ${coworking ? 'rounded-[2rem] p-5' : 'rounded-[1.5rem] p-4'}`}>
          <span className="mb-2 ml-1 block text-[10px] font-black uppercase tracking-widest text-slate-400">
            {coworking ? 'Team Size' : 'Transaction'}
          </span>
          <select
            name={coworking ? 'use' : 'kind'}
            aria-label={coworking ? 'Team Size' : 'Transaction'}
            value={choice}
            onChange={(event) => setChoice(event.target.value)}
            className="w-full bg-transparent text-lg font-bold text-slate-800 outline-none"
          >
            {coworking ? (
              coworkingUses.map((item, index) => (
                <option key={item} value={item}>
                  {deskLabels[index] || item}
                </option>
              ))
            ) : (
              <>
                <option value="sale">For Sale</option>
                <option value="lease">For Lease</option>
                <option value="commercial">Both</option>
              </>
            )}
          </select>
        </label>
        <button type="submit" className={`text-base font-black text-white ${accent}`}>
          {coworking ? 'Find Space' : 'Browse Assets'}
        </button>
      </div>
      {mode === 'commercial' ? (
        <p className="m-0 mt-4 text-[10px] font-black uppercase tracking-widest text-gray">
          Coworking is excluded from this search
        </p>
      ) : null}
    </form>
  )
}
