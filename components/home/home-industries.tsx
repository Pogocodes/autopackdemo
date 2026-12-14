import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { applicationGroups, sectors } from '@/lib/company'

export function HomeIndustries() {
  return (
    <section className="atlas-applications">
      <div className="atlas-applications__top">
        <p className="atlas-kicker"><span>04 / Applications</span></p>
        <div><h2>Start with what<br /><em>you need to pack.</em></h2><p>Browse the published applications and sectors represented in Autopack’s product information.</p></div>
      </div>
      <div className="atlas-applications__body">
        <div className="atlas-applications__sectors"><span>Industries listed by Autopack</span><ul>{sectors.map((sector) => <li key={sector}>{sector}</li>)}</ul></div>
        <div className="atlas-applications__groups">
          {applicationGroups.map((group, index) => (
            <Link key={group.id} href={`/applications#${group.id}`} className="atlas-applications__row"><span className="atlas-applications__index">0{index + 1}</span><span><strong>{group.title}</strong><small>{group.text}</small></span><ArrowUpRight size={18} aria-hidden="true" /></Link>
          ))}
          <Link href="/applications" className="atlas-applications__all">All applications <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
