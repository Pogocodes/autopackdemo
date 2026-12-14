import Link from 'next/link'
import { categories } from '@/lib/catalog'
import { company } from '@/lib/company'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <p className="text-2xl font-bold tracking-tight" style={{ fontStretch: '112%' }}>
            AUTOPACK
          </p>
          <p className="text-sm leading-relaxed text-ink-foreground/70">
            One-stop packaging solutions since 1978. Automatic and semi-automatic packaging machinery, designed and
            built in Mumbai and Mangalore.
          </p>
        </div>

        <div>
          <h2 className="font-mono text-xs uppercase tracking-wider text-signal">Machines</h2>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/machines/${c.id}`} className="text-ink-foreground/80 hover:text-ink-foreground">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/find-your-machine" className="text-ink-foreground/80 hover:text-ink-foreground">
                Find your machine
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-xs uppercase tracking-wider text-signal">Company</h2>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {[
              ['/about', 'About us'],
              ['/applications', 'Applications & industries'],
              ['/infrastructure', 'Infrastructure'],
              ['/services', 'Services & spares'],
              ['/clientele', 'Clientele'],
              ['/contact', 'Contact'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-ink-foreground/80 hover:text-ink-foreground">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-xs uppercase tracking-wider text-signal">Corporate office</h2>
          <address className="mt-4 flex flex-col gap-1 text-sm not-italic leading-relaxed text-ink-foreground/80">
            <span>{company.name}</span>
            {company.office.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
            <a href={company.phoneHref} className="mt-3 font-mono hover:text-signal">
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="font-mono hover:text-signal">
              {company.email}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-ink-foreground/60 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {company.name} All rights reserved.</p>
          <p className="font-mono">Works: Mumbai · Dombivli · New Mangalore</p>
        </div>
      </div>
    </footer>
  )
}
