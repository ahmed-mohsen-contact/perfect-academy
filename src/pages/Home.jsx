import site from '../config/site'
import { homeSchema, faqSchema } from '../lib/schema'
import { faqs } from '../content/faq'
import { Seo } from '../components/ui/Seo'
import { Hero } from '../components/sections/Hero'
import { Stages } from '../components/sections/Stages'
import { Services } from '../components/sections/Services'
import { SpecialSupport } from '../components/sections/SpecialSupport'
import { WhyUs } from '../components/sections/WhyUs'
import { HowToRegister } from '../components/sections/HowToRegister'
import { FaqSection } from '../components/sections/FaqSection'
import { FinalCta } from '../components/sections/FinalCta'

export function Home() {
  return (
    <>
      <Seo
        path="/"
        title={site.tagline}
        description={site.seoDescription}
        jsonLd={[homeSchema(), faqSchema(faqs)]}
      />
      <Hero />
      <Stages />
      <Services />
      <SpecialSupport />
      <WhyUs />
      <HowToRegister />
      <FaqSection />
      <FinalCta />
    </>
  )
}

export default Home
