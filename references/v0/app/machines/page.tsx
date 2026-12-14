import type { Metadata } from 'next'
import { CatalogueBrowser } from '@/components/catalogue/catalogue-browser'
import { EnquiryBand, PageHero } from '@/components/site/primitives'
import { machines } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Machine Catalogue',
  description:
    'Browse Autopack filling, capping, wrapping, monoblock and auxiliary packaging machines. Search by model number, machine type or the product you pack.',
}

export default function MachinesPage() {
  return (
    <>
      <PageHero
        eyebrow="Machine catalogue"
        title="Every Autopack machine, searchable by model or product."
        text="Search by model number, machine type or what you pack. Specifications are taken from Autopack’s published data; machines still awaiting full details are marked."
        crumbs={[{ href: '/machines', label: 'Machines' }]}
      />
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <CatalogueBrowser machines={machines} />
      </section>
      <EnquiryBand />
    </>
  )
}
