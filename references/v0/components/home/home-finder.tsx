import { MachineFinder } from '@/components/finder/machine-finder'
import { SectionHeading } from '@/components/site/primitives'

export function HomeFinder() {
  return (
    <section className="border-y border-border bg-steel">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Find your machine"
            title="Answer four questions. Get a shortlist."
            text="Tell us what you pack, the pack format and your target output. Recommendations are matched against Autopack’s published specifications — with the reasons shown, so you can judge the fit yourself."
          />
          <ul className="flex flex-col gap-2 font-mono text-sm text-muted-foreground">
            <li>→ Matches the closest sufficient capacity</li>
            <li>→ Flags where output must be confirmed</li>
            <li>→ Sends your answers with your enquiry</li>
          </ul>
        </div>
        <MachineFinder compact />
      </div>
    </section>
  )
}
