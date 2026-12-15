import { placeSuggestions, type PlaceCatalog } from '@/lib/placeSuggestions'

export function placeOptions(query: string, catalog: PlaceCatalog) {
  const matches = placeSuggestions(query, catalog)
  return [...matches.cities, ...matches.addresses]
}

export function stepPlaceIndex(index: number, count: number, key: string) {
  if (count <= 0) return -1
  if (key === 'ArrowDown') {
    if (index < 0) return 0
    return Math.min(count - 1, index + 1)
  }
  if (key === 'ArrowUp') {
    if (index < 0) return count - 1
    return Math.max(0, index - 1)
  }
  return index
}

export function shownPlace(typed: string, index: number, options: readonly string[]) {
  if (index >= 0 && index < options.length) return options[index]
  return typed
}

export function placeKeyAction(key: string, index: number, options: readonly string[]) {
  if ((key === 'ArrowDown' || key === 'ArrowUp') && options.length > 0) {
    return { type: 'move' as const, index: stepPlaceIndex(index, options.length, key) }
  }
  if (key === 'Enter' && index >= 0 && index < options.length) {
    return { type: 'pick' as const, value: options[index] }
  }
  return { type: 'ignore' as const }
}
