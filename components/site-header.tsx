import Link from 'next/link'
import { ArrowUpRight, Menu, Phone } from 'lucide-react'
import { businessPhone, formattedPhone } from '@/components/site-data'

type SiteHeaderProps = {
  active?: 'about' | 'contact' | 'quote'
}

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Balaji Enterprises home">
      <span className="brand-mark">B<span>.</span></span>
      <span className="brand-wordmark"><strong>BALAJI ENTERPRISES</strong><small>VIJAY MANJULE · SINCE 2005</small></span>
    </Link>
  )
}

export function SiteHeader({ active }: SiteHeaderProps) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="topline">
        <div className="topline-inner">
          <span>SERVING INDUSTRIES ACROSS MAHARASHTRA SINCE 2005</span>
          <a href={`tel:${businessPhone}`}><Phone size={13} /> {formattedPhone}</a>
        </div>
      </div>
      <header className="header">
        <Brand />
        <details className="mobile-navigation">
          <summary aria-label="Open navigation"><Menu size={21} /></summary>
          <nav aria-label="Mobile navigation">
            <Link href="/#products">Products</Link>
            <Link href="/#brands">Brands</Link>
            <Link href="/#industries">Industries</Link>
            <Link href="/about" aria-current={active === 'about' ? 'page' : undefined}>About Us</Link>
            <Link href="/contact" aria-current={active === 'contact' ? 'page' : undefined}>Contact</Link>
            <Link className="nav-mobile-quote" href="/request-quote" aria-current={active === 'quote' ? 'page' : undefined}>Request a Quote <ArrowUpRight size={15} /></Link>
          </nav>
        </details>
        <nav className="desktop-navigation" aria-label="Main navigation">
          <Link href="/#products">Products</Link>
          <Link href="/#brands">Brands</Link>
          <Link href="/#industries">Industries</Link>
          <Link href="/about" aria-current={active === 'about' ? 'page' : undefined}>About Us</Link>
          <Link href="/contact" aria-current={active === 'contact' ? 'page' : undefined}>Contact</Link>
        </nav>
        <Link className="quote-button nav-quote" href="/request-quote" aria-current={active === 'quote' ? 'page' : undefined}>Request a Quote</Link>
      </header>
    </>
  )
}
