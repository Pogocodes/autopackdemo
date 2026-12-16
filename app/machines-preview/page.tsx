import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MachineMotionPreview } from "@/components/machines/machine-motion-preview";
import { machines } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Machine display preview · Autopack",
  description:
    "An isolated motion design preview using Autopack’s published CF-70 machine content.",
};

export default function MachineMotionPreviewPage() {
  const machine = machines.find(
    ({ slug }) => slug === "cf-70-automatic-twin-head-cream-filling-machine",
  );

  if (!machine) notFound();

  return (
    <main className="machine-motion-preview">
      <div className="machine-motion-preview__bar">
        <Link href="/machines" aria-label="Back to all machines">
          <ArrowLeft size={15} aria-hidden="true" /> Machines
        </Link>
        <span>
          Motion prototype <i /> CF-70 only
        </span>
      </div>
      <MachineMotionPreview machine={machine} />
    </main>
  );
}
