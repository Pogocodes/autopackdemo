import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MachineCard } from '@/components/site/machine-card'
import { EnquiryBand, PageHero } from '@/components/site/primitives'
import { categories, getCategory, machinesIn } from '@/lib/catalog'

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params
  const c = getCategory(category)
  if (!c) return {}
  return { title: c.name, description: c.description }
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const c = getCategory(category)
  if (!c) notFound()
  const list = machinesIn(c.id)
  const groups = c.subcategories
    ? c.subcategories.map((s) => ({ ...s, items: list.filter((m) => m.subcategory === s.id) }))
    : [{ id: c.id, name: '', items: list }]

  return (
    <>
      <PageHero
        eyebrow={`${list.length} machines`}
        title={c.name}
        text={c.description}
        crumbs={[
          { href: '/machines', label: 'Machines' },
          { href: `/machines/${c.id}`, label: c.name },
        ]}
      >
        {c.subcategories && (
          <nav aria-label="Sections" className="flex flex-wrap gap-2">
            {c.subcategories.map((s) => (
              <Link key={s.id} href={`#${s.id}`} className="rounded-full border border-border px-4 py-1.5 text-sm hover:border-foreground/40">
                {s.name}
              </Link>
            ))}
          </nav>
        )}
      </PageHero>

      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-14 md:py-20">
        {groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={g.name ? `${g.id}-h` : undefined} className="scroll-mt-28">
            {g.name && (
              <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-border pb-3">
                <h2 id={`${g.id}-h`} className="text-2xl font-bold tracking-tight">
                  {g.name}
                </h2>
                <span className="font-mono text-xs text-muted-foreground">{g.items.length} models</span>
              </div>
            )}
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {g.items.map((m) => (
                <li key={m.slug}>
                  <MachineCard machine={m} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <EnquiryBand />
    </>
  )
}
