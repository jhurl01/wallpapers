import Link from 'next/link'

export default function LandingHeader() {
  return (
    <header className="bg-[#FAFAF9] border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-serif text-lg tracking-tight text-[#111111]">InvoiceFollowup</span>
        <Link href="/login" className="text-sm text-gray-500 hover:text-[#111111] transition-colors">
          Sign In
        </Link>
      </div>
    </header>
  )
}
