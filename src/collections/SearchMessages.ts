import type { Access, CollectionConfig } from 'payload'

import { recordDelete } from '@/lib/audit'

const ownRows: Access = ({ req: { user } }) => {
  if (!user) return false
  return { user: { equals: user.id } }
}

export const SearchMessages: CollectionConfig = {
  slug: 'search-messages',
  labels: {
    singular: 'Search message',
    plural: 'Search messages',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'toAddress', 'status', 'user'],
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
    { name: 'search', type: 'relationship', relationTo: 'saved-searches', required: true },
    { name: 'toAddress', type: 'email', required: true },
    { name: 'body', type: 'textarea', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'stored',
      options: [
        { label: 'Stored', value: 'stored' },
        { label: 'Sent', value: 'sent' },
      ],
    },
  ],
}
