import { MachineFinder } from '@/components/finder/machine-finder'

export function HomeFinder() {
  return (
    <section className="atlas-finder">
      <div className="atlas-finder__intro">
        <p className="atlas-kicker"><span>03 / Find a machine</span></p>
        <h2>A clearer route<br />from product to <em>machine.</em></h2>
        <p>Answer a few practical questions. Recommendations are matched against the machine information Autopack has published.</p>
        <span className="atlas-finder__note">Published data only / confirm final fit with Autopack</span>
      </div>
      <div className="atlas-finder__panel"><MachineFinder compact /></div>
    </section>
  )
}
