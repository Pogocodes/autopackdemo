import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getMachine } from '@/lib/catalog'

const featured = [
  'cf-45-automatic-cream-filling-machine',
  'rpf-4-automatic-rotary-powder-filling-machine',
  'ac-rotary-multi-head-screw-capping-machine',
  'fs-80-oral-strip-packing-machine',
]

export function HomeFeatured() {
  const [lead, ...others] = featured.map(getMachine).filter((machine) => machine !== undefined)
  if (!lead) return null

  return (
    <section className="atlas-featured">
      <div className="atlas-featured__head">
        <p className="atlas-kicker"><span>02 / Machines in focus</span></p>
        <h2>Designed around<br /><em>the product and process.</em></h2>
        <Link href="/machines" className="atlas-text-link">Browse all machines <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="atlas-featured__layout">
        <Link href={`/machines/${lead.category}/${lead.slug}`} className="atlas-featured__lead">
          <div className="atlas-featured__lead-photo">
            {lead.images[0] ? <Image src={lead.images[0]} alt={lead.name} fill sizes="(min-width: 900px) 58vw, 100vw" className="atlas-featured__lead-img" /> : <div className="atlas-image-pending">Machine photograph not available</div>}
            <span className="atlas-featured__photo-label">Featured machine / 01</span>
            <span className="atlas-featured__photo-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
          </div>
          <div className="atlas-featured__lead-caption"><div><p>{lead.models.join(' / ')}</p><h3>{lead.name}</h3></div><span>View machine <ArrowUpRight size={16} aria-hidden="true" /></span></div>
        </Link>
        <div className="atlas-featured__list" aria-label="More selected machines">
          {others.map((machine, index) => (
            <Link href={`/machines/${machine.category}/${machine.slug}`} className="atlas-featured__row" key={machine.slug}>
              <span className="atlas-featured__row-num">0{index + 2}</span>
              <span className="atlas-featured__thumb">
                {machine.images[0] ? <Image src={machine.images[0]} alt="" fill sizes="120px" className="atlas-featured__thumb-img" /> : <span className="atlas-image-pending">Image pending</span>}
              </span>
              <span className="atlas-featured__row-copy"><small>{machine.models.join(' / ') || 'Model details pending'}</small><strong>{machine.name}</strong></span>
              <ArrowUpRight className="atlas-featured__row-arrow" size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
