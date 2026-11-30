import type { Access, CollectionConfig } from 'payload'

import { recordDelete } from '@/lib/audit'

const ownRows: Access = ({ req: { user } }) => {
  if (!user) return false
  return { user: { equals: user.id } }
}

export const SavedSearches: CollectionConfig = {
  slug: 'saved-searches',
  labels: {
    singular: 'Saved search',
    plural: 'Saved searches',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'place', 'user'],
  },
  access: {
    read: ownRows,
    create: ({ req: { user } }) => Boolean(user),
    update: ownRows,
    delete: ownRows,
  },
  hooks: {
    beforeChange: [
      ({ data, req }) => {
        if (!req.user) return data
        return { ...data, user: req.user.id }
      },
    ],
    afterDelete: [recordDelete],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'user', type: 'relationship', relationTo: 'users', required: true },
    { name: 'place', type: 'text' },
    { name: 'kind', type: 'text' },
    { name: 'propertyType', type: 'text' },
    { name: 'priceMin', type: 'text' },
    { name: 'priceMax', type: 'text' },
    { name: 'squareFootageMin', type: 'text' },
    { name: 'squareFootageMax', type: 'text' },
    { name: 'keywords', type: 'text' },
  ],
}
