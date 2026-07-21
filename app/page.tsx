import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { ContentFeeds } from '@/components/content-feeds'
import { Mission } from '@/components/mission'
import { Differentiation } from '@/components/differentiation'
import { Services } from '@/components/services'
import { CouplesProcess } from '@/components/couples-process'
import { Courses } from '@/components/courses'
import { Testimonials } from '@/components/testimonials'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <ContentFeeds />
        <Mission />
        <Differentiation />
        <Services />
        <CouplesProcess />
        <Courses />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
