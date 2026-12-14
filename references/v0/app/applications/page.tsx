import type { Metadata } from 'next'
import Link from 'next/link'
import { EnquiryBand, PageHero } from '@/components/site/primitives'
import { getMachine, machineHref, primaryModel } from '@/lib/catalog'
import { applicationGroups, sectors } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Applications',
  description:
    'Which Autopack machine fits your product? Applications from talcum, coffee and turmeric powder to honey, shampoo, lube oil, ROPP capping and oral film strips.',
}

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Applications"
        title="Find machines by the product you pack."
        text={`Autopack serves ${sectors.join(', ').toLowerCase()} producers. Each application lists the machines Autopack recommends for it.`}
        crumbs={[{ href: '/applications', label: 'Applications' }]}
      >
        <nav aria-label="Application groups" className="flex flex-wrap gap-2">
          {applicationGroups.map((g) => (
            <Link key={g.id} href={`#${g.id}`} className="rounded-full border border-border px-4 py-1.5 text-sm hover:border-foreground/40">
              {g.title}
            </Link>
          ))}
        </nav>
      </PageHero>

      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-14 md:py-20">
        {applicationGroups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="grid scroll-mt-28 gap-8 lg:grid-cols-[320px_1fr]">
            <div className="flex flex-col gap-3">
              <h2 id={`${g.id}-h`} className="text-3xl font-bold tracking-tight" style={{ fontStretch: '108%' }}>
                {g.title}
              </h2>
              <p className="leading-relaxed text-muted-foreground">{g.text}</p>
            </div>
            <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
              {g.items.map((a) => (
                <li key={a.name} className="grid gap-3 p-5 md:grid-cols-[200px_1fr]">
                  <h3 className="font-semibold">{a.name}</h3>
                  <div className="flex flex-col gap-2">
                    <ul className="flex flex-wrap gap-2">
                      {a.machines.map((slug) => {
                        const m = getMachine(slug)
                        if (!m) return null
                        return (
                          <li key={slug}>
                            <Link
                              href={machineHref(m)}
                              className="inline-flex items-center gap-2 rounded-sm border border-border px-2.5 py-1 text-sm hover:border-primary hover:text-primary"
                            >
                              <span className="font-mono text-xs font-semibold">{primaryModel(m)}</span>
                              <span className="text-muted-foreground">{m.name}</span>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                    {a.note && <p className="text-sm text-muted-foreground">{a.note}</p>}
                  </div>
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
