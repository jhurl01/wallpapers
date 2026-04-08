import Link from 'next/link'

const freeFeatures = [
  'Up to 3 active invoices',
  'Automated follow-up emails',
  'Invoice status tracking',
]

const proFeatures = [
  'Unlimited invoices',
  'AI tone control — Friendly, Professional, or Urgent',
  'Priority follow-up scheduling',
  'Everything in Free',
]

export default function PricingSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-[#111111] mb-3 text-center">
          Simple pricing
        </h2>
        <p className="text-gray-500 text-sm text-center mb-12">
          Try it free. Pay when it becomes part of how you get paid.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Free */}
          <div className="border border-gray-200 rounded-md p-6 bg-white flex flex-col">
            <div>
              <p className="text-sm font-medium text-[#111111]">Free</p>
              <p className="font-serif text-4xl font-bold text-[#111111] mt-2">$0</p>
              <p className="text-xs text-gray-400 mt-1">Forever free</p>
            </div>
            <ul className="mt-6 space-y-2 flex-1">
              {freeFeatures.map((f) => (
                <li key={f} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="text-gray-300 mt-0.5 shrink-0">—</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/register"
              className="mt-8 w-full text-center border border-gray-200 text-[#111111] px-4 py-2 rounded-md text-sm hover:border-gray-400 transition-colors"
            >
              Get started
            </Link>
          </div>

          {/* Pro */}
          <div className="border border-black rounded-md overflow-hidden flex flex-col bg-white">
            <div className="bg-black px-6 py-5">
              <p className="text-sm font-medium text-white">Pro</p>
              <p className="font-serif text-4xl font-bold text-white mt-2">$12</p>
              <p className="text-xs text-gray-400 mt-1">per month</p>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <ul className="space-y-2 flex-1">
                {proFeatures.map((f) => (
                  <li key={f} className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="text-[#111111] mt-0.5 shrink-0">—</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/register"
                className="mt-8 w-full text-center bg-black text-white px-4 py-2 rounded-md text-sm hover:opacity-90 transition-opacity"
              >
                Start with Pro
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
