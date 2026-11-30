import type { MapFilters } from '@/lib/mapFilters'

export type SearchSnapshot = {
  place: string
  kind: '' | 'sale' | 'lease' | 'coworking'
  propertyType: string
  priceMin: string
  priceMax: string
  squareFootageMin: string
  squareFootageMax: string
  keywords: string
}

export function searchSnapshot(filters: MapFilters): SearchSnapshot {
  const kind = filters.kind === 'sale' || filters.kind === 'lease' || filters.kind === 'coworking' ? filters.kind : ''
  return {
    place: filters.place.trim(),
    kind,
    propertyType: filters.propertyType.trim(),
    priceMin: filters.priceMin.trim(),
    priceMax: filters.priceMax.trim(),
    squareFootageMin: filters.squareFootageMin.trim(),
    squareFootageMax: filters.squareFootageMax.trim(),
    keywords: filters.keywords.trim(),
  }
}
