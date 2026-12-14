import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary', className)}>
      <span className="inline-block h-px w-6 bg-current" aria-hidden="true" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  className,
  invert,
}: {
  eyebrow?: string
  title: string
  text?: string
  className?: string
  invert?: boolean
}) {
  return (
    <div className={cn('flex max-w-3xl flex-col gap-4', className)}>
      {eyebrow && <Eyebrow className={invert ? 'text-signal' : undefined}>{eyebrow}</Eyebrow>}
      <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl" style={{ fontStretch: '108%' }}>
        {title}
      </h2>
      {text && (
        <p className={cn('text-pretty text-lg leading-relaxed', invert ? 'text-ink-foreground/75' : 'text-muted-foreground')}>
          {text}
        </p>
      )}
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  text,
  children,
  crumbs,
}: {
  eyebrow: string
  title: string
  text?: string
  children?: React.ReactNode
  crumbs?: { href: string; label: string }[]
}) {
  return (
    <section className="atlas-page-hero border-b border-border bg-card">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-6 px-6 py-12 md:px-10 md:py-16 lg:px-16">
        {crumbs && (
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  <Link href={c.href} className="hover:text-foreground">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="atlas-page-hero__content">
          <Eyebrow>{eyebrow}</Eyebrow>
          <div>
            <h1 className="max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl" style={{ fontStretch: '110%' }}>{title}</h1>
            {text && <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{text}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CtaLink({
  href,
  children,
  variant = 'primary',
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'signal' | 'ghost-invert'
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors',
        variant === 'primary' && 'bg-primary text-primary-foreground hover:bg-primary/90',
        variant === 'outline' && 'border border-foreground/20 bg-card text-foreground hover:border-foreground/50',
        variant === 'signal' && 'bg-signal text-signal-foreground hover:bg-signal/90',
        variant === 'ghost-invert' && 'border border-ink-foreground/25 text-ink-foreground hover:border-ink-foreground/60',
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  )
}

export function EnquiryBand({
  title = 'Not sure which machine fits your line?',
  text = 'Tell us what you pack, the container you use and the output you need. Autopack’s engineers will recommend a configuration — from a single machine to a turnkey line.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="bg-signal text-ink">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-8 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-10 md:py-16 lg:px-16">
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em]">Start a technical conversation</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="max-w-2xl leading-relaxed text-ink/75">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink href="/find-your-machine" variant="signal">
            Find your machine
          </CtaLink>
          <CtaLink href="/quote" variant="ghost-invert">
            Request a quote
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
