"use client"

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Machine } from '@/lib/catalog'

export default function AnimatedScroll({ machines }: { machines: Machine[] }) {
  const [currentPage, setCurrentPage] = useState(0)
  const currentPageRef = useRef(0)
  currentPageRef.current = currentPage
  const rootRef = useRef<HTMLDivElement>(null)
  const scrolling = useRef(false)
  const count = machines.length
  const navigate = useCallback((step: -1 | 1) => setCurrentPage((page) => Math.min(count - 1, Math.max(0, page + step))), [count])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let timer: ReturnType<typeof setTimeout> | undefined
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 12 || scrolling.current) return
      const step = event.deltaY > 0 ? 1 : -1
      if ((step < 0 && currentPageRef.current === 0) || (step > 0 && currentPageRef.current === count - 1)) return
      event.preventDefault()
      scrolling.current = true
      navigate(step)
      timer = setTimeout(() => { scrolling.current = false }, 850)
    }
    root.addEventListener('wheel', onWheel, { passive: false })
    return () => { root.removeEventListener('wheel', onWheel); if (timer) clearTimeout(timer) }
  }, [count, navigate])

  if (!count) return null
  return (
    <div ref={rootRef} className="atlas-adventure" role="region" aria-label="Featured machines. Scroll or use the arrow controls to browse." tabIndex={0}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
        event.preventDefault()
        navigate(event.key === 'ArrowDown' ? 1 : -1)
      }}>
      <div className="atlas-adventure__stage">
        {machines.map((machine, index) => {
          const active = currentPage === index
          const imageLeft = index % 2 === 0
          const image = <div className="atlas-adventure__image-panel">
            {machine.images[0] ? <Image src={machine.images[0]} alt={machine.name} fill sizes="(min-width: 800px) 50vw, 100vw" className="atlas-adventure__image" priority={index === 0} /> : <div className="atlas-image-pending">Machine photograph not available</div>}
            <span className="atlas-adventure__image-label">Machine {String(index + 1).padStart(2, '0')}</span>
          </div>
          const copy = <div className="atlas-adventure__copy-panel">
            <p className="atlas-adventure__model">{machine.models.join(' / ') || 'Featured machine'}</p>
            <h3>{machine.name}</h3>
            <p className="atlas-adventure__summary">{machine.summary}</p>
            <Link href={`/machines/${machine.category}/${machine.slug}`} className="atlas-adventure__link">Explore machine <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          return <div key={machine.slug} className="atlas-adventure__page" aria-hidden={!active} inert={!active}>
            <div className="atlas-adventure__half atlas-adventure__half--left" style={{ transform: active ? 'translateY(0)' : imageLeft ? 'translateY(100%)' : 'translateY(-100%)' }}>{imageLeft ? image : copy}</div>
            <div className="atlas-adventure__half atlas-adventure__half--right" style={{ transform: active ? 'translateY(0)' : imageLeft ? 'translateY(-100%)' : 'translateY(100%)' }}>{imageLeft ? copy : image}</div>
          </div>
        })}
      </div>
      <div className="atlas-adventure__controls">
        <span className="atlas-adventure__counter">{String(currentPage + 1).padStart(2, '0')} <i>/</i> {String(count).padStart(2, '0')}</span>
        <div className="atlas-adventure__progress" aria-hidden="true">{machines.map((machine, index) => <span key={machine.slug} className={index <= currentPage ? 'is-active' : ''} />)}</div>
        <div className="atlas-adventure__buttons">
          <button type="button" onClick={() => navigate(-1)} disabled={currentPageRef.current === 0} aria-label="Previous machine"><ArrowLeft size={17} /></button>
          <button type="button" onClick={() => navigate(1)} disabled={currentPageRef.current === count - 1} aria-label="Next machine"><ArrowRight size={17} /></button>
        </div>
      </div>
      <span className="atlas-adventure__hint"><ArrowDown size={13} aria-hidden="true" /> Scroll to explore</span>
    </div>
  )
}
