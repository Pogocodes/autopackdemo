import Image from 'next/image'
import { CtaLink, SectionHeading } from '@/components/site/primitives'
import { infrastructure } from '@/lib/company'

export function HomeCapability() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="grid grid-cols-2 gap-3">
          {infrastructure.photos.slice(0, 4).map((src, i) => (
            <div key={src} className={`relative overflow-hidden rounded-md bg-steel ${i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'} ${i === 3 ? 'hidden' : ''}`}>
              <Image
                src={src}
                alt={i === 0 ? 'Multi-head powder filling line on the Autopack shop floor' : 'Machines under assembly at an Autopack works'}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center gap-8">
          <SectionHeading
            eyebrow="Built in-house"
            title="Three works. One tool room. Our own R&D."
            text={infrastructure.intro + ' Components are made in our own precision tool room, and an innovation centre develops machines for customers’ specific needs.'}
          />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-8">
            {infrastructure.stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <dt className="order-2 text-sm leading-snug text-muted-foreground">{s.label}</dt>
                <dd className="order-1 font-mono text-2xl font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <CtaLink href="/infrastructure" variant="outline">
              Infrastructure
            </CtaLink>
            <CtaLink href="/services" variant="outline">
              Service &amp; spares
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
