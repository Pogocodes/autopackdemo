'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export function HeroVideo() {
  const wrapper = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const compact = window.matchMedia('(max-width: 639px)')
    if (!wrapper.current) return
    let observer: IntersectionObserver | undefined
    const observeHero = () => {
      if (media.matches || compact.matches || observer || !wrapper.current) return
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
      if (media.matches || compact.matches) {
        video.current?.pause()
        video.current?.removeAttribute('src')
        video.current?.load()
        setActive(false)
        observer?.disconnect()
        observer = undefined
      } else observeHero()
    }
    observeHero()
    media.addEventListener('change', handleMotionChange)
    compact.addEventListener('change', handleMotionChange)
    return () => {
      observer?.disconnect()
      media.removeEventListener('change', handleMotionChange)
      compact.removeEventListener('change', handleMotionChange)
    }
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
      <Image src="/img/plant/2.jpg" alt="" fill priority sizes="100vw" className="atlas-hero__image" />
      <video ref={video} className="atlas-hero-video__media" muted loop playsInline autoPlay preload="none" aria-hidden="true" poster="/img/plant/2.jpg" />
      <div className="atlas-hero-video__tint" aria-hidden="true" />
    </div>
  )
}
