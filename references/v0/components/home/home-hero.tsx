import Image from 'next/image'
import { CtaLink } from '@/components/site/primitives'
import { keyFacts } from '@/lib/company'

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-0 pt-14 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <div className="flex flex-col gap-8 pb-12 lg:pb-20">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
            <span className="inline-block h-px w-6 bg-current" aria-hidden="true" />
            One-stop packaging solutions since 1978
          </p>
          <h1
            className="text-balance text-5xl font-bold leading-[0.98] tracking-tight md:text-7xl"
            style={{ fontStretch: '115%' }}
          >
            Filling, capping &amp; wrapping machines built to run.
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-ink-foreground/75">
            Autopack designs and manufactures automatic and semi-automatic packaging machinery in Mumbai and
            Mangalore — from a single table-top filler to complete turnkey lines for pharmaceutical, cosmetic, food,
            oil and chemical producers.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/find-your-machine" variant="signal">
              Find your machine
            </CtaLink>
            <CtaLink href="/machines" variant="ghost-invert">
              Browse the catalogue
            </CtaLink>
          </div>
        </div>

        <div className="relative min-h-80 lg:min-h-0">
          <div className="absolute inset-0 overflow-hidden rounded-t-md lg:-mr-24">
            <Image
              src="/img/machines/rlf.jpg"
              alt="Autopack automatic rotary liquid filling machine with conveyor and filled bottles"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute bottom-4 left-4 rounded-sm bg-ink/90 px-3 py-2 font-mono text-xs text-ink-foreground backdrop-blur">
            RLF series · Automatic rotary liquid filler · 4–30 heads
          </div>
        </div>
      </div>

      <div className="border-t border-ink-foreground/10 bg-ink">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-6 md:grid-cols-4">
          {keyFacts.map((f, i) => (
            <div
              key={f.label}
              className={`flex flex-col gap-1 py-6 ${i % 2 === 1 ? 'pl-6' : ''} ${i > 0 ? 'md:border-l md:border-ink-foreground/10 md:pl-6' : ''} ${i < 2 ? 'border-b border-ink-foreground/10 md:border-b-0' : ''}`}
            >
              <dt className="order-2 text-sm text-ink-foreground/65">{f.label}</dt>
              <dd className="order-1 font-mono text-3xl font-semibold text-ink-foreground">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
