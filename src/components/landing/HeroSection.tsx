import Link from 'next/link'

const mockInvoices = [
  { client: 'Acme Corp',     due: 'April 10', amount: '$3,200.00', status: 'Overdue'  },
  { client: 'Bright Studio', due: 'April 15', amount: '$1,800.00', status: 'Upcoming' },
  { client: 'Nord Agency',   due: 'March 28', amount: '$950.00',   status: 'Paid'     },
]

const statusClass: Record<string, string> = {
  Overdue:  'text-red-600',
  Upcoming: 'text-gray-500',
  Paid:     'text-green-600',
}

export default function HeroSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="font-serif text-5xl font-bold tracking-tight text-[#111111] max-w-2xl mx-auto leading-tight">
          Get paid without awkward follow-ups.
        </h1>
        <p className="text-gray-500 text-lg mt-5 max-w-md mx-auto">
          Automatically remind clients until they pay — so you don&apos;t have to.
        </p>
        <div className="mt-8 flex flex-col items-center gap-2">
          <Link
            href="/register"
            className="bg-black text-white px-6 py-3 rounded-md text-sm hover:opacity-90 transition-opacity"
          >
            Get Started Free
          </Link>
          <span className="text-xs text-gray-400">No credit card required</span>
        </div>

        {/* Mock UI preview */}
        <div className="mt-14 max-w-xl mx-auto border border-gray-200 rounded-md bg-white overflow-hidden shadow-sm">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <span className="font-serif text-sm font-medium text-[#111111]">Invoices</span>
            <span className="text-xs text-gray-400">2 upcoming · 1 overdue</span>
          </div>
          {mockInvoices.map((row) => (
            <div
              key={row.client}
              className="px-5 py-4 border-b border-gray-100 last:border-0 flex items-center justify-between"
            >
              <div className="text-left">
                <div className="font-serif text-sm font-medium text-[#111111]">{row.client}</div>
                <div className="text-xs text-gray-400 mt-0.5">Due {row.due}</div>
              </div>
              <div className="text-right">
                <div className="font-serif text-base font-bold text-[#111111]">{row.amount}</div>
                <span className={`text-xs ${statusClass[row.status]}`}>{row.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
