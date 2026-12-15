import React, { useEffect, useId } from 'react'

import { matchedParts, placeSuggestions, type PlaceCatalog } from '@/lib/placeSuggestions'

export function PlaceMenu({
  query,
  catalog,
  active = -1,
  onPick,
}: {
  query: string
  catalog: PlaceCatalog
  active?: number
  onPick: (value: string) => void
}) {
  const matches = placeSuggestions(query, catalog)
  const base = useId()
  useEffect(() => {
    if (active < 0) return
    document.getElementById(`${base}-option-${active}`)?.scrollIntoView?.({ block: 'nearest' })
  }, [active, base])
  if (matches.cities.length === 0 && matches.addresses.length === 0) return null

  return (
    <div
      className="absolute left-0 right-0 top-full z-30 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-line bg-white text-left shadow-2xl"
      role="listbox"
    >
      <SuggestionGroup label="City" query={query} values={matches.cities} start={0} active={active} base={base} onPick={onPick} />
      <SuggestionGroup
        label="Address"
        query={query}
        values={matches.addresses}
        start={matches.cities.length}
        active={active}
        base={base}
        onPick={onPick}
      />
    </div>
  )
}

function SuggestionGroup({
  label,
  query,
  values,
  start,
  active,
  base,
  onPick,
}: {
  label: string
  query: string
  values: string[]
  start: number
  active: number
  base: string
  onPick: (value: string) => void
}) {
  if (values.length === 0) return null
  return (
    <div>
      <p className="m-0 border-b border-line px-4 py-2 text-sm font-bold text-red-600">{label}</p>
      {values.map((value, offset) => {
        const index = start + offset
        const selected = index === active
        return (
        <button
          key={value}
          id={`${base}-option-${index}`}
          type="button"
          role="option"
          aria-selected={selected}
          className={`block w-full px-4 py-2 text-left text-sm font-medium transition-colors hover:bg-sand active:bg-sand ${selected ? 'bg-sand' : 'bg-white'}`}
          onMouseDown={(event) => {
            event.preventDefault()
            onPick(value)
          }}
        >
          <span className="text-ink">
            {matchedParts(value, query).map((part, index) =>
              part.match ? (
                <mark key={index} data-match="" className="rounded-sm bg-amber-200 px-0.5 font-bold text-ink">
                  {part.text}
                </mark>
              ) : (
                <span key={index}>{part.text}</span>
              ),
            )}
          </span>
        </button>
        )
      })}
    </div>
  )
}
