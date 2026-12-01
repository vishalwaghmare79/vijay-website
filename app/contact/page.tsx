import type { Metadata } from 'next'
import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { PageHero } from '@/components/page-hero'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { businessAddress, businessPhone, formattedPhone, mapUrl, whatsappHref } from '@/components/site-data'

export const metadata: Metadata = {
  title: 'Contact Us | Balaji Enterprises',
  description: 'Contact Balaji Enterprises in Pune for industrial product availability, quotations and engineering supply enquiries.',
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader active="contact" />
      <main>
        <PageHero
          pageName="Contact"
          eyebrow="CONTACT"
          title="Talk to our team"
          summary="Call or WhatsApp us — or send an enquiry using the form below."
          image="/warehouse.jpg"
        />
        <section className="contact-layout section-pad" aria-label="Contact Balaji Enterprises">
          <div className="contact-details-column">
            <div className="contact-details-card">
              <div className="contact-detail"><span className="contact-icon"><MapPin /></span><div><span className="contact-label">ADDRESS</span><p>{businessAddress}</p></div></div>
              <div className="contact-detail"><span className="contact-icon"><Phone /></span><div><span className="contact-label">PHONE</span><a href={`tel:${businessPhone}`}>{formattedPhone}</a></div></div>
              <div className="contact-detail"><span className="contact-icon"><MessageCircle /></span><div><span className="contact-label">WHATSAPP</span><a href={whatsappHref()} target="_blank" rel="noreferrer">Send us a message</a></div></div>
              <div className="contact-detail"><span className="contact-icon"><Clock3 /></span><div><span className="contact-label">ENQUIRIES</span><p>Call or WhatsApp for product availability and quotations.</p></div></div>
            </div>
            <div className="contact-actions">
              <a className="contact-action-primary" href={whatsappHref()} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a>
              <a className="contact-action-secondary" href={`tel:${businessPhone}`}><Phone size={15} /> Call now</a>
            </div>
            <div className="map-card">
              <iframe title="Map showing Balaji Enterprises in Pune" src={`https://maps.google.com/maps?q=${encodeURIComponent(businessAddress)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <a href={mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={13} /></a>
            </div>
          </div>
          <section className="contact-form-card" aria-labelledby="contact-form-title">
            <div className="eyebrow"><span className="eyebrow-rule" />BUSINESS ENQUIRY</div>
            <h2 id="contact-form-title">Send us a message</h2>
            <p className="contact-form-intro">For product quotations with quantities and specifications, use the <a href="/request-quote">quote form</a>.</p>
            <EnquiryForm variant="contact" />
          </section>
        </section>
      </main>
      <a className="subpage-whatsapp" href={whatsappHref()} target="_blank" rel="noreferrer" aria-label="Chat with Balaji Enterprises on WhatsApp"><MessageCircle size={21} /></a>
      <SiteFooter />
    </>
  )
}
