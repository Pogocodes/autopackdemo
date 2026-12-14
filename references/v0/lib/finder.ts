import { type FormatKey, type Machine, type OperationKey, type ProductKey, machines } from './catalog'

export const operationOptions: { id: OperationKey; label: string; hint: string }[] = [
  { id: 'filling', label: 'Fill a product', hint: 'Creams, liquids, oils, powders or granules' },
  { id: 'capping', label: 'Cap or close', hint: 'Screw, ROPP, pump or plug closures' },
  { id: 'foil-sealing', label: 'Foil seal', hint: 'Pre-cut or roll-form foil on containers' },
  { id: 'wrapping', label: 'Wrap or overwrap', hint: 'Cartons, bundles or flow-wrapped items' },
  { id: 'pouch-packing', label: 'Pack into pouches', hint: 'Four-side seal sachets & medical packs' },
  { id: 'line-handling', label: 'Feed, clean or handle containers', hint: 'Unscrambling, air-jet cleaning, pucks' },
]

export const productOptions: { id: ProductKey; label: string; hint: string }[] = [
  { id: 'cream', label: 'Cream, paste or gel', hint: 'Creams, balms, adhesives, mayonnaise, ketchup' },
  { id: 'liquid-viscous', label: 'Viscous liquid', hint: 'Shampoo, lotion, honey, detergent, hand wash' },
  { id: 'liquid-thin', label: 'Free-flowing liquid or oil', hint: 'Lube, edible & hair oil, sanitiser, pesticide' },
  { id: 'powder', label: 'Non free-flowing powder', hint: 'Talcum, spices, coffee, malted drinks, dry syrup' },
  { id: 'granule', label: 'Free-flowing granules', hint: 'Sugar, salt, whole spices, pulses, nuts, tea' },
  { id: 'cartons', label: 'Cartons or boxes', hint: 'Single cartons or collated bundles' },
  { id: 'solid-items', label: 'Individual solid items', hint: 'Single or multiple products in pillow packs' },
  { id: 'strips', label: 'Medicated strips (roll form)', hint: 'Orally dissolving film strips' },
]

export const formatOptions: { id: FormatKey; label: string; hint: string }[] = [
  { id: 'rigid', label: 'Bottles, jars & rigid containers', hint: 'Various shapes and sizes' },
  { id: 'pouches', label: 'Pouches or sachets', hint: 'Flexible packs' },
  { id: 'cartons', label: 'Cartons', hint: 'Overwrapped or bundled' },
  { id: 'film', label: 'Film / flow-wrap packs', hint: 'Heat-sealable films & laminates' },
]

export const outputOptions = [
  { id: 'low', label: 'Up to 2,000 / hr', min: 0, hint: 'Start-ups, R&D, short runs' },
  { id: 'mid', label: '2,000 – 5,000 / hr', min: 2000, hint: 'Growing single-line production' },
  { id: 'high', label: '5,000 – 10,000 / hr', min: 5000, hint: 'High-volume automatic lines' },
  { id: 'max', label: 'Above 10,000 / hr', min: 10000, hint: 'Rotary, multi-head systems' },
  { id: 'unsure', label: 'Not sure yet', min: 0, hint: 'Show every option' },
] as const

export type OutputId = (typeof outputOptions)[number]['id']

export type FinderAnswers = {
  operation?: OperationKey
  product?: ProductKey
  format?: FormatKey
  output?: OutputId
}

export type Recommendation = {
  machine: Machine
  fit: 'strong' | 'confirm' | 'below'
  reasons: string[]
}

const label = <T extends { id: string; label: string }>(list: T[], id?: string) =>
  list.find((o) => o.id === id)?.label.toLowerCase() ?? ''

const byOperation = (op?: OperationKey) =>
  machines.filter((m) => m.dataStatus !== 'pending' && (!op || m.match.operations.includes(op)))

export function productsFor(op?: OperationKey) {
  const pool = byOperation(op)
  const ids = new Set(pool.flatMap((m) => m.match.products))
  return productOptions.filter((o) => ids.has(o.id))
}

export function formatsFor(op?: OperationKey, product?: ProductKey) {
  const pool = byOperation(op).filter((m) => !product || !m.match.products.length || m.match.products.includes(product))
  const ids = new Set(pool.flatMap((m) => m.match.formats))
  return formatOptions.filter((o) => ids.has(o.id))
}

export function recommend(a: FinderAnswers): Recommendation[] {
  const minOutput = outputOptions.find((o) => o.id === a.output)?.min ?? 0

  const pool = byOperation(a.operation).filter(
    (m) =>
      (!a.product || !m.match.products.length || m.match.products.includes(a.product)) &&
      (!a.format || m.match.formats.includes(a.format)),
  )

  const recs: Recommendation[] = pool.map((m) => {
    const reasons: string[] = []
    if (a.operation) {
      const op = operationOptions.find((o) => o.id === a.operation)!
      reasons.push(`Performs the step you need: ${op.label.toLowerCase()}.`)
    }
    if (a.product && m.match.products.includes(a.product)) {
      reasons.push(
        m.suitableFor
          ? `Published as suitable for ${label(productOptions, a.product)} — e.g. ${m.suitableFor.split(',').slice(0, 3).join(',').toLowerCase()}.`
          : `Handles ${label(productOptions, a.product)}.`,
      )
    }
    if (a.format) reasons.push(`Works with ${label(formatOptions, a.format)}.`)

    let fit: Recommendation['fit'] = 'strong'
    const max = m.match.maxOutputPerHour
    if (max === null) {
      fit = 'confirm'
      reasons.push('Rated output is not published — Autopack will confirm capacity for your product.')
    } else if (a.output && a.output !== 'unsure') {
      if (max >= minOutput || (a.output === 'low' && max > 0)) {
        reasons.push(`Rated ${m.match.outputLabel}, which covers your target of ${label([...outputOptions], a.output)}.`)
      } else {
        fit = 'below'
        reasons.push(`Rated ${m.match.outputLabel} — below your target; multi-head variants or a second machine may be needed.`)
      }
    } else if (m.match.outputLabel) {
      reasons.push(`Rated ${m.match.outputLabel}.`)
    }
    if (m.automation === 'Semi-automatic') reasons.push('Semi-automatic: lower investment, operator-assisted cycle.')
    if (m.integratesWithLine) reasons.push('Can be integrated into a complete Autopack line.')
    return { machine: m, fit, reasons }
  })

  const order = { strong: 0, confirm: 1, below: 2 }
  return recs.sort((x, y) => {
    if (order[x.fit] !== order[y.fit]) return order[x.fit] - order[y.fit]
    // Prefer the closest sufficient capacity, so customers are not oversold.
    const xm = x.machine.match.maxOutputPerHour ?? Number.MAX_SAFE_INTEGER
    const ym = y.machine.match.maxOutputPerHour ?? Number.MAX_SAFE_INTEGER
    return x.fit === 'below' ? ym - xm : xm - ym
  })
}

export function describeAnswers(a: FinderAnswers) {
  return [
    a.operation && `Operation: ${operationOptions.find((o) => o.id === a.operation)?.label}`,
    a.product && `Product: ${productOptions.find((o) => o.id === a.product)?.label}`,
    a.format && `Pack format: ${formatOptions.find((o) => o.id === a.format)?.label}`,
    a.output && `Target output: ${outputOptions.find((o) => o.id === a.output)?.label}`,
  ]
    .filter(Boolean)
    .join('\n')
}
