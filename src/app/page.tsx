import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import LandingHeader from '@/components/landing/LandingHeader'
import HeroSection from '@/components/landing/HeroSection'
import ProblemSection from '@/components/landing/ProblemSection'
import HowItWorksSection from '@/components/landing/HowItWorksSection'
import ValueSection from '@/components/landing/ValueSection'
import EmailPreviewSection from '@/components/landing/EmailPreviewSection'
import PricingSection from '@/components/landing/PricingSection'
import SocialProofSection from '@/components/landing/SocialProofSection'
import FinalCTASection from '@/components/landing/FinalCTASection'

export default async function RootPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (user) redirect('/dashboard')

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <LandingHeader />
      <main>
        <HeroSection />
        <ProblemSection />
        <HowItWorksSection />
        <ValueSection />
        <EmailPreviewSection />
        <PricingSection />
        <SocialProofSection />
        <FinalCTASection />
      </main>
    </div>
  )
}
