import type { Metadata } from 'next'
import { MachineFinder } from '@/components/finder/machine-finder'
import { PageHero } from '@/components/site/primitives'
import { company } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Find Your Machine',
  description:
    'Tell us what you pack, the pack format and your target output. The Autopack machine finder recommends suitable machines from the published catalogue and explains why.',
}

export default function FindYourMachinePage() {
  return (
    <>
      <PageHero
        eyebrow="Machine finder"
        title="Describe your product. We’ll shortlist the machines."
        text="Recommendations are matched against Autopack’s published specifications. Each suggestion shows why it fits — and where output or suitability must be confirmed with our engineers."
        crumbs={[{ href: '/find-your-machine', label: 'Find your machine' }]}
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:py-16 lg:grid-cols-[1fr_280px]">
        <MachineFinder />
        <aside className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
          <h2 className="font-mono text-xs uppercase tracking-wider text-foreground">How matching works</h2>
          <p>Machines are filtered by the operation you need and the product you pack, then ranked on pack format and whether their rated output meets your target.</p>
          <p>Where a machine’s output depends on fill volume or viscosity, it is flagged for confirmation rather than guessed.</p>
          <p>
            Not sure? Call{' '}
            <a href={company.phoneHref} className="font-mono text-foreground underline-offset-4 hover:underline">
              {company.phone}
            </a>
            .
          </p>
        </aside>
      </section>
    </>
  )
}
