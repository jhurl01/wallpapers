import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import InvoiceTable from '@/components/invoice-table'
import type { Invoice } from '@/types'

export const revalidate = 0

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: invoices, error } = await supabase
    .from('invoices')
    .select('*')
    .order('due_date', { ascending: true })

  if (error) {
    console.error('Failed to fetch invoices:', error)
  }

  const rows = (invoices ?? []) as Invoice[]

  const upcoming = rows.filter(i => i.status === 'upcoming').length
  const overdue = rows.filter(i => i.status === 'overdue').length
  const paid = rows.filter(i => i.status === 'paid').length

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold">Invoices</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {upcoming} upcoming &middot; {overdue} overdue &middot; {paid} paid
          </p>
        </div>
        <Link
          href="/dashboard/new"
          className="bg-blue-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-700"
        >
          + New Invoice
        </Link>
      </div>

      {rows.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <p className="text-gray-500 text-sm">No invoices yet.</p>
          <Link href="/dashboard/new" className="text-blue-600 text-sm hover:underline mt-2 inline-block">
            Create your first invoice
          </Link>
        </div>
      ) : (
        <InvoiceTable invoices={rows} />
      )}
    </div>
  )
}
