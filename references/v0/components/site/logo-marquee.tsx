import Image from 'next/image'
import { clientLogos } from '@/lib/company'
import { cn } from '@/lib/utils'

function Row({ logos, reverse, duration }: { logos: string[]; reverse?: boolean; duration: string }) {
  const doubled = [...logos, ...logos]
  return (
    <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <ul
        className={cn(
          'flex w-max shrink-0 items-center gap-4 group-hover:[animation-play-state:paused]',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        )}
        style={{ ['--marquee-duration' as string]: duration }}
      >
        {doubled.map((src, i) => (
          <li
            key={`${src}-${i}`}
            aria-hidden={i >= logos.length}
            className="flex h-20 w-44 shrink-0 items-center justify-center rounded-md border border-border bg-card px-4"
          >
            <Image
              src={src}
              alt={i >= logos.length ? '' : 'Autopack client logo'}
              width={230}
              height={100}
              className="h-14 w-auto object-contain grayscale transition hover:grayscale-0"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function LogoMarquee({ rows = 2 }: { rows?: 1 | 2 | 3 }) {
  const per = Math.ceil(clientLogos.length / rows)
  const chunks = Array.from({ length: rows }, (_, i) => clientLogos.slice(i * per, (i + 1) * per))
  return (
    <div className="flex flex-col gap-4" role="region" aria-label="Selected Autopack clients">
      {chunks.map((logos, i) => (
        <Row key={i} logos={logos} reverse={i % 2 === 1} duration={`${70 + i * 12}s`} />
      ))}
    </div>
  )
}
