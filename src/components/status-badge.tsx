import type { InvoiceStatus } from '@/types'

const styles: Record<InvoiceStatus, string> = {
  upcoming: 'text-gray-500',
  overdue:  'text-red-600',
  paid:     'text-green-600',
}

const labels: Record<InvoiceStatus, string> = {
  upcoming: 'Upcoming',
  overdue:  'Overdue',
  paid:     'Paid',
}

export default function StatusBadge({ status }: { status: InvoiceStatus }) {
  return (
    <span className={`text-xs ${styles[status]}`}>
      {labels[status]}
    </span>
  )
}
