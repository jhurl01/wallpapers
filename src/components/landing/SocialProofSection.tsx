const quotes = [
  {
    text: "I used to dread following up on late payments. Now it just... happens.",
    attribution: 'Freelance designer',
  },
  {
    text: 'My clients started paying on time once they knew reminders were coming automatically.',
    attribution: 'Independent consultant',
  },
  {
    text: 'Worth every penny for the mental overhead it removes.',
    attribution: 'Web developer',
  },
]

const stats = [
  { value: '72%',    label: 'of invoices paid after the first reminder' },
  { value: '8 days', label: 'average reduction in payment time' },
  { value: '3 min',  label: 'to set up your first invoice' },
]

export default function SocialProofSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {quotes.map((q) => (
            <div key={q.attribution} className="border border-gray-200 rounded-md p-6 bg-white">
              <p className="font-serif text-base text-[#111111] leading-relaxed">
                &ldquo;{q.text}&rdquo;
              </p>
              <p className="text-xs text-gray-400 mt-4">{q.attribution}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center border-t border-gray-100 pt-10">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-serif text-3xl font-bold text-[#111111]">{s.value}</p>
              <p className="text-xs text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
