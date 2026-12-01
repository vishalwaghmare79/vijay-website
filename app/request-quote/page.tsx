import type { Metadata } from 'next'
import Link from 'next/link'
import { ClipboardList, FileCheck2, MessageCircle, PhoneCall } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { PageHero } from '@/components/page-hero'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { whatsappHref } from '@/components/site-data'

export const metadata: Metadata = {
  title: 'Request a Quote | Balaji Enterprises',
  description: 'Request an industrial product quotation from Balaji Enterprises. Share product, quantity and technical details with our team.',
}

const steps = [
  { icon: ClipboardList, number: 'STEP 1', title: 'Share your requirement', text: 'Product, quantity and technical details.' },
  { icon: PhoneCall, number: 'STEP 2', title: 'We review & clarify', text: 'Our team may call to confirm specifications.' },
  { icon: FileCheck2, number: 'STEP 3', title: 'Receive your quotation', text: 'A clear quote for your requirement.' },
]

export default function RequestQuotePage() {
  return (
    <>
      <SiteHeader active="quote" />
      <main>
        <PageHero
          pageName="Request a Quote"
          eyebrow="REQUEST A QUOTE"
          title="Tell us what you need"
          summary="Submit your requirement and our team will respond with availability and pricing."
          image="/ref-hero.jpg"
        />
        <section className="quote-layout section-pad" aria-label="Request a product quotation">
          <div className="quote-form-card"><EnquiryForm variant="quote" /></div>
          <aside className="quote-sidebar">
            <section className="how-it-works" aria-labelledby="how-title">
              <h2 id="how-title">How it works</h2>
              <ol>{steps.map(({ icon: Icon, number, title, text }) => <li key={number}><span className="step-icon"><Icon /></span><div><span className="step-number">{number}</span><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
            </section>
            <section className="quote-chat-card"><p>Prefer to chat? Send your requirement on WhatsApp.</p><a href={whatsappHref()} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp your requirement <span aria-hidden="true">↗</span></a><p className="quote-contact-note">Need to speak with us? <Link href="/contact">View contact details</Link></p></section>
          </aside>
        </section>
      </main>
      <a className="subpage-whatsapp" href={whatsappHref()} target="_blank" rel="noreferrer" aria-label="Chat with Balaji Enterprises on WhatsApp"><MessageCircle size={21} /></a>
      <SiteFooter />
    </>
  )
}
