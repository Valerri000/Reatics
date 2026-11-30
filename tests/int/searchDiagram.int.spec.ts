import { describe, expect, it } from 'vitest'

import { entities, heldBack, relationships } from '@/lib/diagram'

describe('search diagram', () => {
  it('draws saved searches and alerts', () => {
    expect(heldBack as readonly string[]).not.toContain('saved-searches')
    expect(heldBack as readonly string[]).not.toContain('alerts')
    expect(entities.find((entity) => entity.name === 'saved-searches')).toMatchObject({ status: 'present' })
    expect(entities.find((entity) => entity.name === 'alerts')).toMatchObject({ status: 'present' })
    expect(entities.find((entity) => entity.name === 'search-messages')).toMatchObject({ status: 'present' })
    expect(relationships).toContainEqual({ from: 'users', to: 'saved-searches', label: 'keeps' })
    expect(relationships).toContainEqual({ from: 'saved-searches', to: 'alerts', label: 'watches' })
    expect(relationships).toContainEqual({ from: 'users', to: 'search-messages', label: 'writes' })
  })
})
