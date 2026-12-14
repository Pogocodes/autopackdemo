import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/site/primitives'
import { categories, machinesIn } from '@/lib/catalog'

export function HomeCategories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="The range"
          title="Five machine families. One line, end to end."
          text="Each family can run standalone or be integrated with unscramblers, cleaners, cappers, labellers and end-of-line automation."
        />
      </div>

      <ul className="mt-12 grid gap-4 md:grid-cols-6">
        {categories.map((c, i) => {
          const count = machinesIn(c.id).length
          return (
            <li key={c.id} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
              <Link
                href={`/machines/${c.id}`}
                className="group relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-md bg-ink text-ink-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" aria-hidden="true" />
                <div className="relative flex items-end justify-between gap-4 p-6">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-xs uppercase tracking-wider text-signal">
                      {count} {count === 1 ? 'machine' : 'machines'}
                    </span>
                    <h3 className="text-2xl font-bold tracking-tight" style={{ fontStretch: '108%' }}>
                      {c.name}
                    </h3>
                    <p className="text-sm text-ink-foreground/75">{c.short}</p>
                  </div>
                  <ArrowUpRight
                    className="size-6 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
