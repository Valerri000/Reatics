import { describe, expect, it } from 'vitest'

import { Alerts } from '@/collections/Alerts'

describe('alerts collection', () => {
  it('stores the alert on the saved search name', () => {
    expect(Alerts.slug).toBe('alerts')
    const names = Alerts.fields.map((field) => ('name' in field ? field.name : ''))
    expect(names).toEqual(['name', 'user', 'search', 'cadence', 'months', 'endsOn', 'lastSentAt'])
  })
})
