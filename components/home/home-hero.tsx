import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export function HomeHero() {
  return (
    <section className="atlas-hero">
      <div className="atlas-hero__intro">
        <p className="atlas-kicker"><span>Autopack Machines Pvt. Ltd.</span><i aria-hidden="true" /> Since 1978</p>
        <h1>Packaging machinery, <em>made for the work.</em></h1>
        <div className="atlas-hero__bottom">
          <p>Filling, capping, wrapping and monoblock machines for production lines across industries.</p>
          <div className="atlas-hero__actions">
            <Link href="/find-your-machine" className="atlas-button atlas-button--blue">Find your machine <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link href="/machines" className="atlas-text-link">Explore the catalogue <ArrowDownRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
      <div className="atlas-hero__image-wrap">
        <Image
          src="/img/machines/rlf.jpg"
          alt="Autopack rotary liquid filling machine"
          fill
          priority
          sizes="(min-width: 1100px) 62vw, 100vw"
          className="atlas-hero__image"
        />
        <div className="atlas-image-label"><span>01 / Filling systems</span><span>Rotary liquid filling</span></div>
        <Link href="/machines/filling" className="atlas-image-action" aria-label="Explore filling machines"><ArrowUpRight size={22} aria-hidden="true" /></Link>
      </div>
      <div className="atlas-hero__index" aria-label="Company overview">
        <span><b>01</b> Five machine families</span>
        <span><b>02</b> Mumbai · India</span>
        <span><b>03</b> Manufacturing in Mumbai and Mangalore</span>
      </div>
    </section>
  )
}
