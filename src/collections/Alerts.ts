import type { Access, CollectionConfig } from 'payload'

import { recordDelete } from '@/lib/audit'

const ownRows: Access = ({ req: { user } }) => {
  if (!user) return false
  return { user: { equals: user.id } }
}

export const Alerts: CollectionConfig = {
  slug: 'alerts',
  labels: {
    singular: 'Alert',
    plural: 'Alerts',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'cadence', 'months', 'user'],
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
    {
      name: 'cadence',
      type: 'select',
      required: true,
      options: [
        { label: 'Daily', value: 'daily' },
        { label: 'Weekly', value: 'weekly' },
        { label: 'Monthly', value: 'monthly' },
      ],
    },
    { name: 'months', type: 'number', required: true },
    { name: 'endsOn', type: 'date', required: true },
    { name: 'lastSentAt', type: 'date' },
  ],
}
