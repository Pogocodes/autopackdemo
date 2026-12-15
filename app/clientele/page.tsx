import type { Metadata } from 'next'
import { ClientMarquee } from '@/components/ui/client-marquee'
import { EnquiryBand, PageHero } from '@/components/site/primitives'
import { clientsInternational, clientsNational } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Clientele',
  description:
    'Autopack packaging machines serve leading national and international companies including Colgate, Hindustan Unilever, Cipla, Dabur, IOCL, Castrol and Marico.',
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
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 pb-20 pt-8">
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">The names below reproduce the complete national and international client lists published by Autopack.</p>
        <ClientMarquee title="National Clients" items={clientsNational} />
        <ClientMarquee title="International Clients" items={clientsInternational} />
      </div>
      <EnquiryBand />
    </>
  )
}
