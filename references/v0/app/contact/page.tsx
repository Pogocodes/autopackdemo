import type { Metadata } from 'next'
import { Mail, Phone } from 'lucide-react'
import { EnquiryForm } from '@/components/quote/enquiry-form'
import { PageHero } from '@/components/site/primitives'
import { company } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Autopack Machines — corporate office in Worli, Mumbai; works at Andheri, Dombivli and New Mangalore. Call +91-22-40354800.',
}

export default function ContactPage() {
  const places = [company.office, ...company.works]
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to Autopack."
        text="For a machine-specific quotation, use the quote request so our engineers receive your product and output details."
        crumbs={[{ href: '/contact', label: 'Contact' }]}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:py-20 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <a href={company.phoneHref} className="inline-flex items-center gap-3 text-2xl font-semibold hover:text-primary">
              <Phone className="size-5" aria-hidden="true" /> <span className="font-mono">{company.phone}</span>
            </a>
            <a href={`mailto:${company.email}`} className="inline-flex items-center gap-3 text-lg hover:text-primary">
              <Mail className="size-5" aria-hidden="true" /> <span className="font-mono">{company.email}</span>
            </a>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {places.map((p, i) => (
              <li key={p.label} className="rounded-md border border-border bg-card p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-primary">{i === 0 ? 'Corporate office' : 'Works'}</p>
                <h2 className="mt-1 font-semibold">{p.label}</h2>
                <address className="mt-2 text-sm not-italic leading-relaxed text-muted-foreground">
                  {p.lines.map((l) => <span key={l} className="block">{l}</span>)}
                </address>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-md border border-border bg-card p-6 md:p-8">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">General enquiry</h2>
          <EnquiryForm kind="general" />
        </div>
      </section>
    </>
  )
}
