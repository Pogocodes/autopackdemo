'use client'

import type { CSSProperties, PointerEvent, ReactNode } from 'react'

export type GlowColor = 'blue' | 'purple' | 'green' | 'red' | 'orange'
export type GlowSize = 'sm' | 'md' | 'lg'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
  glowColor?: GlowColor
  size?: GlowSize
  width?: string | number
  height?: string | number
  customSize?: boolean
}

const glowColorMap: Record<GlowColor, string> = {
  blue: '#244de3',
  purple: '#7758ca',
  green: '#4c8a68',
  red: '#c34b47',
  orange: '#e36b43',
}

const sizeMap: Record<GlowSize, string> = {
  sm: 'spotlight-card--sm',
  md: 'spotlight-card--md',
  lg: 'spotlight-card--lg',
}

function toCssLength(value: string | number) {
  return typeof value === 'number' ? `${value}px` : value
}

export function SpotlightCard({
  children,
  className = '',
  glowColor = 'blue',
  size = 'md',
  width,
  height,
  customSize = false,
}: SpotlightCardProps) {
  const style: CSSProperties = {
    '--spotlight-color': glowColorMap[glowColor],
    ...(width !== undefined ? { width: toCssLength(width) } : {}),
    ...(height !== undefined ? { height: toCssLength(height) } : {}),
  } as CSSProperties

  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return

    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`)
  }

  return (
    <div
      className={`spotlight-card ${customSize ? '' : sizeMap[size]} ${className}`}
      data-spotlight-card
      onPointerMove={trackPointer}
      style={style}
    >
      <div className="spotlight-card__content">{children}</div>
    </div>
  )
}
