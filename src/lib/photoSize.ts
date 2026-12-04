const photoSizeLimit = 10 * 1024 * 1024

export function photoSizeMessage(size: number) {
  if (size > photoSizeLimit) return 'The photo must be 10 MB or smaller.'
  return ''
}
