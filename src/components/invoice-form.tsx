'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import UpgradeModal from './upgrade-modal'

export default function InvoiceForm() {
  const router = useRouter()
  const [form, setForm] = useState({
    client_name: '',
    client_email: '',
    amount: '',
    due_date: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  function update(field: string, value: string) {
    setForm(f => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const res = await fetch('/api/invoices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_name: form.client_name,
        client_email: form.client_email,
        amount: parseFloat(form.amount),
        due_date: form.due_date,
      }),
    })

    if (!res.ok) {
      const data = await res.json().catch(() => ({}))

      if (res.status === 403 && data.error === 'INVOICE_LIMIT_REACHED') {
        setLoading(false)
        setShowUpgradeModal(true)
        return
      }

      setError(data.message ?? data.error ?? 'Failed to create invoice. Please try again.')
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <>
      {showUpgradeModal && <UpgradeModal onClose={() => setShowUpgradeModal(false)} />}

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="border border-red-200 text-red-700 rounded-md px-4 py-3 text-sm bg-red-50">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm text-gray-600 mb-1.5" htmlFor="client_name">
            Client name
          </label>
          <input
            id="client_name"
            type="text"
            required
            placeholder="Acme Corp"
            value={form.client_name}
            onChange={e => update('client_name', e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-1 focus:ring-black"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1.5" htmlFor="client_email">
            Client email
          </label>
          <input
            id="client_email"
            type="email"
            required
            placeholder="billing@acme.com"
            value={form.client_email}
            onChange={e => update('client_email', e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-1 focus:ring-black"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1.5" htmlFor="amount">
            Amount (USD)
          </label>
          <input
            id="amount"
            type="number"
            required
            min="0.01"
            step="0.01"
            placeholder="1500.00"
            value={form.amount}
            onChange={e => update('amount', e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-1 focus:ring-black"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1.5" htmlFor="due_date">
            Due date
          </label>
          <input
            id="due_date"
            type="date"
            required
            value={form.due_date}
            onChange={e => update('due_date', e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-1 focus:ring-black"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white px-4 py-2 rounded-md text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Creating…' : 'Create invoice'}
        </button>
      </form>
    </>
  )
}
