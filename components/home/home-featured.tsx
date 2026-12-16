import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CircularSplitRoll from "@/components/ui/circular-split-roll";
import { getMachine } from "@/lib/catalog";

const atlasMachineSlugs = [
  "cf-45-automatic-cream-filling-machine",
  "rpf-4-automatic-rotary-powder-filling-machine",
  "lf-100-pneumatic-liquid-piston-filler",
  "ac-rotary-multi-head-screw-capping-machine",
  "aw-120-carton-overwrapping-machine",
  "fs-80-oral-strip-packing-machine",
  "fsc-50-monoblock-foil-sealing-capping-machine",
  "cw-20-collating-overwrapping-machine",
];

const atlasMachines = atlasMachineSlugs.map((slug) => {
  const machine = getMachine(slug);
  if (!machine)
    throw new Error(
      `Machine Atlas references an unknown catalogue entry: ${slug}`,
    );
  if (!machine.images[0])
    throw new Error(
      `Machine Atlas entry is missing its catalogue image: ${slug}`,
    );
  return machine;
});

export function HomeFeatured() {
  return (
    <section className="atlas-featured">
      <div className="atlas-featured__head">
        <p className="atlas-kicker">
          <span>Machine Atlas</span>
        </p>
        <h2>
          Designed around
          <br />
          <em>the product and process.</em>
        </h2>
        <Link href="/machines" className="atlas-text-link">
          Browse all machines <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <CircularSplitRoll machines={atlasMachines} />
    </section>
  );
}
