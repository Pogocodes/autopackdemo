import type { Metadata } from 'next'
import Image from 'next/image'
import { EnquiryBand, PageHero, SectionHeading } from '@/components/site/primitives'
import { exportCountries, groupCompanies, keyFacts, milestones, sectors } from '@/lib/company'

export const metadata: Metadata = {
  title: 'About Autopack',
  description:
    'Established in 1978 in Mumbai, Autopack Machines designs and manufactures packaging machinery, with 5,000+ machines installed for 1,000+ customers across five continents.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Since 1978"
        title="Packaging machinery, engineered in India for the world."
        text="Autopack Machines Pvt. Ltd. was established in 1978 to manufacture and supply automatic and semi-automatic packaging machines. Our first machine was designed for Colgate’s tooth powder filling."
        crumbs={[{ href: '/about', label: 'About' }]}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-steel">
          <Image src="/img/company/about.jpg" alt="Autopack Machines facility" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center gap-6">
          <SectionHeading
            eyebrow="Who we are"
            title="One-stop packaging solutions"
            text={`Autopack offers filling, capping and wrapping machines with allied equipment for turnkey lines, serving ${sectors.join(', ').toLowerCase()} industries.`}
          />
          <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6">
            {keyFacts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1">
                <dt className="order-2 text-sm text-muted-foreground">{f.label}</dt>
                <dd className="order-1 font-mono text-3xl font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <SectionHeading invert eyebrow="Milestones" title="How Autopack grew" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-md bg-ink-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
            {milestones.map((m, i) => (
              <li key={m} className="flex gap-4 bg-ink p-6">
                <span className="font-mono text-sm text-signal" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="leading-relaxed text-ink-foreground/85">{m}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-mono text-xs text-ink-foreground/55">Shown in the order published by Autopack; dates other than 1978 are not stated on the source site.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:py-24 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Global presence" title="Machines exported to 20+ countries" text="Autopack machines operate across five continents. Export markets include:" />
          <ul className="flex flex-wrap gap-2">
            {exportCountries.map((c) => (
              <li key={c} className="rounded-full border border-border bg-card px-3 py-1 text-sm">{c}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Group companies" title="Vertically integrated" />
          <ul className="flex flex-col gap-4">
            {groupCompanies.map((g) => (
              <li key={g.name} className="rounded-md border border-border bg-card p-5">
                <h3 className="font-semibold">{g.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <EnquiryBand />
    </>
  )
}
