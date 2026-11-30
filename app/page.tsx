import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Car,
  Clock3,
  Droplets,
  Factory,
  FlaskConical,
  History,
  Layers3,
  MapPin,
  MessageCircle,
  Phone,
  Pill,
  Wrench,
} from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { businessAddress, businessPhone as phone, formattedPhone, mapUrl, whatsappHref } from '@/components/site-data'

const quoteUrl = whatsappHref('Hello Balaji Enterprises, I would like to request a quotation for an industrial product.')

const categories = [
  { number: '01', name: 'Industrial Lubricants', detail: 'Oils, greases and lubrication products for machinery, gearboxes, hydraulics and plant maintenance.', image: '/cat-lubricants.jpg' },
  { number: '02', name: 'Industrial Pumps', detail: 'Pumps for water handling, process transfer and general industrial duty.', image: '/cat-pumps.jpg' },
  { number: '03', name: 'Solenoid Valves', detail: 'Electrically operated valves for controlling flow in industrial systems.', image: '/cat-valves.jpg' },
  { number: '04', name: 'Pneumatic Products', detail: 'Cylinders, valves, fittings and air-line components for pneumatic systems.', image: '/cat-pneumatic.jpg' },
  { number: '05', name: 'Flow & Water Meters', detail: 'Instruments for measuring and monitoring flow in water and process lines.', image: '/cat-meters.jpg' },
  { number: '06', name: 'Industrial Fittings', detail: 'Pipe fittings, couplings and connectors for plant piping and utilities.', image: '/cat-fittings.jpg' },
  { number: '07', name: 'Fasteners & T-Bolts', detail: 'Bolts, nuts, T-bolts and fastening hardware for assembly and maintenance.', image: '/cat-fasteners.jpg' },
  { number: '08', name: 'Engineering Hardware', detail: 'General engineering hardware and consumables for maintenance and projects.', image: '/cat-hardware.jpg' },
]

const advantages = [
  { icon: History, title: 'Serving industry since 2005', text: 'Vijay Manjule brings two decades of experience in industrial product supply.' },
  { icon: Layers3, title: 'Broad product range', text: 'One point of contact across eight core industrial product categories.' },
  { icon: Wrench, title: 'Requirement-led advice', text: 'We help match products to your application and operating conditions.' },
  { icon: Clock3, title: 'Responsive quotations', text: 'Send a requirement by phone or WhatsApp and get a clear quote.' },
]

