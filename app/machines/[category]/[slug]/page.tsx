import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AlertCircle, Check, Download, Phone } from 'lucide-react'
import { MachineGallery } from '@/components/catalogue/machine-gallery'
import { MachineCard, StatusBadge } from '@/components/site/machine-card'
import { EnquiryBand } from '@/components/site/primitives'
import { getCategory, getMachine, lineEquipment, machines, modelLabel, relatedMachines } from '@/lib/catalog'
import { company } from '@/lib/company'

export function generateStaticParams() {
  return machines.map((m) => ({ category: m.category, slug: m.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const m = getMachine(slug)
  if (!m) return {}
  return {
    title: `${m.name}${m.models.length ? ` (${modelLabel(m)})` : ''}`,
    description: `${m.summary}${m.match.outputLabel ? ` Output: ${m.match.outputLabel}.` : ''}`,
    openGraph: m.images[0] ? { images: [m.images[0]] } : undefined,
  }
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
        {items.map((f) => (
          <li key={f} className="flex gap-2.5 leading-relaxed">
            <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default async function MachinePage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params
  const m = getMachine(slug)
  if (!m || m.category !== category) notFound()
  const c = getCategory(m.category)!
  const related = relatedMachines(m)
  const quoteHref = `/quote?machine=${m.slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: m.name,
    description: m.summary,
    brand: { '@type': 'Brand', name: 'Autopack' },
    manufacturer: { '@type': 'Organization', name: company.name },
    ...(m.models[0] && { model: m.models[0] }),
    ...(m.images[0] && { image: `https://autopackmachines.com${m.images[0]}` }),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="atlas-product-breadcrumb border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/machines" className="hover:text-foreground">Machines</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={`/machines/${c.id}`} className="hover:text-foreground">{c.name}</Link></li>
            </ol>
          </nav>
        </div>
      </div>

      <section className="atlas-product-intro bg-card">
        <div className="atlas-product-intro__grid mx-auto grid max-w-[90rem] gap-10 px-6 pb-16 pt-8 md:px-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-16">
          <MachineGallery images={m.images} alt={`${m.name} (${modelLabel(m)})`} />

          <div className="atlas-product-intro__content flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              {m.automation && (
                <span className="rounded-sm bg-secondary px-2 py-1 font-mono text-xs uppercase tracking-wider">{m.automation}</span>
              )}
              <StatusBadge machine={m} />
            </div>
            <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl" style={{ fontStretch: '108%' }}>
              {m.name}
            </h1>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{m.summary}</p>

            {m.models.length > 0 && (
              <div className="flex flex-col gap-2">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Models</p>
                <ul className="flex flex-wrap gap-2">
                  {m.models.map((x) => (
                    <li key={x} className="rounded-sm border border-ink bg-ink px-2.5 py-1 font-mono text-sm text-ink-foreground">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {m.specs.length > 0 && (
              <div className="overflow-hidden rounded-md border border-border">
                <table className="w-full text-sm">
                  <caption className="bg-secondary px-4 py-2 text-left font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Key specifications
                  </caption>
                  <tbody>
                    {m.specs.map((s) => (
                      <tr key={s.label} className="border-t border-border">
                        <th scope="row" className="w-2/5 px-4 py-3 text-left font-medium text-muted-foreground">{s.label}</th>
                        <td className="px-4 py-3 font-mono">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {(m.statusNote || m.dataStatus !== 'complete') && (
              <p className="flex gap-2 rounded-md border border-signal/60 bg-signal/10 p-3 text-sm leading-relaxed">
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>{m.statusNote ?? 'Some specifications are awaiting publication.'} Contact Autopack for full details.</span>
              </p>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href={quoteHref} className="rounded-md bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                Request a quote for this machine
              </Link>
              <a href={company.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold hover:bg-secondary">
                <Phone className="size-4" aria-hidden="true" /> Speak to sales
              </a>
            </div>
            <Link href={`${quoteHref}&type=brochure`} className="inline-flex items-center gap-2 self-start text-sm text-muted-foreground hover:text-foreground">
              <Download className="size-4" aria-hidden="true" /> Request the brochure / datasheet
            </Link>
          </div>
        </div>
      </section>

      <div className="atlas-product-content mx-auto flex max-w-[90rem] flex-col gap-14 px-6 py-16 md:px-10 lg:px-16">
        {m.suitableFor && (
          <section className="grid gap-4 border-l-0 md:grid-cols-[220px_1fr]">
            <h2 className="font-mono text-xs uppercase tracking-wider text-primary">Suitable for</h2>
            <p className="text-pretty text-xl leading-relaxed">{m.suitableFor}</p>
          </section>
        )}
        <ListBlock title="Features" items={m.features} />
        <ListBlock title="Optional accessories" items={m.accessories} />

        {m.dimensionsTable && (
          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-bold tracking-tight">Overall dimensions</h2>
            <div className="overflow-x-auto rounded-md border border-border bg-card">
              <table className="w-full min-w-96 text-sm">
                <thead className="bg-secondary">
                  <tr>{m.dimensionsTable.head.map((h) => <th key={h} scope="col" className="px-4 py-2 text-left font-mono text-xs uppercase tracking-wider">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {m.dimensionsTable.rows.map((r) => (
                    <tr key={r[0]} className="border-t border-border">
                      {r.map((v, i) => <td key={i} className="px-4 py-3 font-mono">{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {m.integratesWithLine && (
          <section className="flex flex-col gap-4 rounded-md bg-steel p-6 md:p-8">
            <h2 className="text-xl font-bold tracking-tight">Integrate into a complete line</h2>
            <p className="leading-relaxed text-muted-foreground">
              This machine can be integrated with Autopack line equipment for an end-to-end solution:
            </p>
            <ul className="flex flex-wrap gap-2">
              {lineEquipment.map((x) => (
                <li key={x} className="rounded-full border border-border bg-card px-3 py-1 text-sm">{x}</li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold tracking-tight">Related machines</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <li key={r.slug}><MachineCard machine={r} /></li>)}
            </ul>
          </section>
        )}
      </div>
      <EnquiryBand />
    </>
  )
}
