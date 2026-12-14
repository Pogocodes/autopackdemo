import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { categories, machinesIn } from '@/lib/catalog'

export function HomeCategories() {
  return (
    <section className="atlas-section atlas-range" id="machine-range">
      <div className="atlas-section__head">
        <p className="atlas-kicker"><span>01 / The machine atlas</span></p>
        <div>
          <h2>Five families.<br /><em>One production floor.</em></h2>
          <p className="atlas-section__lede">Explore the equipment by the task it performs. Each family opens into the published machine range.</p>
        </div>
      </div>
      <div className="atlas-range__grid">
        {categories.map((category, index) => (
          <Link
            href={`/machines/${category.id}`}
            key={category.id}
            className={`atlas-range__item atlas-range__item--${index + 1}`}
          >
            <div className="atlas-range__photo">
              <Image src={category.image} alt="" fill sizes="(min-width: 900px) 33vw, 100vw" className="atlas-range__img" />
              <span className="atlas-range__number">0{index + 1}</span>
              <span className="atlas-range__arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
            </div>
            <div className="atlas-range__caption">
              <div><h3>{category.name}</h3><p>{category.short}</p></div>
              <span className="atlas-range__count">{machinesIn(category.id).length} machines</span>
            </div>
          </Link>
        ))}
      </div>
      <div className="atlas-range__foot"><span>Explore by machine family</span><Link href="/machines">View complete catalogue <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    </section>
  )
}
