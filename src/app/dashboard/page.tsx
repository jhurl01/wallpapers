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
      <div className="flex items-start justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
          <p className="text-sm text-gray-500 mt-1.5">
            {upcoming} upcoming &middot; {overdue} overdue &middot; {paid} paid
          </p>
        </div>
        <Link
          href="/dashboard/new"
          className="bg-black text-white px-4 py-2 rounded-md text-sm hover:opacity-90 transition-opacity"
        >
          New Invoice
        </Link>
      </div>

      {rows.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-gray-500 text-sm">No invoices yet.</p>
          <Link href="/dashboard/new" className="text-sm text-[#111111] underline mt-2 inline-block">
            Create your first invoice
          </Link>
        </div>
      ) : (
        <InvoiceTable invoices={rows} />
      )}
    </div>
  )
}
