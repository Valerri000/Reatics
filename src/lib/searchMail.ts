export function searchMessageRecord(input: { name: string; address: string; path: string; connected: boolean }) {
  return {
    name: input.name,
    toAddress: input.address,
    body: input.path,
    status: 'stored' as const,
    sent: false,
    waiting: input.connected ? false : true,
  }
}
