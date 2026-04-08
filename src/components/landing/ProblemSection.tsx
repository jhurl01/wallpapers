const painPoints = [
  {
    title: 'Chasing clients is awkward',
    body: "You shouldn't have to beg for money you earned. But sending that third reminder email feels embarrassing.",
  },
  {
    title: 'Invoices slip through the cracks',
    body: "You're busy with actual work. Following up on payments gets pushed to 'later' — which never comes.",
  },
  {
    title: 'Late payments hurt your cash flow',
    body: 'One overdue invoice can delay everything. You need money in, not more emails to write.',
  },
]

export default function ProblemSection() {
  return (
    <section className="py-20 px-6 bg-[#111111]">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-white max-w-xl leading-tight">
          You did the work. But getting paid? That&apos;s another job.
        </h2>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {painPoints.map((point) => (
            <div key={point.title}>
              <p className="text-sm font-medium text-gray-300">{point.title}</p>
              <p className="text-sm text-gray-500 mt-1.5">{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
