'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function MarkPaidButton({ invoiceId }: { invoiceId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    await fetch(`/api/invoices/${invoiceId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'paid' }),
    })
    router.refresh()
    setLoading(false)
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="text-xs text-green-700 border border-green-300 bg-green-50 rounded-md px-2.5 py-1 hover:bg-green-100 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {loading ? 'Saving…' : 'Mark paid'}
    </button>
  )
}
