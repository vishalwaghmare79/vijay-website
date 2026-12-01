import type { Metadata } from 'next'
import { ArrowRight, Compass, Handshake, MapPinned, PackageCheck, Target, Wrench } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { whatsappHref } from '@/components/site-data'

export const metadata: Metadata = {
  title: 'About Us | Balaji Enterprises',
  description: 'Learn about Balaji Enterprises, an industrial products and engineering supplies business led by Vijay Manjule and serving industry since 2005.',
}

const principles = [
  { icon: Compass, title: 'Business philosophy', text: 'Reliable supply starts with understanding the application and helping customers find the right product.' },
  { icon: Wrench, title: 'Product expertise', text: 'A practical product range across lubricants, pumps, valves, pneumatic products, meters, fittings and hardware.' },
  { icon: Handshake, title: 'Customer commitment', text: 'We listen carefully, communicate clearly and respond to requirements with care.' },
  { icon: MapPinned, title: 'Serving Maharashtra', text: 'Based in Pune and supporting industrial requirements across Maharashtra.' },
  { icon: PackageCheck, title: 'Our vision', text: 'Be a dependable supply partner for industrial customers and project teams.' },
  { icon: Target, title: 'Our mission', text: 'Make industrial sourcing straightforward with dependable products and responsive support.' },
]

export default function AboutPage() {
  return (
    <>
      <SiteHeader active="about" />
      <main>
        <PageHero
          pageName="About Us"
          eyebrow="EST. 2005 · PUNE, MAHARASHTRA"
          title="Industrial supply built on experience"
          summary="Balaji Enterprises is led by Vijay Manjule, helping industrial customers source products and engineering supplies since 2005."
          image="/ref-hero.jpg"
        />
        <section className="about-history section-pad">
          <div className="about-history-copy">
            <div className="eyebrow"><span className="eyebrow-rule" />OUR STORY</div>
            <h2>Dependable products. A personal commitment.</h2>
            <p>Balaji Enterprises supports customers with industrial products and engineering supplies. Led by Vijay Manjule, the business brings together a broad product portfolio and practical, requirement-led support for plant and project teams.</p>
          </div>
          <ol className="history-timeline" aria-label="Our history">
            <li><span className="timeline-dot" /><div><span className="timeline-year">2005</span><h3>Serving industrial customers</h3><p>Building experience in industrial product supply and customer support.</p></div></li>
            <li><span className="timeline-dot timeline-dot-current" /><div><span className="timeline-year">Today</span><h3>Balaji Enterprises</h3><p>Continuing to support industrial requirements with a broad product range and responsive service.</p></div></li>
          </ol>
        </section>
        <section className="principles-section section-pad" aria-label="Our values and capabilities">
          <div className="principles-grid">
            {principles.map(({ icon: Icon, title, text }) => <article className="principle-card" key={title}><Icon size={20} strokeWidth={1.7} /><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>
        <section className="cta-wrap about-cta section-pad">
          <div className="cta-panel">
            <div><h2>Have a requirement? Get a<br className="desktop-break" /> quotation.</h2><p>Share the product, quantity and technical details — our team will help with your enquiry.</p></div>
            <div className="cta-buttons"><a className="quote-button" href="/request-quote">Request a Quote <ArrowRight size={15} /></a><a className="outline-button" href={whatsappHref()} target="_blank" rel="noreferrer">WhatsApp us</a></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
