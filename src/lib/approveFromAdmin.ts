'use server'

import { redirect } from 'next/navigation'

import { workListing } from '@/lib/staffActions'

export async function approveFromAdmin(id: number) {
  await workListing(id, 'approve')
  redirect('/admin/listing-queue')
}
