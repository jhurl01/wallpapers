const outcomes = [
  {
    title: 'Get paid faster',
    body: 'Automated reminders go out at 3, 7, and 14 days past due — before clients forget.',
  },
  {
    title: 'Reduce stress',
    body: "No more mentally tracking who owes you what. It's all handled.",
  },
  {
    title: 'Never forget again',
    body: "InvoiceFollowup runs in the background. Your invoices don't fall through the cracks.",
  },
]

export default function ValueSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-[#111111] mb-12 text-center">
          What you get
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {outcomes.map((outcome) => (
            <div key={outcome.title} className="border border-gray-200 rounded-md p-6 bg-white">
              <h3 className="font-serif text-lg font-bold text-[#111111]">{outcome.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{outcome.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
