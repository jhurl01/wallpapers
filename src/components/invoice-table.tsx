'use client'

import { format } from 'date-fns'
import type { Invoice, UserPlan } from '@/types'
import StatusBadge from './status-badge'
import MarkPaidButton from './mark-paid-button'

interface Props {
  invoices: Invoice[]
  userPlan: UserPlan
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export default function InvoiceTable({ invoices, userPlan }: Props) {
  return (
    <div className="divide-y divide-gray-200">
      {invoices.map(invoice => (
        <div key={invoice.id} className="flex items-center justify-between py-5">
          <div>
            <div className="font-serif text-base font-medium text-[#111111]">
              {invoice.client_name}
            </div>
            <div className="text-sm text-gray-500 mt-0.5">
              Due {format(new Date(invoice.due_date + 'T00:00:00'), 'MMMM d')}
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-right">
              <div className="font-serif text-xl font-bold text-[#111111]">
                {formatCurrency(invoice.amount)}
              </div>
              <StatusBadge status={invoice.status} />
            </div>
            {invoice.status !== 'paid' && (
              <MarkPaidButton
                invoiceId={invoice.id}
                userPlan={userPlan}
                hadFollowUps={invoice.sent_offsets.length > 0}
              />
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
