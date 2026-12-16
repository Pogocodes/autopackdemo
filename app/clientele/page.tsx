import type { Metadata } from 'next'
import { ClientDirectory } from '@/components/ui/client-directory'
import { EnquiryBand, PageHero } from '@/components/site/primitives'
import { LogoMarquee } from '@/components/site/logo-marquee'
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
      <section className="clientele-logos" aria-labelledby="clientele-logos-title">
        <div className="clientele-logos__heading">
          <div><p className="font-mono text-xs uppercase tracking-[.18em] text-primary">Client marks</p><h2 id="clientele-logos-title">A wider view of<br />the client landscape.</h2></div>
          <p>Logo artwork is shown from Autopack’s published image set. Individual logos are not mapped to client names.</p>
        </div>
        <LogoMarquee rows={2} />
      </section>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 pb-20 pt-12">
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">These names reproduce the national and international client lists published by Autopack.</p>
        <ClientDirectory title="National Clients" items={clientsNational} />
        <ClientDirectory title="International Clients" items={clientsInternational} />
      </div>
      <EnquiryBand />
    </>
  )
}
