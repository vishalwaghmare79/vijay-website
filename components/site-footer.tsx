import Link from 'next/link'
import { ArrowUpRight, FileText, MapPin, MessageCircle, Phone } from 'lucide-react'
import { businessPhone, formattedPhone, mapUrl, whatsappHref } from '@/components/site-data'

const productLinks = [
  'Industrial Lubricants',
  'Industrial Pumps',
  'Solenoid Valves',
  'Pneumatic Products',
  'Flow & Water Meters',
  'Industrial Fittings',
  'Fasteners & T-Bolts',
  'Engineering Hardware',
]

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Balaji Enterprises home">
      <span className="brand-mark">B<span>.</span></span>
      <span className="brand-wordmark"><strong>BALAJI ENTERPRISES</strong><small>VIJAY MANJULE · SINCE 2005</small></span>
    </Link>
  )
}

export function SiteFooter() {
  return (
    <>
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-about">
            <Brand />
            <p>Industrial products and engineering supplies for industrial teams across Maharashtra.</p>
            <a className="footer-whatsapp" href={whatsappHref()} target="_blank" rel="noreferrer"><MessageCircle size={14} /> Chat on WhatsApp</a>
          </div>
          <div className="footer-column">
            <h3>COMPANY</h3>
            <Link href="/#about">About Us</Link>
            <Link href="/#brands">Brands</Link>
            <Link href="/#industries">Industries We Serve</Link>
            <Link href="/#contact">Contact</Link>
            <Link href="/request-quote">Request a Quote</Link>
          </div>
          <div className="footer-column">
            <h3>PRODUCTS</h3>
            {productLinks.map((name) => <Link href="/#products" key={name}>{name}</Link>)}
          </div>
          <div className="footer-column footer-reach">
            <h3>REACH US</h3>
            <a href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={14} />Sr. No. 69/2/5/8, Jain Mandir, Payatha Road, near Janseva Mitramandal, Santosh Nagar, Katraj, Pune 411046</a>
            <a href={`tel:${businessPhone}`}><Phone size={14} />{formattedPhone}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Balaji Enterprises. All rights reserved.</span>
          <span>Pune · Maharashtra · India</span>
          <Link href="/#top">Back to top <ArrowUpRight size={13} /></Link>
        </div>
      </footer>
      <div className="mobile-quickbar">
        <a href={`tel:${businessPhone}`}><Phone size={16} /> Call</a>
        <a href={whatsappHref()} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
        <Link href="/request-quote"><FileText size={15} /> Get Quote</Link>
      </div>
    </>
  )
}
