export function californiaState(state?: string | null) {
  const value = state?.trim().toLowerCase() || ''
  return value === 'ca' || value === 'california'
}

export function leaseToolsOpen(listing: {
  kind?: string | null
  state?: string | null
  approved?: boolean | null
}) {
  if (listing.approved === false) return false
  return listing.kind === 'lease' && californiaState(listing.state)
}

export function listingAccountId(account: unknown) {
  if (typeof account === 'number' && Number.isInteger(account)) return account
  if (account && typeof account === 'object' && 'id' in account) {
    const id = (account as { id?: unknown }).id
    if (typeof id === 'number' && Number.isInteger(id)) return id
  }
  return null
}
