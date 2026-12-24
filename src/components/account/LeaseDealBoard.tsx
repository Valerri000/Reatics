'use client'

import { useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

import { brandButton, lineButton } from '@/lib/buttonStyles'
import {
  markLeaseFinal,
  orderScreening,
  recordDealDecision,
  saveSignedLease,
  sendSandboxLease,
  uploadCompletedLease,
} from '@/lib/leaseActions'
import { signedCopySaved } from '@/lib/docusignSandbox'
import {
  airLocked,
  airOpen,
  approvalAlready,
  approvalRecorded,
  declineAlready,
  declineRecorded,
  docusignOpen,
  leaseFeeHeld,
  leaseMarkedFinal,
  leasePdfSaved,
  screeningIdle,
  screeningOpen,
  screeningRecorded,
  sendWordingHeld,
  signLocked,
  siteDoesNotDecide,
} from '@/lib/leaseDeal'

type Board = {
  id: number
  title: string
  status: string
  decision: 'approved' | 'declined' | null
  leaseFinal: boolean
  envelopeId: string
  listingTitle: string
  packet: Record<string, string> | null
  screeningOrdered: boolean
  leaseUploaded: boolean
  tenantEmail: string
  ownerEmail: string
  signedSaved: boolean
  signedFileUrl: string
  canDecide: boolean
}

const lockedButton =
  'cursor-not-allowed border border-line bg-white text-ink opacity-60'

export function LeaseDealBoard({ board, senderEmail }: { board: Board; senderEmail: string }) {
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  const [ordering, setOrdering] = useState(false)
  const [deciding, setDeciding] = useState<'approved' | 'declined' | ''>('')
  const [ordered, setOrdered] = useState(board.screeningOrdered)
  const [decision, setDecision] = useState(board.decision)
  const [uploaded, setUploaded] = useState(board.leaseUploaded)
  const [leaseFinal, setLeaseFinal] = useState(board.leaseFinal)
  const [envelopeId, setEnvelopeId] = useState(board.envelopeId)
  const [signedSaved, setSignedSaved] = useState(board.signedSaved && board.status === 'signed')
  const [signedFileUrl, setSignedFileUrl] = useState(board.signedFileUrl)
  const [savingSigned, setSavingSigned] = useState(false)
  const [uploading, setUploading] = useState(false)
  const ownerEmail = board.ownerEmail || senderEmail
  const fileInput = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    setEnvelopeId(board.envelopeId)
    setSignedSaved(board.signedSaved && board.status === 'signed')
    setSignedFileUrl(board.signedFileUrl)
  }, [board.envelopeId, board.signedSaved, board.signedFileUrl, board.status])

  async function run(action: () => Promise<string>) {
    setPending(true)
    try {
      setMessage(await action())
    } catch {
      setMessage('That step could not be saved.')
    } finally {
      setPending(false)
      setOrdering(false)
      setDeciding('')
      setUploading(false)
      setSavingSigned(false)
    }
  }

  return (
    <section className="rounded-[2rem] border border-line bg-white p-8">
      <h2 className="m-0 text-2xl font-black text-ink">{board.listingTitle || board.title}</h2>
      <p className="m-0 mt-3 text-base text-slate">{siteDoesNotDecide}</p>
      {board.packet ? (
        <dl className="mt-6 grid gap-3">
          <Item label="Business" value={board.packet.businessName} />
          <Item label="Contact" value={board.packet.contactName} />
          <Item label="Email" value={board.packet.email} />
          <Item label="Phone" value={board.packet.phone} />
          <Item label="Owner or guarantor" value={board.packet.guarantorName} />
        </dl>
      ) : null}
      <p className="m-0 mt-6 text-base font-bold text-ink">
        Decision: {decision === 'approved' ? 'Approved' : decision === 'declined' ? 'Declined' : 'Waiting'}
      </p>
      {board.canDecide ? (
        <div className="mt-6 grid gap-3">
          <button
            type="button"
            disabled={pending || ordered || !screeningOpen(decision)}
            className={`inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-bold ${
              ordered && !ordering ? lockedButton : lineButton
            }`}
            onClick={() => {
              setOrdering(true)
              void run(async () => {
                const result = await orderScreening(board.id)
                if (result === screeningRecorded) setOrdered(true)
                return result
              })
            }}
          >
            {ordering ? 'Ordering screening...' : ordered ? 'Screening ordered' : 'Order screening'}
          </button>
          <p className="m-0 text-sm text-slate">{ordered ? screeningRecorded : screeningIdle}</p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={pending || Boolean(decision)}
              className={`inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-bold ${
                decision ? lockedButton : brandButton
              }`}
              onClick={() => {
                setDeciding('approved')
                void run(async () => {
                  const result = await recordDealDecision(board.id, 'approved')
                  if (result === approvalRecorded || result === approvalAlready) setDecision('approved')
                  if (result === declineAlready) setDecision('declined')
                  return result
                })
              }}
            >
              <span className={decision ? 'text-ink' : 'text-white'}>
                {deciding === 'approved' ? 'Approving...' : 'Approve'}
              </span>
            </button>
            <button
              type="button"
              disabled={pending || Boolean(decision)}
              className={`inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-bold ${
                decision ? lockedButton : lineButton
              }`}
              onClick={() => {
                setDeciding('declined')
                void run(async () => {
                  const result = await recordDealDecision(board.id, 'declined')
                  if (result === declineRecorded || result === declineAlready) setDecision('declined')
                  if (result === approvalAlready) setDecision('approved')
                  return result
                })
              }}
            >
              {deciding === 'declined' ? 'Declining...' : 'Decline'}
            </button>
          </div>
          {airOpen(decision) ? (
            <div>
              <input
                ref={fileInput}
                type="file"
                accept="application/pdf"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  event.target.value = ''
                  if (file) {
                    setUploading(true)
                    void run(async () => {
                      const result = await uploadCompletedLease(board.id, file)
                      if (result === leasePdfSaved) setUploaded(true)
                      return result
                    })
                  }
                }}
              />
              <button
                type="button"
                disabled={pending}
                className={`inline-flex h-12 w-full items-center justify-center rounded-lg px-6 text-base font-bold ${
                  pending ? lockedButton : `${lineButton} cursor-pointer`
                }`}
                onClick={() => fileInput.current?.click()}
              >
                {uploading ? 'Uploading lease PDF...' : uploaded ? 'Replace lease PDF' : 'Upload the completed lease PDF'}
              </button>
              {uploaded ? <p className="m-0 mt-2 text-sm text-slate">Lease PDF saved.</p> : null}
            </div>
          ) : (
            <p className="m-0 text-sm text-slate">{airLocked}</p>
          )}
          <button
            type="button"
            disabled={pending || !uploaded || leaseFinal}
            className={`inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-bold ${
              !uploaded || leaseFinal ? lockedButton : lineButton
            }`}
            onClick={() =>
              run(async () => {
                const result = await markLeaseFinal(board.id)
                if (result.includes(leaseMarkedFinal)) setLeaseFinal(true)
                return result
              })
            }
          >
            {leaseFinal ? 'Lease marked final' : 'Mark lease final'}
          </button>
          <p className="m-0 text-sm text-slate">{leaseFeeHeld}</p>
          {docusignOpen(leaseFinal) ? (
            <button
              type="button"
              disabled={pending}
              className={`inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-bold ${brandButton}`}
              onClick={() =>
                run(async () => {
                  const result = await sendSandboxLease(board.id)
                  const marker = 'Envelope: '
                  const index = result.lastIndexOf(marker)
                  if (index >= 0) {
                    setEnvelopeId(result.slice(index + marker.length).trim())
                    setSignedSaved(false)
                    setSignedFileUrl('')
                  }
                  return result
                })
              }
            >
              <span className="text-white">Send sandbox test</span>
            </button>
          ) : (
            <p className="m-0 text-sm text-slate">{signLocked}</p>
          )}
          {board.tenantEmail && ownerEmail ? (
            <p className="m-0 text-sm text-slate">
              Sandbox signing mail goes to {board.tenantEmail} and {ownerEmail}.
            </p>
          ) : null}
          <p className="m-0 text-sm text-slate">{sendWordingHeld}</p>
          {envelopeId ? <p className="m-0 text-sm text-slate">Envelope: {envelopeId}</p> : null}
          {envelopeId ? (
            <button
              type="button"
              disabled={pending || signedSaved}
              className={`inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-bold ${
                signedSaved ? lockedButton : lineButton
              }`}
              onClick={() => {
                setSavingSigned(true)
                void run(async () => {
                  const result = await saveSignedLease(board.id)
                  if (result === signedCopySaved) {
                    setSignedSaved(true)
                    router.refresh()
                  }
                  return result
                })
              }}
            >
              {savingSigned ? 'Saving signed copy...' : signedSaved ? 'Signed copy saved' : 'Save signed copy'}
            </button>
          ) : null}
          {signedSaved ? <p className="m-0 text-sm text-slate">Signed copy saved.</p> : null}
          {signedSaved && signedFileUrl ? (
            <a className="text-sm font-bold text-brand" href={signedFileUrl}>
              View signed copy
            </a>
          ) : null}
        </div>
      ) : signedSaved ? (
        <div className="mt-6 grid gap-3">
          <p className="m-0 text-sm text-slate">Signed copy saved.</p>
          {signedFileUrl ? (
            <a className="text-sm font-bold text-brand" href={signedFileUrl}>
              View signed copy
            </a>
          ) : null}
        </div>
      ) : null}
      {message ? <p className="m-0 mt-4 text-sm font-semibold text-ink">{message}</p> : null}
    </section>
  )
}

function Item({ label, value }: { label: string; value?: string }) {
  if (!value) return null
  return (
    <div>
      <dt className="m-0 text-[10px] font-black uppercase tracking-widest text-gray">{label}</dt>
      <dd className="m-0 mt-1 text-base font-bold text-ink">{value}</dd>
    </div>
  )
}
