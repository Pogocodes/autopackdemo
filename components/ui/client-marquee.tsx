import type { CSSProperties } from 'react'
import { Marquee } from '@/components/ui/marquee'

type LayoutProps = {
  items: string[]
  columns: 2 | 3 | 4
  breakpoint: 'mobile' | 'tablet' | 'desktop'
}

function splitIntoColumns(items: string[], columnCount: number) {
  return Array.from({ length: columnCount }, (_, column) => {
    const start = Math.floor((items.length * column) / columnCount)
    const end = Math.floor((items.length * (column + 1)) / columnCount)
    return items.slice(start, end)
  })
}

function ClientColumns({ items, columns, breakpoint }: LayoutProps) {
  return (
    <div className={`client-marquee__layout client-marquee__layout--${breakpoint}`} aria-hidden="true">
      {splitIntoColumns(items, columns).map((columnItems, columnIndex) => (
        <Marquee
          aria-hidden="true"
          ariaRole="presentation"
          pauseOnHover
          repeat={3}
          reverse={columnIndex % 2 === 1}
          vertical
          tabIndex={-1}
          className="client-marquee__column [--duration:42s] [--gap:.65rem]"
          key={`${breakpoint}-${columnIndex}`}
          style={{
            ['--column-index' as string]: columnIndex,
            ['--duration' as string]: `${42 + columnIndex * 4}s`,
          } as CSSProperties}
        >
          {columnItems.map((name) => <div className="client-marquee__item" key={name}>{name}</div>)}
        </Marquee>
      ))}
    </div>
  )
}

export function ClientMarquee({ title, items }: { title: string; items: string[] }) {
  const sorted = [...items].sort((a, b) => a.localeCompare(b))

  return (
    <section className="client-showcase" aria-labelledby={`client-heading-${title.toLowerCase().replaceAll(' ', '-')}`}>
      <div className="client-showcase__head">
        <div>
          <p className="font-mono text-xs uppercase tracking-[.18em] text-primary">Autopack published list</p>
          <h2 id={`client-heading-${title.toLowerCase().replaceAll(' ', '-')}`}>{title}</h2>
        </div>
        <span>{items.length}<small> companies listed</small></span>
      </div>

      <ul className="client-marquee__accessible" aria-label={`${title}, full client list`}>
        {sorted.map((name) => <li key={name}>{name}</li>)}
      </ul>

      <div className="client-marquee" role="group" tabIndex={0} aria-label={`${title} names scroll in columns; focus or hover to pause`}>
        <ClientColumns items={sorted} columns={4} breakpoint="desktop" />
        <ClientColumns items={sorted} columns={3} breakpoint="tablet" />
        <ClientColumns items={sorted} columns={2} breakpoint="mobile" />
        <ul className="client-marquee__static" aria-hidden="true">
          {sorted.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </div>
    </section>
  )
}

