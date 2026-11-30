import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { AuditLog } from '@/collections/AuditLog'
import { Billing } from '@/collections/Billing'
import { Cities } from '@/collections/Cities'
import { ContactMessages } from '@/collections/ContactMessages'
import { Glossary } from '@/collections/Glossary'
import { Listings } from '@/collections/Listings'
import { Alerts } from '@/collections/Alerts'
import { FavoriteFolders } from '@/collections/FavoriteFolders'
import { Favorites } from '@/collections/Favorites'
import { SavedSearches } from '@/collections/SavedSearches'
import { SearchMessages } from '@/collections/SearchMessages'
import { Mailbox } from '@/collections/Mailbox'
import { Media } from '@/collections/Media'
import { Pages } from '@/collections/Pages'
import { Posts } from '@/collections/Posts'
import { PropertyTypes } from '@/collections/PropertyTypes'
import { Redirects } from '@/collections/Redirects'
import { Subscriptions } from '@/collections/Subscriptions'
import { Users } from '@/collections/Users'
import {
  adminRoles,
  entities,
  heldBack,
  inquiryExcluded,
  inquiryFields,
  phase2Tables,
  productRoles,
  redirectFields,
  redirectStatusCode,
  relationships,
  seoFields,
} from '@/lib/diagram'

const present = [
  Users,
  Pages,
  Posts,
  Glossary,
  Cities,
  PropertyTypes,
  Listings,
  Media,
  Billing,
  Subscriptions,
  Mailbox,
  FavoriteFolders,
  Favorites,
  SavedSearches,
  Alerts,
  SearchMessages,
  Redirects,
  ContactMessages,
  AuditLog,
]

function options(name: string) {
  const field = Users.fields.find((item) => 'name' in item && item.name === name)
  if (!field || !('options' in field) || !Array.isArray(field.options)) {
    throw new Error(`missing ${name}`)
  }
  return field.options.map((option) => (typeof option === 'string' ? option : option.value))
}

describe('entity diagram', () => {
  it('matches the collections that already exist', () => {
    const names = present.map((collection) => collection.slug)
    const drawn = entities
      .filter((entity) => entity.status === 'present' && entity.storage === 'table')
      .map((entity) => entity.name)
    expect([...drawn].sort()).toEqual([...names].sort())
    expect(entities.find((entity) => entity.name === 'seo')).toMatchObject({
      storage: 'fields',
      status: 'present',
    })
    expect(entities.find((entity) => entity.name === 'inquiries')?.status).toBe('planned')
    expect(names).not.toContain('inquiries')
    expect(names).not.toContain('seo')
  })

  it('uses the role values already stored on users', () => {
    expect(options('role')).toEqual(productRoles.map((role) => role.value))
    expect(options('adminRole')).toEqual(adminRoles.map((role) => role.value))
    expect(adminRoles.every((role) => role.field === 'adminRole')).toBe(true)
  })

  it('keeps SEO, redirects, and inquiries on the reviewed names', () => {
    const seo = entities.find((entity) => entity.name === 'seo')
    expect(seo).toMatchObject({
      storage: 'fields',
      on: ['pages', 'listings', 'posts', 'glossary', 'cities', 'property-types'],
    })
    expect([...seoFields]).toEqual([
      'slug',
      'pageTitle',
      'metaDescription',
      'robots',
      'canonicalUrl',
      'h1',
      'imageAlt',
      'socialTitle',
      'socialDescription',
      'sitemap',
    ])
    expect([...redirectFields]).toEqual(['fromPath', 'toPath', 'statusCode'])
    expect(redirectStatusCode).toBe(301)
    expect([...inquiryFields]).toEqual(['name', 'email', 'message', 'listing'])
    expect(
      inquiryFields.some((field) => (inquiryExcluded as readonly string[]).includes(field)),
    ).toBe(false)
  })

  it('does not draw the later tables', () => {
    const drawn = entities.map((entity) => entity.name)
    for (const name of heldBack) {
      expect(drawn).not.toContain(name)
    }
  })

  it('marks the Phase 2 tables empty', () => {
    const drawn = entities.map((entity) => entity.name)
    for (const name of phase2Tables) {
      expect(entities.find((entity) => entity.name === name)).toMatchObject({
        storage: 'table',
        status: 'empty',
      })
      expect(heldBack as readonly string[]).not.toContain(name)
    }
    const present = entities
      .filter((entity) => entity.status === 'present' && entity.storage === 'table')
      .map((entity) => entity.name)
    for (const name of phase2Tables) {
      expect(present).not.toContain(name)
      expect(drawn).toContain(name)
    }
  })

  it('matches the committed diagram', () => {
    const diagram = readFileSync('docs/entity-diagram.md', 'utf8')
    for (const entity of entities) {
      expect(diagram).toContain(entity.name)
    }
    for (const link of relationships) {
      expect(diagram).toContain(link.label)
    }
    for (const name of heldBack) {
      expect(diagram).toContain(name)
    }
    for (const field of seoFields) {
      expect(diagram).toContain(field)
    }
  })
})
