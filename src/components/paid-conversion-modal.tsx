'use client'

import { useState } from 'react'

interface Props {
  onClose: () => void
}

export default function PaidConversionModal({ onClose }: Props) {
  const [loading, setLoading] = useState(false)

  async function handleUpgrade() {
    setLoading(true)
    const res = await fetch('/api/create-checkout-session', { method: 'POST' })
    if (!res.ok) {
      setLoading(false)
      return
    }
    const { url } = await res.json()
    window.location.href = url
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-lg border border-gray-200 p-8 max-w-sm w-full">
        <h2 className="font-serif text-xl font-bold text-[#111111]">
          This invoice was followed up automatically
        </h2>
        <p className="text-sm text-gray-500 mt-3">
          Timed follow-up emails were sent on your behalf to get this invoice paid.
          Upgrade to keep this running for all your clients — unlimited invoices,
          automatic follow-ups.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={handleUpgrade}
            disabled={loading}
            className="bg-black text-white px-4 py-2 rounded-md text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex-1"
          >
            {loading ? 'Redirecting…' : 'Upgrade'}
          </button>
          <button
            onClick={onClose}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  )
}
