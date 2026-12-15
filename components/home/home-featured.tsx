import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import AnimatedScroll from '@/components/ui/animated-scroll'
import { getMachine } from '@/lib/catalog'

const featured = [
  'cf-45-automatic-cream-filling-machine',
  'rpf-4-automatic-rotary-powder-filling-machine',
  'ac-rotary-multi-head-screw-capping-machine',
  'fs-80-oral-strip-packing-machine',
]

export function HomeFeatured() {
  const machines = featured.map(getMachine).filter((machine) => machine !== undefined)
  if (machines.length === 0) return null
  return (
    <section className="atlas-featured">
      <div className="atlas-featured__head">
        <p className="atlas-kicker"><span>Machines in focus</span></p>
        <h2>Designed around<br /><em>the product and process.</em></h2>
        <Link href="/machines" className="atlas-text-link">Browse all machines <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <AnimatedScroll machines={machines} />
    </section>
  )
}
