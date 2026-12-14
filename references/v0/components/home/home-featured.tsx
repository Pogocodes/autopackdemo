import { MachineCard } from '@/components/site/machine-card'
import { CtaLink, SectionHeading } from '@/components/site/primitives'
import { getMachine } from '@/lib/catalog'

const featured = [
  'cf-45-automatic-cream-filling-machine',
  'rpf-4-automatic-rotary-powder-filling-machine',
  'ac-rotary-multi-head-screw-capping-machine',
  'fs-80-oral-strip-packing-machine',
]

export function HomeFeatured() {
  const list = featured.map(getMachine).filter((m) => m !== undefined)
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow="On the shop floor" title="Machines in production today" />
        <CtaLink href="/machines" variant="outline">
          All machines
        </CtaLink>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((m) => (
          <li key={m.slug}>
            <MachineCard machine={m} />
          </li>
        ))}
      </ul>
    </section>
  )
}
