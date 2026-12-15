import type { Metadata } from 'next'
import { LogoMarquee } from '@/components/site/logo-marquee'
import { EnquiryBand, PageHero } from '@/components/site/primitives'
import { clientsInternational, clientsNational } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Clientele',
  description:
    'Autopack packaging machines serve leading national and international companies including Colgate, Hindustan Unilever, Cipla, Dabur, IOCL, Castrol and Marico.',
}

function ClientList({ title, items }: { title: string; items: string[] }) {
  const sorted = [...items].sort((a, b) => a.localeCompare(b))
  return (
    <section className="client-showcase">
      <div className="client-showcase__head">
        <div><p className="font-mono text-xs uppercase tracking-[.18em] text-primary">Autopack published list</p><h2>{title}</h2></div>
        <span>{items.length}<small> companies listed</small></span>
      </div>
      <ul className="client-showcase__grid">
        {sorted.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </section>
  )
}

export default function ClientelePage() {
  return (
    <>
      <PageHero
        eyebrow="Clientele"
        title="Running on production floors you know."
        text="A selection of the national and international companies that use Autopack machines."
        crumbs={[{ href: '/clientele', label: 'Clientele' }]}
      />
      <div className="py-12">
        <LogoMarquee rows={3} />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 pb-20 pt-8">
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">The names below are reproduced from Autopack’s published client lists. Logo files are displayed separately because the supplied assets do not map reliably to individual names.</p>
        <ClientList title="National clients" items={clientsNational} />
        <ClientList title="International clients" items={clientsInternational} />
      </div>
      <EnquiryBand />
    </>
  )
}
