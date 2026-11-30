export function sharedSearchName(value: string) {
  return value.trim().replace(/\s+/g, ' ').slice(0, 80)
}
