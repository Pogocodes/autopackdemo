import Image from 'next/image'
import { clientLogos } from '@/lib/company'
import { cn } from '@/lib/utils'

function Row({ logos, reverse, duration }: { logos: string[]; reverse?: boolean; duration: string }) {
  const doubled = [...logos, ...logos]
  return (
    <div className="atlas-logo-track group relative flex overflow-hidden border-y border-ink/10">
      <ul
        className={cn(
          'flex w-max shrink-0 items-center group-hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]',
          reverse ? 'atlas-marquee-reverse' : 'atlas-marquee',
        )}
        style={{ ['--marquee-duration' as string]: duration }}
      >
        {doubled.map((src, i) => (
          <li
            key={`${src}-${i}`}
            aria-hidden={i >= logos.length}
            className="atlas-logo-cell flex h-24 w-48 shrink-0 items-center justify-center border-r border-ink/10 px-5 sm:h-28 sm:w-56"
          >
            <Image
              src={src}
              alt={i >= logos.length ? '' : 'Autopack client logo'}
              width={230}
              height={100}
              className="max-h-16 w-auto max-w-40 object-contain mix-blend-multiply grayscale transition duration-300 hover:grayscale-0"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function LogoMarquee({ rows = 1 }: { rows?: 1 | 2 | 3 }) {
  const per = Math.ceil(clientLogos.length / rows)
  const chunks = Array.from({ length: rows }, (_, i) => clientLogos.slice(i * per, (i + 1) * per))
  return (
    <div className="flex flex-col" role="region" aria-label="Selected Autopack clients">
      {chunks.map((logos, i) => (
        <Row key={i} logos={logos} reverse={i % 2 === 1} duration={`${168 + i * 18}s`} />
      ))}
    </div>
  )
}
