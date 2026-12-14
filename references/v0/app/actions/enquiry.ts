'use server'

import { z } from 'zod'
import { db } from '@/lib/db'
import { enquiries } from '@/lib/db/schema'
import { getMachine } from '@/lib/catalog'

export type EnquiryState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  fieldErrors?: Partial<Record<string, string>>
}

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : null))

const schema = z.object({
  kind: z.enum(['general', 'quote']),
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().toLowerCase().email('Please enter a valid email').max(200),
  company: optional(160),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[0-9+()\-\s.]*$/, 'Use digits, spaces, + ( ) - only')
    .optional()
    .transform((v) => (v ? v : null)),
  country: optional(80),
  machine: optional(120),
  productType: optional(160),
  container: optional(160),
  output: optional(120),
  requirements: optional(600),
  message: optional(4000),
})

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get('website')) return { status: 'success' }

  const raw = Object.fromEntries(
    ['kind', 'name', 'email', 'company', 'phone', 'country', 'machine', 'productType', 'container', 'output', 'requirements', 'message'].map(
      (k) => [k, typeof formData.get(k) === 'string' ? (formData.get(k) as string) : undefined],
    ),
  )
  const parsed = schema.safeParse(raw)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0])
      if (!fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors }
  }

  const d = parsed.data
  const machineSlug = d.machine && getMachine(d.machine) ? d.machine : null
  const message = [d.requirements ? `Machine finder answers: ${d.requirements}` : null, d.message].filter(Boolean).join('\n\n') || null

  try {
    await db.insert(enquiries).values({
      name: d.name,
      email: d.email,
      company: d.company,
      phone: d.phone,
      country: d.country,
      machineSlug,
      productType: d.productType,
      container: d.container,
      output: d.output,
      message,
      source: d.kind,
    })
  } catch (error) {
    console.error('Failed to store enquiry', error)
    return { status: 'error', message: 'We could not send your enquiry right now. Please call or email us instead.' }
  }

  return { status: 'success', message: 'Thank you — our sales engineers will get back to you within one working day.' }
}
