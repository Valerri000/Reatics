const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function newsletterAddress(email: string) {
  return email.trim().toLowerCase()
}

export function newsletterError(email: string) {
  const address = newsletterAddress(email)
  if (!address) return 'Enter your email address.'
  if (!emailPattern.test(address)) return 'Enter a valid email address.'
  return ''
}
