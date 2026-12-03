export const stripeTestCard = '4242424242424242'

export function reviewCardDigits(number: string) {
  return number.replace(/\D/g, '')
}

export function reviewCardAllowed(number: string) {
  return reviewCardDigits(number) === stripeTestCard
}

export function reviewCardLive(number: string) {
  const digits = reviewCardDigits(number)
  return digits.length >= 12 && digits !== stripeTestCard
}

export function reviewStoresCard() {
  return false
}
