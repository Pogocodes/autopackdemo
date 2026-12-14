'use client'

import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { MachineCard } from '@/components/site/machine-card'
import { type Automation, type CategoryId, type Machine, categories } from '@/lib/catalog'
import { cn } from '@/lib/utils'

const automations: (Automation | 'all')[] = ['all', 'Automatic', 'Semi-automatic']

export function CatalogueBrowser({ machines, initialCategory }: { machines: Machine[]; initialCategory?: CategoryId }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | 'all'>(initialCategory ?? 'all')
  const [automation, setAutomation] = useState<Automation | 'all'>('all')
  const [hidePending, setHidePending] = useState(false)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return machines.filter((m) => {
      if (category !== 'all' && m.category !== category) return false
      if (automation !== 'all' && m.automation !== automation) return false
      if (hidePending && m.dataStatus === 'pending') return false
      if (!q) return true
      const haystack = [m.name, m.summary, m.suitableFor, ...m.models, m.subcategory].join(' ').toLowerCase()
      return q.split(/\s+/).every((w) => haystack.includes(w.replace(/-/g, '')) || haystack.includes(w))
    })
  }, [machines, query, category, automation, hidePending])

  const chip = (active: boolean) =>
    cn(
      'border px-3.5 py-1.5 text-sm transition-colors',
      active ? 'border-ink bg-ink text-ink-foreground' : 'border-border bg-card hover:border-foreground/40',
    )

  return (
    <div className="flex flex-col gap-8">
      <div className="atlas-catalogue-controls flex flex-col gap-4 border-y border-border bg-card p-4 md:p-5">
        <label className="relative block">
          <span className="sr-only">Search machines by name, model or product</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by model (e.g. RPF-4), machine or product (e.g. honey, talcum)"
            className="h-12 w-full rounded-md border border-input bg-background pl-10 pr-10 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
              <span className="sr-only">Clear search</span>
            </button>
          )}
        </label>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <button type="button" className={chip(category === 'all')} aria-pressed={category === 'all'} onClick={() => setCategory('all')}>
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={chip(category === c.id)}
                aria-pressed={category === c.id}
                onClick={() => setCategory(c.id)}
              >
                {c.name.replace(' Machines', '')}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex rounded-md border border-border p-0.5" role="group" aria-label="Filter by automation">
              {automations.map((a) => (
                <button
                  key={a}
                  type="button"
                  aria-pressed={automation === a}
                  onClick={() => setAutomation(a)}
                  className={cn(
                    'rounded px-3 py-1.5 text-sm',
                    automation === a ? 'bg-secondary font-medium' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {a === 'all' ? 'Any' : a}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={hidePending}
                onChange={(e) => setHidePending(e.target.checked)}
                className="size-4 accent-[var(--primary)]"
              />
              Hide details-pending
            </label>
          </div>
        </div>
      </div>

      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground" aria-live="polite">
        {results.length} {results.length === 1 ? 'machine' : 'machines'}
      </p>

      {results.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((m) => (
            <li key={m.slug}>
              <MachineCard machine={m} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-md border border-dashed border-border p-10 text-center text-muted-foreground">
          No machines match these filters. Try a broader search or{' '}
          <a href="/find-your-machine" className="font-medium text-primary underline-offset-4 hover:underline">
            use the machine finder
          </a>
          .
        </div>
      )}
    </div>
  )
}
