export type PlaceCatalog = {
  cities: string[]
  addresses: string[]
}

export function suggestionCatalog(input: PlaceCatalog): PlaceCatalog {
  return {
    cities: uniqueLabels(input.cities),
    addresses: uniqueLabels(input.addresses),
  }
}

export function searchCatalog(
  listings: Array<{ city?: string | null; street?: string | null; state?: string | null; postalCode?: string | null }>,
): PlaceCatalog {
  return suggestionCatalog({
    cities: listings.map((listing) => listing.city || ''),
    addresses: listings.flatMap((listing) => [listing.street || '', listing.state || '', listing.postalCode || '']),
  })
}

export function catalogFromPlaces(
  cities: Array<{ title?: string | null }>,
  listings: Array<{ city?: string | null; street?: string | null; state?: string | null; postalCode?: string | null }>,
): PlaceCatalog {
  return suggestionCatalog({
    cities: [...cities.map((city) => city.title || ''), ...listings.map((listing) => listing.city || '')],
    addresses: listings.map((listing) => listing.street || ''),
  })
}

export function matchedParts(label: string, query: string) {
  const needle = query.trim().toLowerCase()
  if (!needle) return [{ text: label, match: false }]
  const parts: { text: string; match: boolean }[] = []
  const value = label.toLowerCase()
  let cursor = 0
  let index = value.indexOf(needle, cursor)
  while (index !== -1) {
    if (index > cursor) parts.push({ text: label.slice(cursor, index), match: false })
    parts.push({ text: label.slice(index, index + needle.length), match: true })
    cursor = index + needle.length
    index = value.indexOf(needle, cursor)
  }
  if (cursor < label.length) parts.push({ text: label.slice(cursor), match: false })
  if (parts.length === 0) parts.push({ text: label, match: false })
  return parts
}

export function enteredPlace(query: string, catalog: PlaceCatalog) {
  const trimmed = query.trim()
  if (!trimmed) return ''
  const matches = placeSuggestions(trimmed, catalog)
  const options = [...matches.cities, ...matches.addresses]
  const exact = options.find((option) => option.toLowerCase() === trimmed.toLowerCase())
  return exact || options[0] || trimmed
}

export function placeSuggestions(query: string, catalog: PlaceCatalog) {
  const needle = query.trim().toLowerCase()
  if (!needle) return { cities: [] as string[], addresses: [] as string[] }
  const places = suggestionCatalog(catalog)
  return {
    cities: places.cities.filter((city) => city.toLowerCase().includes(needle)),
    addresses: places.addresses.filter((address) => address.toLowerCase().includes(needle)),
  }
}

function uniqueLabels(values: string[]) {
  const seen = new Set<string>()
  const labels: string[] = []
  for (const value of values) {
    const label = value.trim()
    const key = label.toLowerCase()
    if (!label || seen.has(key)) continue
    seen.add(key)
    labels.push(label)
  }
  return labels.sort((left, right) => left.localeCompare(right))
}
