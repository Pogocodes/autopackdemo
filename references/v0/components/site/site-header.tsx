'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { categories } from '@/lib/catalog'
import { company } from '@/lib/company'
import { cn } from '@/lib/utils'

const companyLinks = [
  { href: '/about', label: 'About Autopack' },
  { href: '/infrastructure', label: 'Infrastructure' },
  { href: '/services', label: 'Services & Spares' },
  { href: '/clientele', label: 'Clientele' },
]

const primary = [
  { href: '/applications', label: 'Applications' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      <div className="hidden border-b border-border bg-ink text-ink-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 font-mono text-xs">
          <span className="text-ink-foreground/70">Packaging machinery manufacturer · Mumbai · Est. 1978</span>
          <div className="flex items-center gap-6">
            <a href={company.phoneHref} className="flex items-center gap-1.5 hover:text-signal">
              <Phone className="size-3" aria-hidden="true" />
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="hover:text-signal">
              {company.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Autopack Machines home">
          <Image src="/img/company/logo.png" alt="Autopack Machines" width={180} height={37} priority className="h-8 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <div className="group relative">
            <Link
              href="/machines"
              className={cn(
                'flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary',
                isActive('/machines') && 'text-primary',
              )}
            >
              Machines <ChevronDown className="size-3.5" aria-hidden="true" />
            </Link>
            <div className="invisible absolute left-0 top-full w-80 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="flex flex-col rounded-md border border-border bg-card p-2 shadow-xl">
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link href={`/machines/${c.id}`} className="flex flex-col rounded px-3 py-2 hover:bg-secondary">
                      <span className="text-sm font-semibold">{c.name}</span>
                      <span className="text-xs text-muted-foreground">{c.short}</span>
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-border pt-1">
                  <Link href="/machines" className="block rounded px-3 py-2 font-mono text-xs uppercase tracking-wider text-primary hover:bg-secondary">
                    Full catalogue →
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <Link
            href="/find-your-machine"
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary',
              isActive('/find-your-machine') && 'text-primary',
            )}
          >
            Find your machine
          </Link>

          {primary.slice(0, 1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn('rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary', isActive(l.href) && 'text-primary')}
            >
              {l.label}
            </Link>
          ))}

          <div className="group relative">
            <button
              type="button"
              className={cn(
                'flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary',
                companyLinks.some((l) => isActive(l.href)) && 'text-primary',
              )}
            >
              Company <ChevronDown className="size-3.5" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full w-56 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="flex flex-col rounded-md border border-border bg-card p-2 shadow-xl">
                {companyLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block rounded px-3 py-2 text-sm hover:bg-secondary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {primary.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn('rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary', isActive(l.href) && 'text-primary')}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/quote"
            className="hidden rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 sm:inline-flex"
          >
            Request a quote
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t border-border bg-card px-6 pb-10 pt-4 lg:hidden"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Machines</p>
          <ul className="mt-2 flex flex-col border-b border-border pb-4">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/machines/${c.id}`} className="block py-2 text-lg font-semibold">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/machines" className="block py-2 text-primary">
                Full catalogue
              </Link>
            </li>
          </ul>
          <ul className="flex flex-col border-b border-border py-4">
            <li>
              <Link href="/find-your-machine" className="block py-2 text-lg font-semibold">
                Find your machine
              </Link>
            </li>
            <li>
              <Link href="/applications" className="block py-2 text-lg font-semibold">
                Applications
              </Link>
            </li>
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-2 text-lg font-semibold">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="block py-2 text-lg font-semibold">
                Contact
              </Link>
            </li>
          </ul>
          <div className="flex flex-col gap-3 pt-6">
            <Link href="/quote" className="rounded-md bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">
              Request a quote
            </Link>
            <a href={company.phoneHref} className="rounded-md border border-border px-4 py-3 text-center font-mono text-sm">
              {company.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
