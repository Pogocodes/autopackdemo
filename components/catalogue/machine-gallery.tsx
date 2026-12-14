'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '@/lib/utils'

export function MachineGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0)
  if (!images.length) {
    return (
      <div className="flex aspect-square flex-col items-center justify-center gap-3 rounded-md border border-dashed border-border bg-steel text-muted-foreground">
        <ImageOff className="size-8" aria-hidden="true" />
        <p className="font-mono text-xs uppercase tracking-wider">Photograph awaiting publication</p>
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-3">
      <div className="atlas-product-gallery__main relative aspect-[4/3] overflow-hidden bg-steel">
        <Image src={images[active]} alt={alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain p-5" />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3" role="group" aria-label="Choose image">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={cn(
                'relative size-20 overflow-hidden border-2 bg-steel',
                active === i ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100',
              )}
            >
              <Image src={src} alt={`View ${i + 1}`} fill sizes="80px" className="object-contain p-1" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
