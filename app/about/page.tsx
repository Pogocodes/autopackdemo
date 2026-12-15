import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { EnquiryBand, PageHero } from '@/components/site/primitives'
import { GlobalPresenceGlobe } from '@/components/company/global-presence-globe'
import Timeline from '@/components/ui/timeline'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { groupCompanies, historyTimeline, keyFacts, sectors } from '@/lib/company'

export const metadata: Metadata = {
  title: 'About Autopack',
  description: 'The company profile, manufacturing history and export markets listed by Autopack Machines Pvt. Ltd., established in Mumbai in 1978.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Company profile · Since 1978" title="Packaging machinery, engineered in India." text="Autopack Machines Pvt. Ltd. was established in 1978 to manufacture automatic and semi-automatic packaging machines. Its first machine was designed for Colgate tooth powder filling." crumbs={[{ href: '/about', label: 'About' }]} />

      <section className="about-profile">
        <div className="about-profile__image"><Image src="/img/plant/2.jpg" alt="Autopack filling and capping equipment on a production floor" fill sizes="(min-width: 900px) 56vw, 100vw" className="object-cover" /></div>
        <div className="about-profile__copy">
          <p className="about-eyebrow">Designed around production</p>
          <h2>From a first machine to complete packaging lines.</h2>
          <p>Autopack’s published profile covers filling, capping and wrapping machinery, allied equipment and turnkey projects. Its listed sectors include {sectors.slice(0, 5).join(', ').toLowerCase()} and others.</p>
          <dl className="about-facts">{keyFacts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
        </div>
      </section>

      <section className="about-history__intro">
        <div><p className="about-eyebrow">Company history</p><h2>Milestones in the<br /><em>making of Autopack.</em></h2></div>
        <p>Explore the verified chronology published in Autopack’s company profile, from its founding and first machine through later manufacturing and export milestones.</p>
      </section>
      <Timeline
        title="Autopack history"
        periodLabel="1978 — 2018"
        backgroundColor="#f4f2ec"
        textColor="#172127"
        mutedTextColor="#58636a"
        activeColor="#244de3"
        imageUrl="/img/plant/2.jpg"
        imageAlt="Autopack filling and capping equipment on a production floor"
        duration={1.4}
        milestones={historyTimeline.map(({ year, events }) => ({
          id: `milestone-${year}`,
          year,
          content: events.join(' '),
        }))}
      />

      <section className="about-presence">
        <div className="about-presence__copy"><p className="about-eyebrow">Global presence</p><h2>Markets listed by Autopack.</h2><p>The source company content lists export markets across Asia, Africa, Europe, Oceania and North America. Select a marker to identify a listed market.</p><p className="about-presence__caveat">The map reflects source-published market names, not independently confirmed current installations.</p></div>
        <GlobalPresenceGlobe />
      </section>

      <section className="about-group">
        <div className="about-group__image"><Image src="/img/plant/2.jpg" alt="Equipment and manufacturing work at Autopack" fill sizes="(min-width: 900px) 40vw, 100vw" className="object-cover" /></div>
        <div className="about-group__copy">
          <p className="about-eyebrow">Group companies</p>
          <h2>Engineering capabilities around the machine.</h2>
          <div className="about-group__cards">
            {groupCompanies.map((group, index) => (
              <SpotlightCard key={group.name} customSize glowColor={index === 0 ? 'blue' : 'orange'} className="about-group__card">
                <article>
                  <p className="about-group__card-label">Group company</p>
                  <h3>{group.name}</h3>
                  <p>{group.text}</p>
                </article>
              </SpotlightCard>
            ))}
          </div>
          <a href="/infrastructure" className="about-link">Explore infrastructure <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
      <EnquiryBand />
    </>
  )
}
