import type { Metadata } from 'next'
import { Mail, Phone } from 'lucide-react'
import { EnquiryForm } from '@/components/quote/enquiry-form'
import { PageHero } from '@/components/site/primitives'
import { getMachine, primaryModel } from '@/lib/catalog'
import { company } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Request a quote',
  description: 'Request a quotation for Autopack filling, capping, sealing and wrapping machines. Share your product, container and output and our engineers will respond.',
}

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ machine?: string; requirements?: string }>
}) {
  const { machine: slug, requirements } = await searchParams
  const machine = slug ? getMachine(slug) : undefined
  const reqs = typeof requirements === 'string' ? requirements.slice(0, 600) : undefined

  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title={machine ? `Quotation for ${machine.name}` : 'Tell us about your line.'}
        text="The more we know about your product, container and target output, the more precise our recommendation and price will be."
        crumbs={[{ href: '/quote', label: 'Request a quote' }]}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:py-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-md border border-border bg-card p-6 md:p-8">
          <EnquiryForm
            kind="quote"
            machine={machine ? { slug: machine.slug, name: `${machine.name} (${primaryModel(machine)})` } : undefined}
            requirements={reqs}
          />
        </div>
        <aside className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold tracking-tight">What happens next</h2>
            <ol className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
              <li><span className="font-mono text-primary">1.</span> A sales engineer reviews your product and pack details.</li>
              <li><span className="font-mono text-primary">2.</span> We recommend a machine or full line configuration, and may ask for samples.</li>
              <li><span className="font-mono text-primary">3.</span> You receive a techno-commercial offer.</li>
            </ol>
          </div>
          <div className="flex flex-col gap-3 rounded-md border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">Prefer to talk?</p>
            <a href={company.phoneHref} className="inline-flex items-center gap-3 font-semibold hover:text-primary">
              <Phone className="size-4" aria-hidden="true" /> <span className="font-mono">{company.phone}</span>
            </a>
            <a href={`mailto:${company.email}`} className="inline-flex items-center gap-3 hover:text-primary">
              <Mail className="size-4" aria-hidden="true" /> <span className="font-mono text-sm">{company.email}</span>
            </a>
          </div>
        </aside>
      </section>
    </>
  )
}