const industries = [
  { name: 'Manufacturing', icon: Factory },
  { name: 'Automotive', icon: Car },
  { name: 'Engineering', icon: Wrench },
  { name: 'Pharmaceuticals', icon: Pill },
  { name: 'Chemical industries', icon: FlaskConical },
  { name: 'Water treatment', icon: Droplets },
  { name: 'Infrastructure', icon: Building2 },
]

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span className="eyebrow-rule" />{children}</div>
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="top">

      <section className="hero" id="main-content" aria-labelledby="hero-title">
        <Image className="hero-photo" src="/ref-hero.jpg" alt="Industrial valves and pipelines in a processing plant" fill priority sizes="100vw" />
        <div className="hero-overlay" />
        <div className="blueprint-grid" />
        <div className="hero-inner">
          <Eyebrow>INDUSTRIAL SUPPLY · PUNE, MAHARASHTRA</Eyebrow>
          <h1 id="hero-title">Reliable Industrial Products.<br />Solutions That Keep Industries Moving.</h1>
          <p>Your trusted partner for industrial products, engineering supplies and dependable solutions.</p>
          <div className="hero-buttons"><a className="quote-button" href="#products">Explore Products <ArrowRight size={16} /></a><a className="outline-button" href="/request-quote">Request a Quote</a></div>
          <div className="hero-facts"><span>INDUSTRIAL SUPPLY</span><span>8 PRODUCT CATEGORIES</span><span>MAHARASHTRA &amp; BEYOND</span></div>
        </div>
        <a className="whatsapp-float" href={quoteUrl} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"><MessageCircle size={21} /></a>
      </section>

      <section className="intro section-pad" id="about">
        <div className="intro-title"><Eyebrow>WHO WE ARE</Eyebrow><h2>Industrial supply,<br />built on experience.<br /><span>Since 2005.</span></h2></div>
        <div className="intro-copy"><p>Balaji Enterprises is an industrial products and engineering supplies business led by Vijay Manjule. Since 2005, we have helped customers source dependable products and practical support for their operations.</p><div className="name-note"><History size={17} /><p><strong>Vijay Manjule · Industrial supply since 2005.</strong> A broad product portfolio, responsive service and a personal commitment to every requirement.</p></div><a className="inline-link" href="#contact">Get in touch <ArrowRight size={15} /></a></div>
      </section>

      <section className="products-section section-pad" id="products">
        <div className="section-heading"><div><Eyebrow>PRODUCT PORTFOLIO</Eyebrow><h2>Industrial products across<br className="desktop-break" /> eight core categories</h2></div><a className="subtle-button" href={quoteUrl} target="_blank" rel="noreferrer">View product range <ArrowRight size={15} /></a></div>
        <div className="product-grid">{categories.map((category) => <a className="product-card" href={`https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(`Hello Balaji Enterprises, I would like a quotation for ${category.name}.` )}`} target="_blank" rel="noreferrer" key={category.number} aria-label={`${category.name}: enquire on WhatsApp`}><Image src={category.image} alt={category.name} fill sizes="(max-width: 680px) 50vw, (max-width: 1000px) 33vw, 25vw" /><span className="product-overlay" /><span className="product-number">{category.number}</span><span className="product-copy"><strong>{category.name}</strong><small>{category.detail}</small></span><span className="product-arrow"><ArrowUpRight size={16} /></span></a>)}</div>
      </section>

      <section className="brands-section section-pad" id="brands"><div><Eyebrow>BRANDS</Eyebrow><h2>Products from established<br />manufacturers</h2></div><div className="brands-note"><p>Brand information is being updated. Tell us the make and model you use and we&apos;ll confirm availability.</p><a href={quoteUrl} target="_blank" rel="noreferrer">Send a requirement <ArrowRight size={14} /></a></div></section>

      <section className="why-section section-pad"><Eyebrow>WHY BALAJI ENTERPRISES</Eyebrow><h2>A dependable supply partner for plant<br className="desktop-break" /> and project teams</h2><div className="advantage-grid">{advantages.map(({ icon: Icon, title, text }) => <article className="advantage" key={title}><Icon size={20} strokeWidth={1.7} /><h3>{title}</h3><p>{text}</p></article>)}</div></section>

      <section className="experience-section section-pad"><div className="experience-visual"><Image src="/warehouse.jpg" alt="Industrial supply warehouse and equipment storage" fill sizes="(max-width: 760px) 100vw, 50vw" /><div className="since-stamp"><small>SUPPLYING INDUSTRY</small><strong>2005</strong><span>AND ONWARD</span></div></div><div className="experience-copy"><Eyebrow>EXPERIENCE &amp; CAPABILITY</Eyebrow><h2>Vijay Manjule<br />serving industry since 2005.</h2><p>Our product range spans lubricants, pumps, solenoid valves, pneumatic products, flow and water meters, fittings, fasteners and engineering hardware.</p><div className="location-row"><MapPin size={17} /><span>Based in Katraj, Pune, Maharashtra — connecting procurement teams with industrial product solutions.</span></div><a className="inline-link" href={mapUrl} target="_blank" rel="noreferrer">View our location <ArrowRight size={15} /></a></div></section>

      <section className="industry-section section-pad" id="industries"><div className="section-heading"><div><Eyebrow>INDUSTRIES WE SERVE</Eyebrow><h2>Supporting the sectors that power<br className="desktop-break" /> Maharashtra</h2></div><a className="subtle-button" href={quoteUrl} target="_blank" rel="noreferrer">Talk to our team <ArrowRight size={15} /></a></div><div className="industry-grid">{industries.map(({ name, icon: Icon }) => <div className="industry-tile" key={name}><Icon size={19} strokeWidth={1.7} /><span>{name}</span></div>)}</div></section>

      <section className="contact-layout section-pad" id="contact" aria-label="Contact Vijay Manjule and Balaji Enterprises">
        <div className="contact-details-column">
          <div className="section-heading"><div><Eyebrow>CONTACT US</Eyebrow><h2>Talk to Vijay<br className="desktop-break" /> and our team</h2></div></div>
          <div className="contact-details-card">
            <div className="contact-detail"><span className="contact-icon"><MapPin /></span><div><span className="contact-label">ADDRESS</span><p>{businessAddress}</p></div></div>
            <div className="contact-detail"><span className="contact-icon"><Phone /></span><div><span className="contact-label">PHONE</span><a href={`tel:${phone}`}>{formattedPhone}</a></div></div>
            <div className="contact-detail"><span className="contact-icon"><MessageCircle /></span><div><span className="contact-label">WHATSAPP</span><a href={quoteUrl} target="_blank" rel="noreferrer">Send us a message</a></div></div>
            <div className="contact-detail"><span className="contact-icon"><Clock3 /></span><div><span className="contact-label">ENQUIRIES</span><p>Call or WhatsApp for product availability and quotations.</p></div></div>
          </div>
          <div className="map-card"><iframe title="Map showing Balaji Enterprises in Katraj, Pune" src={`https://maps.google.com/maps?q=${encodeURIComponent(businessAddress)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href={mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <span aria-hidden="true">↗</span></a></div>
        </div>
        <section className="contact-form-card" aria-labelledby="contact-form-title">
          <div className="eyebrow"><span className="eyebrow-rule" />BUSINESS ENQUIRY</div>
          <h2 id="contact-form-title">Have a requirement?<br />Send us a message.</h2>
          <p className="contact-form-intro">Share the product, quantity and details — Vijay and the team will help with availability and quotations.</p>
          <EnquiryForm variant="contact" />
        </section>
      </section>

    </main>
    <SiteFooter />
    </>
  )
}
