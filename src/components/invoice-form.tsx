'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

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
      setError(data.error ?? 'Failed to create invoice. Please try again.')
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-2 text-sm">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="client_name">
          Client name
        </label>
        <input
          id="client_name"
          type="text"
          required
          placeholder="Acme Corp"
          value={form.client_name}
          onChange={e => update('client_name', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="client_email">
          Client email
        </label>
        <input
          id="client_email"
          type="email"
          required
          placeholder="billing@acme.com"
          value={form.client_email}
          onChange={e => update('client_email', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="amount">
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
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="due_date">
          Due date
        </label>
        <input
          id="due_date"
          type="date"
          required
          value={form.due_date}
          onChange={e => update('due_date', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Creating…' : 'Create invoice'}
      </button>
    </form>
  )
}
