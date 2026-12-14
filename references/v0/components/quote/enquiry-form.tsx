'use client'

import { useActionState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { type EnquiryState, submitEnquiry } from '@/app/actions/enquiry'
import { cn } from '@/lib/utils'

type Props = {
  kind: 'general' | 'quote'
  machine?: { slug: string; name: string }
  requirements?: string
}

const initial: EnquiryState = { status: 'idle' }

const inputClass =
  'w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25 aria-[invalid=true]:border-destructive'

function Field({
  name,
  label,
  error,
  required,
  className,
  children,
}: {
  name: string
  label: string
  error?: string
  required?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function EnquiryForm({ kind, machine, requirements }: Props) {
  const [state, action, pending] = useActionState(submitEnquiry, initial)
  const err = state.fieldErrors ?? {}
  const a11y = (name: string) => ({
    id: name,
    name,
    'aria-invalid': Boolean(err[name]) || undefined,
    'aria-describedby': err[name] ? `${name}-error` : undefined,
  })

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-md border border-primary/30 bg-primary/5 p-6">
        <CheckCircle2 className="size-6 text-primary" aria-hidden="true" />
        <p className="text-lg font-semibold">Enquiry received</p>
        <p className="leading-relaxed text-muted-foreground">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} className="grid gap-5 sm:grid-cols-2" noValidate>
      <input type="hidden" name="kind" value={kind} />
      {machine && <input type="hidden" name="machine" value={machine.slug} />}
      {requirements && <input type="hidden" name="requirements" value={requirements} />}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {(machine || requirements) && (
        <div className="flex flex-col gap-1 rounded-md border border-border bg-muted/50 p-4 sm:col-span-2">
          {machine && (
            <p className="text-sm">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Machine </span>
              <span className="font-semibold">{machine.name}</span>
            </p>
          )}
          {requirements && (
            <p className="text-sm leading-relaxed">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Your answers </span>
              {requirements}
            </p>
          )}
        </div>
      )}

      <Field name="name" label="Name" required error={err.name}>
        <input {...a11y('name')} autoComplete="name" required className={inputClass} />
      </Field>
      <Field name="company" label="Company" error={err.company}>
        <input {...a11y('company')} autoComplete="organization" className={inputClass} />
      </Field>
      <Field name="email" label="Email" required error={err.email}>
        <input {...a11y('email')} type="email" autoComplete="email" required className={inputClass} />
      </Field>
      <Field name="phone" label="Phone" error={err.phone}>
        <input {...a11y('phone')} type="tel" autoComplete="tel" className={inputClass} />
      </Field>
      <Field name="country" label="Country" error={err.country} className="sm:col-span-2">
        <input {...a11y('country')} autoComplete="country-name" className={inputClass} />
      </Field>

      {kind === 'quote' && (
        <>
          <Field name="productType" label="Product to be packed" error={err.productType}>
            <input {...a11y('productType')} placeholder="e.g. Shampoo, edible oil, spice powder" className={inputClass} />
          </Field>
          <Field name="container" label="Container / pack" error={err.container}>
            <input {...a11y('container')} placeholder="e.g. 200 ml PET bottle, 5 L jerry can" className={inputClass} />
          </Field>
          <Field name="output" label="Required output" error={err.output} className="sm:col-span-2">
            <input {...a11y('output')} placeholder="e.g. 60 bottles per minute" className={inputClass} />
          </Field>
        </>
      )}

      <Field name="message" label={kind === 'quote' ? 'Anything else we should know?' : 'Message'} error={err.message} className="sm:col-span-2">
        <textarea {...a11y('message')} rows={5} className={cn(inputClass, 'resize-y leading-relaxed')} />
      </Field>

      {state.status === 'error' && state.message && (
        <p role="alert" className="text-sm text-destructive sm:col-span-2">
          {state.message}
        </p>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {pending ? 'Sending…' : kind === 'quote' ? 'Request quotation' : 'Send enquiry'}
        </button>
      </div>
    </form>
  )
}
