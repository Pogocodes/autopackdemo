'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react'
import { MachinePhoto, StatusBadge } from '@/components/site/machine-card'
import { machineHref, modelLabel } from '@/lib/catalog'
import {
  type FinderAnswers,
  describeAnswers,
  formatsFor,
  operationOptions,
  outputOptions,
  productsFor,
  recommend,
} from '@/lib/finder'
import { cn } from '@/lib/utils'

type StepId = 'operation' | 'product' | 'format' | 'output'
type Option = { id: string; label: string; hint: string }

export function MachineFinder({ compact = false }: { compact?: boolean }) {
  const [answers, setAnswers] = useState<FinderAnswers>({})
  const [stepIndex, setStepIndex] = useState(0)

  const products = productsFor(answers.operation)
  const formats = formatsFor(answers.operation, answers.product)

  const steps = useMemo(() => {
    const list: { id: StepId; title: string; options: Option[] }[] = [
      { id: 'operation', title: 'What do you need the machine to do?', options: operationOptions },
    ]
    if (products.length > 1) list.push({ id: 'product', title: 'What are you packing?', options: products })
    if (formats.length > 1) list.push({ id: 'format', title: 'Which pack format?', options: formats })
    list.push({ id: 'output', title: 'What output do you need?', options: [...outputOptions] })
    return list
  }, [products, formats])

  const done = stepIndex >= steps.length
  const step = steps[Math.min(stepIndex, steps.length - 1)]
  const results = useMemo(() => (done ? recommend(answers) : []), [done, answers])

  const choose = (id: string) => {
    const next: FinderAnswers = { ...answers, [step.id]: id }
    if (step.id === 'operation') {
      delete next.product
      delete next.format
    }
    if (step.id === 'product') delete next.format
    setAnswers(next)
    setStepIndex((i) => i + 1)
  }

  const reset = () => {
    setAnswers({})
    setStepIndex(0)
  }

  const enquiryHref = (slug?: string) => {
    const p = new URLSearchParams()
    if (slug) p.set('machine', slug)
    p.set('requirements', describeAnswers(answers))
    return `/quote?${p.toString()}`
  }

  return (
    <div className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-border bg-ink px-5 py-3 text-ink-foreground">
        <p className="font-mono text-xs uppercase tracking-wider">
          {done ? 'Recommendations' : `Step ${stepIndex + 1} of ${steps.length}`}
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {steps.map((s, i) => (
            <span key={s.id} className={cn('h-1.5 w-6 rounded-full', i < stepIndex || done ? 'bg-signal' : 'bg-ink-foreground/20')} />
          ))}
        </div>
      </div>

      {!done ? (
        <fieldset className="flex flex-col gap-5 p-5 md:p-7" aria-live="polite">
          <legend className="sr-only">{step.title}</legend>
          <p className="text-xl font-semibold tracking-tight md:text-2xl">{step.title}</p>
          <div className={cn('grid gap-2', compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3')}>
            {step.options.map((o) => {
              const selected = answers[step.id] === o.id
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => choose(o.id)}
                  aria-pressed={selected}
                  className={cn(
                    'flex flex-col items-start gap-1 rounded-md border px-4 py-3 text-left transition-colors hover:border-primary hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-ring',
                    selected ? 'border-primary bg-primary/5' : 'border-border',
                  )}
                >
                  <span className="flex w-full items-center justify-between gap-2 font-medium">
                    {o.label}
                    {selected && <Check className="size-4 text-primary" aria-hidden="true" />}
                  </span>
                  <span className="text-sm leading-snug text-muted-foreground">{o.hint}</span>
                </button>
              )
            })}
          </div>
          {stepIndex > 0 && (
            <button
              type="button"
              onClick={() => setStepIndex((i) => i - 1)}
              className="inline-flex items-center gap-1.5 self-start text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" /> Back
            </button>
          )}
        </fieldset>
      ) : (
        <div className="flex flex-col gap-6 p-5 md:p-7" aria-live="polite">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col gap-1">
              <p className="text-xl font-semibold tracking-tight md:text-2xl">
                {results.length ? `${results.length} matching ${results.length === 1 ? 'machine' : 'machines'}` : 'No standard match'}
              </p>
              <p className="whitespace-pre-line font-mono text-xs leading-relaxed text-muted-foreground">{describeAnswers(answers)}</p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 self-start rounded-md border border-border px-3 py-2 text-sm hover:bg-secondary"
            >
              <RotateCcw className="size-4" aria-hidden="true" /> Start again
            </button>
          </div>

          {results.length === 0 ? (
            <div className="flex flex-col gap-4 rounded-md border border-dashed border-border bg-secondary p-6">
              <p className="leading-relaxed">
                None of Autopack&apos;s published standard machines matches this exact combination. Autopack also builds
                special-purpose machines and turnkey lines — share your requirement and an engineer will advise.
              </p>
              <Link
                href={enquiryHref()}
                className="inline-flex items-center gap-2 self-start rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                Request expert assistance <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ol className="flex flex-col gap-4">
              {results.slice(0, compact ? 3 : 8).map(({ machine, fit, reasons }, i) => (
                <li key={machine.slug} className="grid gap-4 rounded-md border border-border p-4 sm:grid-cols-[120px_1fr]">
                  <MachinePhoto machine={machine} className="hidden rounded-sm sm:block" sizes="120px" />
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {i === 0 && fit === 'strong' && (
                        <span className="rounded-sm bg-signal px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-signal-foreground">
                          Closest fit
                        </span>
                      )}
                      {fit === 'confirm' && (
                        <span className="rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                          Capacity to confirm
                        </span>
                      )}
                      {fit === 'below' && (
                        <span className="rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                          Below target output
                        </span>
                      )}
                      <StatusBadge machine={machine} />
                      <span className="font-mono text-xs text-muted-foreground">{modelLabel(machine)}</span>
                    </div>
                    <p className="text-lg font-semibold leading-snug">{machine.name}</p>
                    <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
                      {reasons.map((r) => (
                        <li key={r} className="flex gap-2">
                          <Check className="mt-1 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Link
                        href={machineHref(machine)}
                        className="rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-secondary"
                      >
                        View specifications
                      </Link>
                      <Link
                        href={enquiryHref(machine.slug)}
                        className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                      >
                        Enquire about this machine
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}

          {results.length > 0 && (
            <p className="text-sm text-muted-foreground">
              Need several steps in one line?{' '}
              <Link href={enquiryHref()} className="font-medium text-primary underline-offset-4 hover:underline">
                Ask Autopack for a turnkey line proposal
              </Link>
              .
            </p>
          )}
        </div>
      )}
    </div>
  )
}
