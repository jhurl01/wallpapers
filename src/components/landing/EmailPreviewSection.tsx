export default function EmailPreviewSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-xl mx-auto">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-6 text-center">
            Example follow-up email
          </p>
          <div className="border border-gray-200 rounded-md bg-white p-8">
            {/* Email metadata */}
            <div className="border-b border-gray-100 pb-5 mb-6 space-y-1.5">
              <div className="flex gap-3 text-sm">
                <span className="text-gray-400 w-10 shrink-0">From</span>
                <span className="text-[#111111]">you@yourcompany.com</span>
              </div>
              <div className="flex gap-3 text-sm">
                <span className="text-gray-400 w-10 shrink-0">To</span>
                <span className="text-[#111111]">billing@acmecorp.com</span>
              </div>
              <div className="flex gap-3 text-sm">
                <span className="text-gray-400 w-10 shrink-0">Re</span>
                <span className="text-[#111111]">Invoice #1042 — $3,200.00</span>
              </div>
            </div>
            {/* Email body */}
            <div className="font-serif text-[#111111] space-y-4 text-base leading-relaxed">
              <p>Hi Sarah,</p>
              <p>
                I wanted to follow up on Invoice #1042 for $3,200.00, which was due on April 1st.
                If there&apos;s anything you need from me to process this — a different format, a
                PO number — just let me know.
              </p>
              <p>
                Otherwise, I&apos;d appreciate payment by end of this week. I&apos;ve attached the
                original invoice for reference.
              </p>
              <p>
                Thanks,
                <br />
                Alex
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-400 text-center mt-4">
            Sent automatically, 7 days after the due date
          </p>
        </div>
      </div>
    </section>
  )
}
