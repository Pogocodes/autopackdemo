'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export function HeroVideo() {
  const wrapper = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!wrapper.current) return
    let observer: IntersectionObserver | undefined
    const observeHero = () => {
      if (media.matches || observer || !wrapper.current) return
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer?.disconnect()
          observer = undefined
        }
      }, { rootMargin: '120px' })
      observer.observe(wrapper.current)
    }
    const handleMotionChange = () => {
      if (media.matches) {
        video.current?.pause()
        setActive(false)
        observer?.disconnect()
        observer = undefined
      } else observeHero()
    }
    observeHero()
    media.addEventListener('change', handleMotionChange)
    return () => { observer?.disconnect(); media.removeEventListener('change', handleMotionChange) }
  }, [])

  useEffect(() => {
    const node = video.current
    if (!active || !node) return
    node.src = '/videos/autopack-hero.mp4'
    node.load()
    void node.play().catch(() => undefined)
  }, [active])

  return (
    <div className="atlas-hero-video" ref={wrapper}>
      <Image src="/img/plant/2.jpg" alt="Monoblock liquid filling and capping machinery on a production floor" fill priority sizes="(min-width: 1100px) 62vw, 100vw" className="atlas-hero__image" />
      <video ref={video} className="atlas-hero-video__media" muted loop playsInline autoPlay preload="none" aria-hidden="true" poster="/img/plant/2.jpg" />
      <div className="atlas-hero-video__tint" aria-hidden="true" />
    </div>
  )
}
