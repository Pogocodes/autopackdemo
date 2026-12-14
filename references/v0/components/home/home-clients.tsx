import { LogoMarquee } from '@/components/site/logo-marquee'
import { CtaLink, SectionHeading } from '@/components/site/primitives'

export function HomeClients() {
  return (
    <section className="border-t border-border bg-steel py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Clientele"
          title="Trusted on 1,000+ production floors"
          text="Our first machine was designed for Colgate’s tooth powder filling. Today Autopack machines run for leading national and multinational producers — and our largest single order, over Rs. 10 crores, came from IOCL."
        />
        <CtaLink href="/clientele" variant="outline">
          Full client list
        </CtaLink>
      </div>
      <div className="mt-12">
        <LogoMarquee rows={2} />
      </div>
    </section>
  )
}
