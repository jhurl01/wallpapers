import Link from 'next/link'
import InvoiceForm from '@/components/invoice-form'

export default function NewInvoicePage() {
  return (
    <div className="max-w-lg">
      <div className="mb-8">
        <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">
          ← Back to invoices
        </Link>
        <h1 className="text-2xl font-bold mt-3">New Invoice</h1>
      </div>
      <InvoiceForm />
    </div>
  )
}
