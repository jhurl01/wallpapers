import Link from 'next/link'

export default function FinalCTASection() {
  return (
    <section className="py-24 px-6 bg-[#111111]">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="font-serif text-4xl font-bold tracking-tight text-white max-w-lg mx-auto leading-tight">
          You did the work.
          <br />
          Make sure you get paid for it.
        </h2>
        <div className="mt-10 flex flex-col items-center gap-2">
          <Link
            href="/register"
            className="bg-white text-[#111111] px-6 py-3 rounded-md text-sm hover:opacity-90 transition-opacity"
          >
            Start Free
          </Link>
          <span className="text-xs text-gray-500">No credit card required</span>
        </div>
      </div>
    </section>
  )
}
