import { SiteHeader } from '@/components/site-header'
import { HeroFunnel } from '@/components/hero-funnel'
import { ServiceGrid } from '@/components/service-grid'
import { FaqSection } from '@/components/faq-section'
import { SiteFooter } from '@/components/site-footer'
import { StructuredData } from '@/components/structured-data'

export default function Home() {
  return (
    <>
      <StructuredData />
      <SiteHeader />
      <main>
        <HeroFunnel />
        <ServiceGrid />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  )
}
