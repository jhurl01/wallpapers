'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import PaidConversionModal from './paid-conversion-modal'
import type { UserPlan } from '@/types'

interface Props {
  invoiceId: string
  userPlan: UserPlan
  hadFollowUps: boolean
}

export default function MarkPaidButton({ invoiceId, userPlan, hadFollowUps }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)

  async function handleClick() {
    setLoading(true)
    const res = await fetch(`/api/invoices/${invoiceId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'paid' }),
    })
    setLoading(false)

    if (!res.ok) return

    // Show the conversion nudge only for free users who actually received follow-ups.
    // If no follow-ups were sent, the value prop hasn't been demonstrated yet.
    if (userPlan === 'free' && hadFollowUps) {
      setShowModal(true)
    } else {
      router.refresh()
    }
  }

  function handleModalClose() {
    setShowModal(false)
    router.refresh()
  }

  return (
    <>
      <button
        onClick={handleClick}
        disabled={loading}
        className="text-xs text-gray-400 border border-gray-200 rounded-md px-2.5 py-1 hover:text-gray-700 hover:border-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Saving…' : 'Mark paid'}
      </button>
      {showModal && <PaidConversionModal onClose={handleModalClose} />}
    </>
  )
}
