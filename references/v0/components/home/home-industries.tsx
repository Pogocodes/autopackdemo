import Link from 'next/link'
import { SectionHeading } from '@/components/site/primitives'
import { applicationGroups, sectors } from '@/lib/company'

export function HomeIndustries() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <SectionHeading
          invert
          eyebrow="Applications"
          title="From talcum powder to lube oil."
          text="Autopack machines serve pharmaceutical, cosmetic, food, oil, chemical, adhesive, engineering, paper and distillery producers."
        />
        <ul className="mt-10 flex flex-wrap gap-2">
          {sectors.map((s) => (
            <li key={s} className="rounded-full border border-ink-foreground/20 px-4 py-1.5 text-sm">
              {s}
            </li>
          ))}
        </ul>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-md border border-ink-foreground/10 bg-ink-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {applicationGroups.map((g) => (
            <li key={g.id} className="bg-ink">
              <Link href={`/applications#${g.id}`} className="flex h-full flex-col gap-3 p-6 hover:bg-ink-foreground/5">
                <h3 className="text-lg font-semibold">{g.title}</h3>
                <p className="text-sm leading-relaxed text-ink-foreground/70">{g.text}</p>
                <p className="mt-auto pt-2 font-mono text-xs text-signal">
                  {g.items.map((i) => i.name).join(' · ')}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
