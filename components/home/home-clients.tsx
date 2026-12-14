import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { LogoMarquee } from '@/components/site/logo-marquee'

export function HomeClients() {
  return (
    <section className="atlas-clients">
      <div className="atlas-clients__heading">
        <p className="atlas-kicker"><span>06 / Clientele</span></p>
        <div><h2>Names from the<br /><em>Autopack client list.</em></h2><Link href="/clientele">Explore clientele <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        <p className="atlas-clients__caption">Client names are published by Autopack. Logo artwork is shown without inferred name mapping.</p>
      </div>
      <LogoMarquee rows={1} />
    </section>
  )
}
