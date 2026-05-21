import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/sections/Hero'
import { SocialProof } from '@/components/sections/SocialProof'
import { Features } from '@/components/sections/Features'
import { Demo } from '@/components/sections/Demo'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Industries } from '@/components/sections/Industries'
import { Metrics } from '@/components/sections/Metrics'
import { Testimonials } from '@/components/sections/Testimonials'
import { Pricing } from '@/components/sections/Pricing'
import { FAQ } from '@/components/sections/FAQ'
import { CTA } from '@/components/sections/CTA'
import { Footer } from '@/components/Footer'

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <SocialProof />
        <Features />
        <Demo />
        <HowItWorks />
        <Industries />
        <Metrics />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  )
}
