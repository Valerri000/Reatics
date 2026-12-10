import type { CollectionConfig } from 'payload'

import { recordDelete } from '@/lib/audit'
import { canEditPages } from '@/lib/roles'

export const NewsletterSignups: CollectionConfig = {
  slug: 'newsletter-signups',
  labels: {
    singular: 'Newsletter signup',
    plural: 'Newsletter signups',
  },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'createdAt'],
  },
  access: {
    admin: ({ req: { user } }) => canEditPages(user),
    read: ({ req: { user } }) => canEditPages(user),
    create: () => true,
    update: () => false,
    delete: ({ req: { user } }) => canEditPages(user),
  },
  hooks: {
    afterDelete: [recordDelete],
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
    },
  ],
}
