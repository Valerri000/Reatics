import { publishErrors, publishMessage } from '@/lib/publish'

export const cityPublishMessage = publishMessage

export function cityPublishErrors(record: Record<string, unknown>) {
  return publishErrors(record, 'title', 'content')
}
