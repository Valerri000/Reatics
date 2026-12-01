'use server'

import { headers as getHeaders } from 'next/headers'
import { getPayload } from 'payload'

import { brokerName, profileUpdate } from '@/lib/brokerProfile'
import { dashboardCopy } from '@/lib/dashboardCopy'
import config from '@/payload.config'

async function member() {
  const headers = await getHeaders()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers })
  return { payload, user }
}

export async function saveBrokerProfile(formData: FormData) {
  const { payload, user } = await member()
  if (!user) return { ok: false as const, message: dashboardCopy.signIn }
  const firstName = String(formData.get('firstName') || '')
  const lastName = String(formData.get('lastName') || '')
  const data: Record<string, string | number> = {
    ...profileUpdate({
      role: user.role,
      firstName,
      lastName,
      title: String(formData.get('title') || ''),
      bio: String(formData.get('bio') || ''),
      officePhone: String(formData.get('officePhone') || ''),
      mobilePhone: String(formData.get('mobilePhone') || ''),
      company: String(formData.get('company') || ''),
      dreNumber: String(formData.get('dreNumber') || ''),
      markets: String(formData.get('markets') || ''),
      propertyTypes: String(formData.get('propertyTypes') || ''),
    }),
  }
  const file = formData.get('photo')
  if (file instanceof File && file.size > 0) {
    const bytes = Buffer.from(await file.arrayBuffer())
    const media = await payload.create({
      collection: 'media',
      overrideAccess: true,
      data: { alt: brokerName({ firstName, lastName }) || 'Broker photo' },
      file: {
        data: bytes,
        mimetype: file.type || 'application/octet-stream',
        name: file.name || 'photo',
        size: bytes.length,
      },
    })
    data.photo = media.id
  }
  await payload.update({
    collection: 'users',
    id: user.id,
    overrideAccess: true,
    data,
  })
  return { ok: true as const, message: 'Profile saved.' }
}
