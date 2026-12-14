import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { infrastructure } from '@/lib/company'

export function HomeCapability() {
  return (
    <section className="atlas-capability">
      <div className="atlas-capability__photo">
        <Image src={infrastructure.photos[0]} alt="Autopack manufacturing facility" fill sizes="(min-width: 900px) 58vw, 100vw" className="atlas-capability__img" />
        <span className="atlas-capability__stamp">Autopack / Manufacturing</span>
      </div>
      <div className="atlas-capability__copy">
        <p className="atlas-kicker"><span>05 / The making of a machine</span></p>
        <h2>Engineering starts<br />before the <em>assembly.</em></h2>
        <p>{infrastructure.intro} The company’s published information also describes an in-house tool room and innovation centre.</p>
        <div className="atlas-capability__facts"><div><strong>1978</strong><span>Company established</span></div><div><strong>3</strong><span>Works locations listed</span></div></div>
        <div className="atlas-capability__links"><Link href="/infrastructure">Explore infrastructure <ArrowUpRight size={16} aria-hidden="true" /></Link><Link href="/services">Services & spare parts <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      </div>
    </section>
  )
}
