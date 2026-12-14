export function securityNoteOmitsLegal(text: string) {
  return !text.includes('Terms') && !text.includes('Privacy')
}
