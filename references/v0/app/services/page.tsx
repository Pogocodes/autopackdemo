import type { Metadata } from 'next'
import Image from 'next/image'
import { CtaLink, EnquiryBand, PageHero } from '@/components/site/primitives'
import { services } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Services & Spares',
  description:
    'After-sales service, annual maintenance contracts and original spares for Autopack packaging machines — maximum output with minimum down-time.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="After-sales"
        title="Our commitment begins after the sale."
        text="Service, annual maintenance contracts and original spares to keep your Autopack machines at their rated output."
        crumbs={[{ href: '/services', label: 'Services & Spares' }]}
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-16 md:py-24">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-28 items-center gap-8 md:grid-cols-2 md:gap-14">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-md bg-steel ${i % 2 ? 'md:order-2' : ''}`}>
              <Image src={s.image} alt={`${s.title} at Autopack`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl font-bold tracking-tight" style={{ fontStretch: '108%' }}>{s.title}</h2>
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{s.text}</p>
              <div>
                <CtaLink href={`/quote?type=${s.id}`} variant="outline">
                  {s.id === 'spares' ? 'Request spares' : 'Enquire about ' + s.title.toLowerCase()}
                </CtaLink>
              </div>
            </div>
          </section>
        ))}
      </div>
      <EnquiryBand />
    </>
  )
}
