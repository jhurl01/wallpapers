'use client'

import { format } from 'date-fns'
import type { Invoice } from '@/types'
import StatusBadge from './status-badge'
import MarkPaidButton from './mark-paid-button'

interface Props {
  invoices: Invoice[]
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export default function InvoiceTable({ invoices }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="text-left px-4 py-3 font-medium text-gray-600">Client</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Amount</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Due Date</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {invoices.map(invoice => (
            <tr key={invoice.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3">
                <div className="font-medium text-gray-900">{invoice.client_name}</div>
                <div className="text-gray-400 text-xs">{invoice.client_email}</div>
              </td>
              <td className="px-4 py-3 font-medium">{formatCurrency(invoice.amount)}</td>
              <td className="px-4 py-3 text-gray-600">
                {format(new Date(invoice.due_date + 'T00:00:00'), 'MMM d, yyyy')}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={invoice.status} />
              </td>
              <td className="px-4 py-3">
                {invoice.status !== 'paid' && (
                  <MarkPaidButton invoiceId={invoice.id} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
