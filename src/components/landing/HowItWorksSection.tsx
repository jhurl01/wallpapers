const steps = [
  {
    title: 'Add your invoice',
    body: 'Enter the client, amount, and due date. Takes 30 seconds.',
  },
  {
    title: 'We follow up automatically',
    body: 'Polite reminders go out at the right time — no action needed from you.',
  },
  {
    title: 'You get paid',
    body: "Clients pay. You mark it done. That's it.",
  },
]

export default function HowItWorksSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-[#111111] mb-14">
          How it works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {steps.map((step, i) => (
            <div key={step.title}>
              <span className="font-serif text-6xl font-bold text-gray-100 select-none leading-none">
                {i + 1}
              </span>
              <h3 className="font-serif text-lg font-bold text-[#111111] mt-3">{step.title}</h3>
              <p className="text-sm text-gray-500 mt-1.5">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
