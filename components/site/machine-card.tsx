import Image from 'next/image'
import Link from 'next/link'
import { ImageOff } from 'lucide-react'
import { categories, type Machine, machineHref, modelLabel, primaryModel } from '@/lib/catalog'
import { cn } from '@/lib/utils'

export function MachinePhoto({ machine, className, sizes }: { machine: Machine; className?: string; sizes?: string }) {
  const src = machine.images[0]
  return (
    <div className={cn('relative aspect-[4/3] overflow-hidden bg-steel', className)}>
      {src ? (
        <Image
          src={src}
          alt={`${machine.name} (${modelLabel(machine)})`}
          fill
          sizes={sizes ?? '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'}
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
          <ImageOff className="size-6" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-wider">Photograph pending</span>
        </div>
      )}
    </div>
  )
}

export function StatusBadge({ machine }: { machine: Machine }) {
  if (machine.dataStatus === 'complete') return null
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider',
        machine.dataStatus === 'pending' ? 'bg-foreground/10 text-foreground' : 'bg-signal/25 text-foreground',
      )}
    >
      {machine.dataStatus === 'pending' ? 'Details pending' : 'Partial data'}
    </span>
  )
}

export function MachineCard({ machine }: { machine: Machine }) {
  const family = categories.find((category) => category.id === machine.category)?.name
  return (
    <Link
      href={machineHref(machine)}
      className="group flex h-full flex-col overflow-hidden border-b border-border bg-transparent transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative">
        <MachinePhoto machine={machine} />
        <span className="absolute left-3 top-3 bg-ink px-2 py-1 font-mono text-xs font-semibold text-ink-foreground">
          {primaryModel(machine)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          {family && <span className="font-mono text-[11px] uppercase tracking-wider text-primary">{family.replace(' Machines', '')}</span>}
          {machine.automation && (
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{machine.automation}</span>
          )}
          <StatusBadge machine={machine} />
        </div>
        <h3 className="text-pretty text-lg font-semibold leading-snug">{machine.name}</h3>
        <p className="font-mono text-xs text-muted-foreground">{modelLabel(machine)}</p>
        {machine.match.outputLabel && (
          <p className="mt-auto border-t border-border pt-3 text-sm">
            <span className="text-muted-foreground">Output · </span>
            <span className="font-medium">{machine.match.outputLabel}</span>
          </p>
        )}
      </div>
    </Link>
  )
}
