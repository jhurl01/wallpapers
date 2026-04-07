'use client'

import { useState } from 'react'

interface Props {
  onClose: () => void
}

export default function UpgradeModal({ onClose }: Props) {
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
    // Don't reset loading — page is navigating away.
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-lg border border-gray-200 p-8 max-w-sm w-full">
        <h2 className="font-serif text-xl font-bold text-[#111111]">
          You&apos;ve reached your free limit
        </h2>
        <p className="text-sm text-gray-500 mt-3">
          You can track up to 3 active invoices for free. Upgrade to Pro to keep all your
          follow-ups running automatically — for all your clients.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={handleUpgrade}
            disabled={loading}
            className="bg-black text-white px-4 py-2 rounded-md text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex-1"
          >
            {loading ? 'Redirecting…' : 'Upgrade – Keep Getting Paid'}
          </button>
          <button
            onClick={onClose}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  )
}
