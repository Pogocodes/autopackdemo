'use client'

import { useMemo, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type MarqueeProps = ComponentPropsWithoutRef<'div'> & {
  reverse?: boolean
  pauseOnHover?: boolean
  children: ReactNode
  vertical?: boolean
  repeat?: number
  ariaLabel?: string
  ariaLive?: 'off' | 'polite' | 'assertive'
  ariaRole?: string
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 3,
  ariaLabel,
  ariaLive = 'off',
  ariaRole = 'marquee',
  ...props
}: MarqueeProps) {
  const copies = useMemo(
    () => Array.from({ length: Math.max(2, repeat) }, (_, index) => (
      <div
        key={index}
        aria-hidden={index > 0 ? true : undefined}
        className={cn(
          'flex shrink-0 justify-around',
          vertical ? 'flex-col [gap:var(--gap)]' : 'flex-row [gap:var(--gap)]',
          !vertical && 'animate-marquee',
          vertical && 'animate-marquee-vertical',
          pauseOnHover && 'group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]',
          reverse && '[animation-direction:reverse]',
        )}
      >
        {children}
      </div>
    )),
    [children, pauseOnHover, repeat, reverse, vertical],
  )

  return (
    <div
      {...props}
      data-slot="marquee"
      className={cn(
        'group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]',
        vertical ? 'flex-col' : 'flex-row',
        className,
      )}
      aria-label={ariaLabel}
      aria-live={ariaLive}
      role={ariaRole}
      tabIndex={props.tabIndex ?? 0}
    >
      {copies}
    </div>
  )
}
