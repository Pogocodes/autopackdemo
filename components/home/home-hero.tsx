import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { HeroVideo } from '@/components/home/hero-video'
import TypewriterTitle from '@/components/kokonutui/type-writer'

export function HomeHero() {
  return (
    <section className="atlas-hero atlas-hero--cinematic">
      <div className="atlas-hero__stage">
        <HeroVideo />
        <div className="atlas-hero__intro">
          <p className="atlas-kicker"><span>Autopack Machines Pvt. Ltd.</span><i aria-hidden="true" /> Since 1978</p>
          <h1>
            <span>Packaging machinery,</span>
            <TypewriterTitle
              as="span"
              sequences={[
                { text: 'made for the work.', deleteAfter: true },
                { text: 'built for production.', deleteAfter: true },
                { text: 'designed for your packaging line.', deleteAfter: true },
              ]}
              typingSpeed={48}
              deleteSpeed={25}
              pauseBeforeDelete={1500}
              startDelay={350}
              naturalVariance
              className="atlas-hero__typewriter"
              textClassName="atlas-hero__typed-text"
            />
          </h1>
          <div className="atlas-hero__bottom">
            <p>Filling, capping, wrapping and monoblock machines for production lines across industries.</p>
            <div className="atlas-hero__actions">
              <Link href="/find-your-machine" className="atlas-button atlas-button--blue">Find your machine <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link href="/machines" className="atlas-text-link">Explore the catalogue <ArrowDownRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <span className="atlas-hero__scroll" aria-hidden="true">Filling · Capping · Wrapping <span>↓</span></span>
      </div>
      <div className="atlas-hero__index" aria-label="Company overview">
        <span>Five machine families</span>
        <span>Mumbai · India</span>
        <span>Manufacturing in Mumbai and Mangalore</span>
      </div>
    </section>
  )
}
