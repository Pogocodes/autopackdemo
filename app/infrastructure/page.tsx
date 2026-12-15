import type { Metadata } from 'next'
import Image from 'next/image'
import { EnquiryBand, PageHero } from '@/components/site/primitives'
import { company, infrastructure } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Infrastructure',
  description:
    'Autopack manufacturing facilities in Mumbai, Dombivli and New Mangalore: 2,000 m² enclosed area, in-house tool room, innovation centre and 135 trained employees.',
}

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Infrastructure"
        title="Where Autopack machines are built."
        text={infrastructure.intro}
        crumbs={[{ href: '/infrastructure', label: 'Infrastructure' }]}
      />

      <section className="border-b border-border bg-card">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-6 md:grid-cols-4">
          {infrastructure.stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col gap-1 py-8 ${i > 0 ? 'md:border-l md:border-border md:pl-6' : ''} ${i % 2 === 1 ? 'pl-6' : ''}`}>
              <dt className="order-2 text-sm leading-snug text-muted-foreground">{s.label}</dt>
              <dd className="order-1 font-mono text-3xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <ul className="grid gap-4 md:grid-cols-3">
          {infrastructure.capabilities.map((c) => (
            <li key={c.title} className="flex flex-col gap-3 rounded-md border border-border bg-card p-6">
              <h2 className="text-xl font-bold tracking-tight">{c.title}</h2>
              <p className="leading-relaxed text-muted-foreground">{c.text}</p>
            </li>
          ))}
        </ul>

        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3">
          {infrastructure.photos.map((src, i) => (
            <li key={src} className="relative aspect-[4/3] overflow-hidden rounded-md bg-steel">
              <Image src={src} alt={`Autopack manufacturing facility, view ${i + 1}`} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-steel">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl font-bold tracking-tight">Manufacturing works</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {company.works.map((w, i) => (
            <li key={w.label} className="rounded-md border border-border bg-card p-5 transition-colors hover:border-primary/50">
              <a className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" href={['https://maps.app.goo.gl/QkZGrmAb9DCPW4ng9', 'https://maps.app.goo.gl/7iBiUycryqdafb9YA', 'https://maps.app.goo.gl/zdxR2vTuczHwZ4o68'][i]} target="_blank" rel="noopener noreferrer">
              <h3 className="font-semibold group-hover:text-primary">{w.label} <span aria-hidden="true">↗</span></h3>
                <address className="mt-2 text-sm not-italic leading-relaxed text-muted-foreground">
                  {w.lines.map((l) => <span key={l} className="block">{l}</span>)}
                </address>
              </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <EnquiryBand />
    </>
  )
}
