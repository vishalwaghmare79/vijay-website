import Image from 'next/image'
import Link from 'next/link'

type PageHeroProps = {
  title: string
  summary: string
  eyebrow: string
  image: string
  pageName: string
}

export function PageHero({ title, summary, eyebrow, image, pageName }: PageHeroProps) {
  return (
    <section className="page-hero" id="main-content" aria-labelledby="page-title">
      <Image className="page-hero-image" src={image} alt="" fill priority sizes="100vw" />
      <div className="page-hero-overlay" />
      <div className="blueprint-grid" />
      <div className="page-hero-inner">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><span aria-current="page">{pageName}</span></nav>
        <div className="eyebrow"><span className="eyebrow-rule" />{eyebrow}</div>
        <h1 id="page-title">{title}</h1>
        <p>{summary}</p>
      </div>
    </section>
  )
}
