import type { InvoiceStatus } from '@/types'

const styles: Record<InvoiceStatus, string> = {
  upcoming: 'bg-blue-100 text-blue-800',
  overdue:  'bg-red-100 text-red-800',
  paid:     'bg-green-100 text-green-800',
}

const labels: Record<InvoiceStatus, string> = {
  upcoming: 'Upcoming',
  overdue:  'Overdue',
  paid:     'Paid',
}

export default function StatusBadge({ status }: { status: InvoiceStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      {labels[status]}
    </span>
  )
}
