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
    <section className="flex flex-col gap-6">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <span className="font-mono text-xs text-muted-foreground">{items.length} listed</span>
      </div>
      <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
        {sorted.map((c) => (
          <li key={c} className="break-inside-avoid py-1.5 leading-relaxed">{c}</li>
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
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 pb-20">
        <ClientList title="National clients" items={clientsNational} />
        <ClientList title="International clients" items={clientsInternational} />
      </div>
      <EnquiryBand />
    </>
  )
}
