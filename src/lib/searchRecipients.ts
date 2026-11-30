const addressPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function prepareRecipients(value: string) {
  const addresses: string[] = []
  for (const part of value.split(/[\s,;]+/)) {
    const address = part.trim().toLowerCase()
    if (!address || !addressPattern.test(address) || addresses.includes(address)) continue
    addresses.push(address)
  }
  if (addresses.length === 0) return { ok: false as const, reason: 'empty' as const }
  if (addresses.length > 5) return { ok: false as const, reason: 'limit' as const }
  return { ok: true as const, addresses }
}
