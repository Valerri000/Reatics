export function passwordStorage() {
  return 'hash' as const
}

export function passwordPlaintextStored() {
  return false
}
