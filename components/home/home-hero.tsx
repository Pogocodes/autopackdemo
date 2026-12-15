import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { HeroVideo } from '@/components/home/hero-video'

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
        <HeroVideo />
        <div className="atlas-image-label"><span>Filling systems</span><span>Monoblock liquid filling and capping</span></div>
        <Link href="/machines/filling" className="atlas-image-action" aria-label="Explore filling machines"><ArrowUpRight size={22} aria-hidden="true" /></Link>
      </div>
      <div className="atlas-hero__index" aria-label="Company overview">
        <span>Five machine families</span>
        <span>Mumbai · India</span>
        <span>Manufacturing in Mumbai and Mangalore</span>
      </div>
    </section>
  )
}
