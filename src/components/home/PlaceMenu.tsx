import React from 'react'

import { matchedParts, placeSuggestions, type PlaceCatalog } from '@/lib/placeSuggestions'

export function PlaceMenu({
  query,
  catalog,
  onPick,
}: {
  query: string
  catalog: PlaceCatalog
  onPick: (value: string) => void
}) {
  const matches = placeSuggestions(query, catalog)
  if (matches.cities.length === 0 && matches.addresses.length === 0) return null

  return (
    <div
      className="absolute left-0 right-0 top-full z-30 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-line bg-white text-left shadow-2xl"
      role="listbox"
    >
      <SuggestionGroup label="City" query={query} values={matches.cities} onPick={onPick} />
      <SuggestionGroup label="Address" query={query} values={matches.addresses} onPick={onPick} />
    </div>
  )
}

function SuggestionGroup({
  label,
  query,
  values,
  onPick,
}: {
  label: string
  query: string
  values: string[]
  onPick: (value: string) => void
}) {
  if (values.length === 0) return null
  return (
    <div>
      <p className="m-0 border-b border-line px-4 py-2 text-sm font-bold text-red-600">{label}</p>
      {values.map((value) => (
        <button
          key={value}
          type="button"
          role="option"
          className="block w-full bg-white px-4 py-2 text-left text-sm font-medium transition-colors hover:bg-sand active:bg-sand"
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
      ))}
    </div>
  )
}
