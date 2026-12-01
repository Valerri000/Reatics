export const helpVideoSlots = [
  { id: 'search', title: 'Search', file: '' },
  { id: 'favorites', title: 'Favorites', file: '' },
  { id: 'brokers', title: 'Brokers', file: '' },
] as const

export function helpSlotFile(slot: { file?: string | null }) {
  return slot.file?.trim() || ''
}
