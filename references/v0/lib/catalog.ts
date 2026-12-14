// Source: content extracted from https://autopackmachines.com (product, application and company pages).
// Only values published by Autopack are recorded here. Missing data is flagged via `dataStatus`.

export type CategoryId = 'filling' | 'capping' | 'wrapping' | 'monoblock' | 'auxiliary'
export type Automation = 'Semi-automatic' | 'Automatic'
export type DataStatus = 'complete' | 'partial' | 'pending'

export type ProductKey =
  | 'cream'
  | 'liquid-thin'
  | 'liquid-viscous'
  | 'powder'
  | 'granule'
  | 'cartons'
  | 'solid-items'
  | 'strips'
export type OperationKey = 'filling' | 'capping' | 'foil-sealing' | 'wrapping' | 'pouch-packing' | 'line-handling'
export type FormatKey = 'rigid' | 'pouches' | 'cartons' | 'film'

export type Spec = { label: string; value: string }

export type Machine = {
  slug: string
  name: string
  models: string[]
  category: CategoryId
  subcategory?: string
  automation?: Automation
  images: string[]
  summary: string
  suitableFor?: string
  specs: Spec[]
  features: string[]
  accessories: string[]
  dimensionsTable?: { head: string[]; rows: string[][] }
  integratesWithLine?: boolean
  dataStatus: DataStatus
  statusNote?: string
  match: {
    operations: OperationKey[]
    products: ProductKey[]
    formats: FormatKey[]
    maxOutputPerHour: number | null
    outputLabel?: string
  }
}

export type Category = {
  id: CategoryId
  name: string
  short: string
  description: string
  image: string
  subcategories?: { id: string; name: string }[]
}

export const categories: Category[] = [
  {
    id: 'filling',
    name: 'Filling Machines',
    short: 'Cream, powder, liquid & granule',
    description:
      'Piston, auger, cup and weighmetric fillers for creams, pastes, oils, low- and high-viscosity liquids, non free-flowing powders and free-flowing granules — from table-top semi-automatic units to rotary systems.',
    image: '/img/company/cat-filling.jpg',
    subcategories: [
      { id: 'cream', name: 'Cream Filling' },
      { id: 'powder', name: 'Powder Filling' },
      { id: 'liquid', name: 'Liquid Filling' },
      { id: 'granule', name: 'Granule Filling' },
    ],
  },
  {
    id: 'capping',
    name: 'Capping Machines',
    short: 'Single-station & rotary screw capping',
    description:
      'Screw capping machines with adjustable tightening torque and a variety of cap feeders, from a single-station indexing capper to continuous-motion rotary multi-head systems.',
    image: '/img/company/cat-capping.jpg',
  },
  {
    id: 'wrapping',
    name: 'Wrapping Machines',
    short: 'Overwrapping, flow wrap & strip packing',
    description:
      'Carton overwrapping, collating & overwrapping, horizontal flow wrapping and four-side seal pouch packing for orally dissolving strips.',
    image: '/img/company/cat-wrapping.jpg',
  },
  {
    id: 'monoblock',
    name: 'Monoblock Machines',
    short: 'Foil sealing & capping in one',
    description:
      'Two-in-one, space-saving monoblock machines that combine pre-cut foil sealing and capping on a single intermittent rotary platform.',
    image: '/img/company/cat-monoblock.jpg',
  },
  {
    id: 'auxiliary',
    name: 'Auxiliary Machines',
    short: 'Unscramblers, cleaning & line handling',
    description:
      'Special purpose machines that complete a packaging line — bottle unscramblers for high-speed lines, air jet cleaning and puck handling.',
    image: '/img/machines/bu-900.jpg',
  },
]

const lineEquipmentNote = true

export const machines: Machine[] = [
  // ——— Cream filling ———
  {
    slug: 'cf-30-semi-automatic-cream-filling-machine',
    name: 'Semi-Automatic Cream Filling Machine',
    models: ['CF-30', 'CF-30 2P', 'CF-30 3P', 'CF-30 4P'],
    category: 'filling',
    subcategory: 'cream',
    automation: 'Semi-automatic',
    images: ['/img/machines/cf-30.jpg'],
    summary:
      'Positive displacement piston filler with twin rotary valves for drip-free filling of high and low viscosity products.',
    suitableFor:
      'Creams, shampoo, paints, liquid hand wash, liquid detergent, emulsions, adhesives, lotions, balms, and food items like honey, chyawanprash, avleha, ketchup, mayonnaise and bread spread.',
    specs: [
      { label: 'Output', value: 'Up to 2,000 containers / hr' },
      { label: 'Fill volume', value: '5 ml to 5,000 ml' },
      { label: 'Multi-piston', value: '2P / 3P / 4P / 5P for higher output' },
    ],
    features: [
      'Easy adjustment of quantities',
      'Positive cut-off valve for drip-free fillings',
      'Handles products of various viscosities in jars, containers and bottles of different shapes and sizes',
    ],
    accessories: [
      'Stirrer assembly inside the hopper for high viscous products',
      'Jacketed hopper with PUFF insulation',
      'Multi stroke counter',
      'Container lifting arrangement',
      'Hopper level control system with pneumatic valve',
      'Flame proof arrangement for electrical items',
      'Multiple pistons for higher output (2P/3P/4P/5P)',
    ],
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['cream', 'liquid-viscous'],
      formats: ['rigid'],
      maxOutputPerHour: 2000,
      outputLabel: 'Up to 2,000 containers/hr',
    },
  },
  {
    slug: 'cf-45-automatic-cream-filling-machine',
    name: 'Automatic Cream Filling Machine',
    models: ['CF-45', 'CF-45 2P', 'CF-45 3P', 'CF-45 4P'],
    category: 'filling',
    subcategory: 'cream',
    automation: 'Automatic',
    images: ['/img/machines/cf-45.jpg'],
    summary:
      'Automatic positive displacement piston filler with twin rotary valves for drip-free filling of high and low viscosity products.',
    suitableFor:
      'Creams, shampoo, paints, liquid hand wash, liquid detergent, emulsions, adhesives, lotions, balms, and food items like honey, chyawanprash, avleha, ketchup, mayonnaise and bread spread.',
    specs: [
      { label: 'Output', value: '2,500 to 3,500 containers / hr' },
      { label: 'Fill volume', value: '5 ml to 5,000 ml' },
      { label: 'Drive option', value: 'Servo piston drive instead of cam-based movement' },
    ],
    features: [
      'Easy adjustment of quantities',
      'Positive cut-off valve for drip-free fillings',
      'Handles products of various viscosities in jars, containers and bottles of different shapes and sizes',
    ],
    accessories: [
      'Stirrer assembly inside the hopper for high viscous products',
      'Jacketed hopper with PUFF insulation',
      'Multi stroke counter',
      'Container lifting arrangement',
      'Hopper level control system with pneumatic valve',
      'Flame proof arrangement for electrical items',
      'Multiple pistons for higher output (2P/3P/4P/5P)',
      'Servo motor for piston movement',
    ],
    integratesWithLine: lineEquipmentNote,
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['cream', 'liquid-viscous'],
      formats: ['rigid'],
      maxOutputPerHour: 3500,
      outputLabel: '2,500–3,500 containers/hr',
    },
  },
  {
    slug: 'cf-70-automatic-twin-head-cream-filling-machine',
    name: 'Automatic Twin Head Cream Filling Machine',
    models: ['CF-70 (Twin Nozzle)', 'CF-70 TP (Four Nozzle)'],
    category: 'filling',
    subcategory: 'cream',
    automation: 'Automatic',
    images: ['/img/machines/cf-70.jpg'],
    summary:
      'Twin-head positive displacement piston filler with twin rotary valves — a high-speed automatic filling system for higher output.',
    suitableFor:
      'Creams, shampoo, paints, liquid hand wash, liquid detergent, emulsions, adhesives, lotions, balms, and food items like honey, chyawanprash, avleha, ketchup, mayonnaise and bread spread.',
    specs: [
      { label: 'Output', value: 'Up to 4,500 containers / hr' },
      { label: 'Fill volume', value: '5 ml to 1,000 ml' },
      { label: 'Nozzles', value: 'Twin (CF-70) or four (CF-70 TP)' },
    ],
    features: [
      'Easy adjustment of quantities',
      'Positive cut-off valve for drip-free fillings',
      'Handles products of various viscosities in jars, containers and bottles of different shapes and sizes',
    ],
    accessories: [
      'Stirrer assembly inside the hopper for high viscous products',
      'Jacketed hopper with PUFF insulation',
      'Multi stroke counter',
      'Container lifting arrangement',
      'Hopper level control system with pneumatic valve',
      'Flame proof arrangement for electrical items',
      'Servo motor for piston movement',
    ],
    integratesWithLine: lineEquipmentNote,
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['cream', 'liquid-viscous'],
      formats: ['rigid'],
      maxOutputPerHour: 4500,
      outputLabel: 'Up to 4,500 containers/hr',
    },
  },
  // ——— Powder filling ———
  {
    slug: 'pd-30-semi-automatic-powder-dozing-machine',
    name: 'Semi-Automatic Powder Dozing Machine',
    models: ['PD-30'],
    category: 'filling',
    subcategory: 'powder',
    automation: 'Semi-automatic',
    images: ['/img/machines/pd-30.jpg'],
    summary: 'Auger dozing unit for accurate filling of non free-flowing powders.',
    suitableFor:
      'Talcum powder, tooth powder, hygroscopic powders (malted drinks), powdered spices like chilli, turmeric and hing, coffee powder, ayurvedic churan, dry syrup, pesticides and other non free-flowing powders.',
    specs: [
      { label: 'Output', value: 'Up to 1,800 fills / hr' },
      { label: 'Filling range', value: '10 g to 1 kg (micro fillers: 2 g to 10 g)' },
      { label: 'Accuracy', value: '± 1 g up to 100 g; ± 1% above 100 g' },
      { label: 'Hopper capacity', value: '32 litres / 16 kg (bulk density 0.5)' },
      { label: 'Power input', value: '0.75 kW' },
    ],
    features: [
      'Electronic control',
      'Electro-magnetic clutch brake system',
      'Continuous stirring for uniform bulk density',
      'Weight adjustment in seconds',
    ],
    accessories: [
      'Container lifting arrangement',
      'Hopper level control system with pneumatic valve',
      'Servo motor auger drive for higher accuracy',
      'PLC HMI for servo-based machine',
    ],
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['powder'],
      formats: ['rigid'],
      maxOutputPerHour: 1800,
      outputLabel: 'Up to 1,800 fills/hr',
    },
  },
  {
    slug: 'pf-45-automatic-linear-powder-filling-machine',
    name: 'Automatic Linear Powder Filling Machine',
    models: ['PF-45 (Single Head)', 'PF-90 (Twin Head)'],
    category: 'filling',
    subcategory: 'powder',
    automation: 'Automatic',
    images: ['/img/machines/pf-45.jpg'],
    summary: 'Automatic linear auger filler for accurate filling of non free-flowing powders.',
    suitableFor:
      'Talcum powder, tooth powder, hygroscopic powders (malted drinks), powdered spices like chilli, turmeric and hing, coffee powder, ayurvedic churan, dry syrup, pesticides and other non free-flowing powders.',
    specs: [
      { label: 'Output', value: 'Up to 3,600 fills / hr' },
      { label: 'Filling range', value: '10 g to 1 kg' },
      { label: 'Accuracy', value: '± 1 g up to 100 g; ± 1% above 100 g' },
      { label: 'Hopper capacity', value: '32 litres / 16 kg (bulk density 0.5)' },
      { label: 'Contact parts', value: 'Stainless steel SS 304' },
    ],
    features: [
      'No container – no fill facility',
      'Electronic control',
      'Electro-magnetic clutch brake system',
      'Continuous stirring for uniform bulk density',
      'Weight adjustment in seconds',
    ],
    accessories: [
      'Container lifting arrangement',
      'Hopper level control system',
      'Servo motor auger drive for higher accuracy',
      'PLC HMI for servo-based machine',
    ],
    integratesWithLine: lineEquipmentNote,
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['powder'],
      formats: ['rigid'],
      maxOutputPerHour: 3600,
      outputLabel: 'Up to 3,600 fills/hr',
    },
  },
  {
    slug: 'lpf-6-automatic-multi-head-linear-powder-filling-machine',
    name: 'Automatic Multi-Head Linear Powder Filling Machine',
    models: ['LPF-4 (Four Head)', 'LPF-6 (Six Head)'],
    category: 'filling',
    subcategory: 'powder',
    automation: 'Automatic',
    images: ['/img/machines/lpf-6.jpg', '/img/plant/1.jpg'],
    summary: 'Multi-head linear auger filler with servo-driven augers for higher-output powder lines.',
    suitableFor:
      'Talcum powder, tooth powder, hygroscopic powders (malted drinks), powdered spices like chilli, turmeric and hing, coffee powder, ayurvedic churan, dry syrup, pesticides and other non free-flowing powders.',
    specs: [
      { label: 'Output', value: 'Up to 9,000 fills / hr' },
      { label: 'Filling range', value: '10 g to 1 kg' },
      { label: 'Accuracy', value: '± 1 g up to 100 g; ± 1% above 100 g' },
      { label: 'Hopper capacity', value: '32 litres / 16 kg (bulk density 0.5)' },
      { label: 'Auger drive', value: 'Servo system' },
    ],
    features: [
      'Electronic control',
      'Servo system for auger rotation',
      'Continuous stirring for uniform bulk density',
      'Weight adjustment in seconds through HMI',
    ],
    accessories: ['Container lifting arrangement', 'Hopper level control system', 'PLC HMI for servo-based machine'],
    integratesWithLine: lineEquipmentNote,
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['powder'],
      formats: ['rigid'],
      maxOutputPerHour: 9000,
      outputLabel: 'Up to 9,000 fills/hr',
    },
  },
  {
    slug: 'rpf-4-automatic-rotary-powder-filling-machine',
    name: 'Automatic Rotary Powder Filling Machine',
    models: ['RPF-4 (Four Head)', 'RPF-6 (Six Head)'],
    category: 'filling',
    subcategory: 'powder',
    automation: 'Automatic',
    images: ['/img/machines/rpf-4.jpg'],
    summary: 'Rotary multi-head auger filler with servo-driven augers for continuous high-output powder filling.',
    suitableFor:
      'Talcum powder, tooth powder, hygroscopic powders (malted drinks), powdered spices like chilli, turmeric and hing, coffee powder, ayurvedic churan, dry syrup, pesticides and other non free-flowing powders.',
    specs: [
      { label: 'Output', value: '7,200 to 9,000 fills / hr' },
      { label: 'Filling range', value: '10 g to 1 kg' },
      { label: 'Accuracy', value: '± 1 g up to 100 g; ± 1% above 100 g' },
      { label: 'Hopper capacity', value: '32 litres / 16 kg (bulk density 0.5)' },
      { label: 'Auger drive', value: 'Servo system' },
    ],
    features: [
      'Electronic control',
      'Servo system for auger rotation',
      'Continuous stirring for uniform bulk density',
      'Weight adjustment in seconds through HMI',
    ],
    accessories: [
      'Container lifting arrangement',
      'Hopper level control system with pneumatic valve',
      'PLC HMI for servo-based machine',
    ],
    integratesWithLine: lineEquipmentNote,
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['powder'],
      formats: ['rigid'],
      maxOutputPerHour: 9000,
      outputLabel: '7,200–9,000 fills/hr',
    },
  },
  // ——— Liquid filling ———
  {
    slug: 'lf-100-pneumatic-liquid-piston-filler',
    name: 'Pneumatic Liquid Piston Filler',
    models: ['LF-100', 'LF-500', 'LF-1000'],
    category: 'filling',
    subcategory: 'liquid',
    automation: 'Semi-automatic',
    images: ['/img/machines/lf-100.jpg'],
    summary:
      'Table-top pneumatic piston filler that needs no electrical power and can be operated in flame-proof areas.',
    suitableFor: 'Free-flowing and viscous liquids, filled into bottles or pouches.',
    specs: [
      { label: 'Output', value: 'Up to 20 fills / minute' },
      { label: 'Capacity', value: 'Up to 1 litre / stroke' },
      { label: 'Nozzles', value: 'Single or twin' },
      { label: 'Power', value: 'No electrical power required' },
    ],
    features: [
      'Table top model',
      'Infinitely variable fill quantity through hand wheel with scale read-out',
      'Clean cut-off system for drip-free fill',
      'Stainless steel cylinder',
      'Pneumatic interlock completes the fill cycle once the pedal is pressed',
      'Can be operated in flame-proof areas',
      'Operator and environment friendly',
    ],
    accessories: [],
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['liquid-thin', 'liquid-viscous'],
      formats: ['rigid', 'pouches'],
      maxOutputPerHour: 1200,
      outputLabel: 'Up to 20 fills/min',
    },
  },
  {
    slug: 'llf-automatic-linear-liquid-filling-machine',
    name: 'Automatic Linear Liquid Filling Machine',
    models: ['LLF-2', 'LLF-4', 'LLF-6', 'LLF-8', 'LLF-10', 'LLF-12', 'LLF-16'],
    category: 'filling',
    subcategory: 'liquid',
    automation: 'Automatic',
    images: ['/img/machines/llf.jpg'],
    summary: 'Positive displacement piston fillers for drip-free filling of low viscosity products, from 2 to 16 heads.',
    suitableFor: 'Low viscous products such as hair oil, lotion, pesticides and hand sanitisers.',
    specs: [
      { label: 'Output', value: 'Up to 12,000 containers / hr' },
      { label: 'Heads', value: '2 to 16' },
    ],
    features: [
      'Easy adjustment of quantities',
      'Clean cut-off system for drip-free fill',
      'Diving nozzle for frothy products',
      'Handles products of various viscosities in jars, containers and bottles of different shapes and sizes',
      'Quick change over',
    ],
    accessories: ['Hopper level control system with pneumatic valve', 'Flame proof arrangement for electrical items'],
    integratesWithLine: lineEquipmentNote,
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['liquid-thin'],
      formats: ['rigid'],
      maxOutputPerHour: 12000,
      outputLabel: 'Up to 12,000 containers/hr',
    },
  },
  {
    slug: 'rlf-automatic-rotary-liquid-filling-machine',
    name: 'Automatic Rotary Liquid Filling Machine',
    models: ['RLF-4', 'RLF-6', 'RLF-8', 'RLF-10', 'RLF-12', 'RLF-16', 'RLF-20', 'RLF-24', 'RLF-30'],
    category: 'filling',
    subcategory: 'liquid',
    automation: 'Automatic',
    images: ['/img/machines/rlf.jpg'],
    summary:
      'Rotary piston fillers widely used for higher output, with feed screw and star wheel container handling.',
    suitableFor:
      'Low viscous oils like lube oil, edible oil and hair oil; ayurvedic products like aristam and kashayam; and high viscous products like shampoo, lotion, conditioners, honey, liquid detergents and hand wash.',
    specs: [
      { label: 'Heads', value: '4 to 30' },
      { label: 'Container handling', value: 'Feed screw and star wheels' },
      { label: 'Output', value: 'Not published — confirm with Autopack' },
    ],
    features: [
      'Rotary valve for clean cut-off without dripping',
      'Proper centring of containers by star wheels to avoid out-filling',
      'Container lifting possible in certain cases to avoid frothing',
      'Simultaneous volume adjustment of all cylinders',
      'Simultaneous cylinder height adjustment for different container heights',
      'No container – no fill logic',
      'Filling start from cylinder no. 1 and bypassing of defective cylinders',
      'Can be combined with a capping machine as a monoblock',
      'Inbuilt product tank for easy flow from tank to cylinder',
    ],
    accessories: [
      'Hot oil circulation system to retain product temperature',
      'CIP system with spray balls',
      'Densitometer for real-time density indication',
      'Servo motor control for volume adjustment',
      'Container lifting arrangement',
      'Hopper level control system with pneumatic valve',
    ],
    integratesWithLine: lineEquipmentNote,
    dataStatus: 'partial',
    statusNote: 'Rated output per model is not published on the source website.',
    match: {
      operations: ['filling'],
      products: ['liquid-thin', 'liquid-viscous'],
      formats: ['rigid'],
      maxOutputPerHour: null,
      outputLabel: 'Higher-output rotary — rating on request',
    },
  },
  // ——— Granule filling ———
  {
    slug: 'vf-6-semi-automatic-volumetric-cup-filling-machine',
    name: 'Semi-Automatic Volumetric Cup Filling Machine',
    models: ['VF-6'],
    category: 'filling',
    subcategory: 'granule',
    automation: 'Semi-automatic',
    images: ['/img/machines/vf-6.jpg'],
    summary: 'Telescopic cup filler for accurate volumetric filling of free-flowing items.',
    suitableFor:
      'Free-flowing items like whole spices, sugar, coffee granules, tea powder, crystal salt and some detergent powders.',
    specs: [
      { label: 'Output', value: 'Up to 2,000 fills / hr' },
      { label: 'Hopper capacity', value: '50 litres' },
      { label: 'Power input', value: '0.75 kW' },
      { label: 'Contact parts', value: 'Stainless steel' },
    ],
    features: [
      'Telescopic cups for easy and accurate fill quantity through hand wheel',
      'Infinitely variable speed drive',
      'Quick change over from one range to another',
    ],
    accessories: [],
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['granule'],
      formats: ['rigid'],
      maxOutputPerHour: 2000,
      outputLabel: 'Up to 2,000 fills/hr',
    },
  },
  {
    slug: 'wf-1-semi-automatic-weighmetric-filling-machine',
    name: 'Semi-Automatic Weighmetric Filling Machine',
    models: ['WF-1'],
    category: 'filling',
    subcategory: 'granule',
    automation: 'Semi-automatic',
    images: ['/img/machines/wf-1.jpg'],
    summary: 'Load-cell controlled weighmetric filler with coarse and fine feeds for high accuracy.',
    suitableFor:
      'Free-flowing items like whole spices, sugar, coffee granules, tea powder, pulses, nuts, crystal salt and some detergent powders.',
    specs: [
      { label: 'Output', value: 'Up to 2,000 fills / hr' },
      { label: 'Filling range', value: '5 g to 1 kg (higher-capacity models up to 10 kg)' },
      { label: 'Power input', value: '0.5 kW' },
      { label: 'Feeding', value: 'Electromagnetic linear vibrator' },
    ],
    features: [
      'Weight controlled by load cell with microprocessor programmable system',
      'High accuracy with coarse and fine feeds',
      'Special models with multiple filling heads and automatic container handling for higher output',
    ],
    accessories: [],
    dataStatus: 'complete',
    match: {
      operations: ['filling'],
      products: ['granule'],
      formats: ['rigid'],
      maxOutputPerHour: 2000,
      outputLabel: 'Up to 2,000 fills/hr',
    },
  },
  // ——— Capping ———
  {
    slug: 'ac-1-automatic-single-station-screw-capping-machine',
    name: 'Automatic Single Station Screw Capping Machine',
    models: ['AC-1'],
    category: 'capping',
    automation: 'Automatic',
    images: ['/img/machines/ac-1.jpg'],
    summary: 'Intermittent rotary capping machine with indexing mechanism and self pick-and-place of caps.',
    specs: [
      { label: 'Output', value: 'Up to 3,000 containers / hr' },
      { label: 'Principle', value: 'Intermittent rotary motion with indexing mechanism' },
      { label: 'Cap types', value: 'Screw caps; change-over to ROPP caps' },
    ],
    features: [
      'Smooth self pick-and-place system for caps',
      'Variety of cap feeders',
      'Torque adjustable to desired levels',
      'Facility for changing over to ROPP caps',
    ],
    accessories: ['Torque display (optional)'],
    dataStatus: 'complete',
    match: {
      operations: ['capping'],
      products: [],
      formats: ['rigid'],
      maxOutputPerHour: 3000,
      outputLabel: 'Up to 3,000 containers/hr',
    },
  },
  {
    slug: 'ac-rotary-multi-head-screw-capping-machine',
    name: 'Rotary Multi Head Screw Capping Machine',
    models: ['AC-3', 'AC-4', 'AC-6', 'AC-8', 'AC-10', 'AC-12', 'AC-20'],
    category: 'capping',
    automation: 'Automatic',
    images: ['/img/machines/ac-rotary.jpg'],
    summary: 'Continuous rotary motion capping for high outputs across a variety of containers and caps.',
    specs: [
      { label: 'Output', value: 'Up to 24,000 containers / hr' },
      { label: 'Heads', value: '3 to 20' },
      { label: 'Clutch', value: 'Magnetic' },
    ],
    features: [
      'Continuous rotary motion for high outputs',
      'Handles a variety of containers and caps',
      'Tightening torque adjustable to desired levels',
      'Diagnostic output signals and warnings',
      'Versatile design for smooth pick-and-place of caps',
      'No container – no cap facility',
    ],
    accessories: [
      'PLC with sensors for safety interlocks (container jamming, no container, no cap in chute)',
      'Safety interlocks for guards',
      'DC motor with soft start',
      'Variety of cap feeders',
      'Bulk elevators with level sensors',
      'Total enclosure',
      'Automatic tool height adjustment through HMI',
    ],
    dataStatus: 'complete',
    match: {
      operations: ['capping'],
      products: [],
      formats: ['rigid'],
      maxOutputPerHour: 24000,
      outputLabel: 'Up to 24,000 containers/hr',
    },
  },
  // ——— Wrapping ———
  {
    slug: 'aw-120-carton-overwrapping-machine',
    name: 'Carton Overwrapping Machine',
    models: ['AW-120', 'AW-120C'],
    category: 'wrapping',
    automation: 'Automatic',
    images: ['/img/machines/aw-120.jpg'],
    summary:
      'Overwraps cartons in heat-sealable cellophane or BOPP film: cut to size, wrapped, sealed longitudinally, then end-folded and sealed.',
    specs: [
      { label: 'Output', value: '35 to 120 units / min' },
      { label: 'Power input', value: '3 kW' },
      { label: 'Films', value: 'Heat sealable cellophane / BOPP' },
    ],
    features: [
      'Handles a variety of heat-sealable films',
      'Film roll can be mounted or removed in seconds',
      'Heater temperatures adjustable independently within 1 °C',
      'Easy change-over from one size to another',
      'Specially designed cutter for smooth cutting',
    ],
    accessories: [
      'Static charge eliminator',
      'Tear tape attachment',
      'Photocell print registration for spot-printed films',
      'Shrink chamber for skin-tight packs',
      'Product counter',
    ],
    dimensionsTable: {
      head: ['Model', 'L (mm)', 'W (mm)', 'H (mm)'],
      rows: [
        ['AW-120C', '2800', '2400', '1650'],
        ['AW-120', '1800', '1500', '1650'],
      ],
    },
    dataStatus: 'complete',
    match: {
      operations: ['wrapping'],
      products: ['cartons'],
      formats: ['cartons'],
      maxOutputPerHour: 7200,
      outputLabel: '35–120 units/min',
    },
  },
  {
    slug: 'cw-20-collating-overwrapping-machine',
    name: 'Collating & Overwrapping Machine',
    models: ['CW-20'],
    category: 'wrapping',
    automation: 'Automatic',
    images: ['/img/machines/cw-20.jpg'],
    summary:
      'Collates rectangular and square cartons into multiple layers and rows, then overwraps the bundle in heat-sealable film — fully automatic.',
    specs: [
      { label: 'Output', value: 'Up to 20 bundles / min' },
      { label: 'Power input', value: 'Max 3 kW' },
      { label: 'Collating', value: 'Up to six layers' },
      { label: 'Approx. dimensions', value: '2250 L × 900 W × 1800 H mm (excl. input conveyor)' },
    ],
    features: [
      'Can be linked with a cartoning machine',
      'Film roll mounted or removed in a few seconds',
      'Heater temperatures adjustable independently within 1 °C',
      'End sealing unit returns automatically when the machine stops',
      'Stainless steel carton contact parts',
      'Specially designed rotary cutter with long life',
      'PTFE coating for smooth film flow',
      'Safety clutch',
      'All heaters work at 110 V for operator safety',
    ],
    accessories: [
      'Alarm for no carton',
      'Alarm for no film',
      'Static charge eliminator',
      'Electronic / mechanical counters',
      'Tear tape attachment',
      'Shrink tunnel for skin-tight packets',
    ],
    dataStatus: 'complete',
    statusNote: 'Output depends on product dimensional size and actual product shape.',
    match: {
      operations: ['wrapping'],
      products: ['cartons'],
      formats: ['cartons'],
      maxOutputPerHour: 1200,
      outputLabel: 'Up to 20 bundles/min',
    },
  },
  {
    slug: 'ht-80-horizontal-flow-wrapping-machine',
    name: 'Horizontal Flow Wrapping Machine',
    models: ['HT-80', 'HB-80'],
    category: 'wrapping',
    automation: 'Automatic',
    images: ['/img/machines/ht-80.jpg'],
    summary:
      'Pillow-type flow wrapping for single or multiple products, fed directly onto the film, across a wide range of product sizes.',
    specs: [
      { label: 'Output (HT-80)', value: 'Up to 7,200 packets / hr' },
      { label: 'Output (HB-80)', value: 'Up to 3,600 packets / hr' },
      { label: 'Power', value: '2.5 kW' },
      { label: 'Pack style', value: 'Pillow type' },
    ],
    features: [
      'Suitable for single or multiple products — feeding is directly onto the film',
      'Can be used for a wide range of product sizes',
      'Accommodates a variety of heat-sealable films and laminates',
    ],
    accessories: [
      'Coding unit',
      'Web registration control for spot-printed film',
      'Electronic counter',
      'Gusseting unit',
      'Variety of fin and end sealer heater patterns',
    ],
    dataStatus: 'complete',
    statusNote: 'Output depends on dimensional size and actual product shape.',
    match: {
      operations: ['wrapping'],
      products: ['solid-items'],
      formats: ['film'],
      maxOutputPerHour: 7200,
      outputLabel: 'Up to 7,200 packets/hr',
    },
  },
  {
    slug: 'fs-80-oral-strip-packing-machine',
    name: 'Oral Strip Packing Machine',
    models: ['FS-80'],
    category: 'wrapping',
    automation: 'Automatic',
    images: ['/img/machines/fs-80.jpg', '/img/machines/fs-80-2.jpg', '/img/machines/fs-80-3.jpg'],
    summary:
      'Servo-driven four-side seal sachet packing machine for orally dissolving strips, packed in hermetically sealed pouches.',
    specs: [
      { label: 'Function', value: 'Packs medicated strips in 4-side hermetically sealed pouches' },
      { label: 'Product', value: 'Medicated strip in roll form' },
      { label: 'Laminate', value: '3-layered aluminium foil' },
      { label: 'Pouch dimensions', value: '45–58 mm W × 65–120 mm L' },
      { label: 'Output', value: 'Up to 400 pouches / min' },
      { label: 'Machine dimensions', value: '4600 L × 1400 W × 1800 H mm' },
      { label: 'Power input', value: '440 V, 3 phase, 50 Hz' },
      { label: 'Electrical consumption', value: '7.5 kW' },
      { label: 'Pneumatic consumption', value: '4 CFM' },
    ],
    features: [
      'Servo motor driven',
      'No product, no print interlock',
      'Empty pouch rejection system',
      'No product – machine stops with alarm',
      'Runs in plain mode or eye-mark mode',
      'Product contact parts in SS-316 / food-grade silicone',
    ],
    accessories: [],
    dataStatus: 'complete',
    match: {
      operations: ['pouch-packing'],
      products: ['strips'],
      formats: ['pouches', 'film'],
      maxOutputPerHour: 24000,
      outputLabel: 'Up to 400 pouches/min',
    },
  },
  // ——— Monoblock ———
  {
    slug: 'fsc-50-monoblock-foil-sealing-capping-machine',
    name: 'Monoblock Foil Sealing and Capping Machine',
    models: ['FSC-50'],
    category: 'monoblock',
    automation: 'Automatic',
    images: ['/img/machines/fsc-50.jpg'],
    summary:
      'Two-in-one, space-saving model that foil seals and caps containers on one intermittent rotary platform — ideal for pre-cut foils.',
    specs: [
      { label: 'Output', value: 'Up to 3,600 containers / hr' },
      { label: 'Power input', value: '3 kW' },
      { label: 'Principle', value: 'Intermittent rotary motion' },
      { label: 'Closure', value: 'Pilfer-proof, leak-proof closing' },
    ],
    features: [
      'Foil: aluminium with heat-sealable lacquer, aluminium laminated with LDPE, aluminium with wad, paper laminated with LDPE, paper foil for glueing',
      'Provision for glueing (option)',
      'No container – no foil system',
      'Handles foil with tear-off lips',
      'Easy change-over from one size to another',
      'No container – no cap and no foil – no cap facility',
      'Torque adjustable to desired levels',
      'Handles pre-threaded, push-on and other caps',
      'Vibratory or mechanical bowl-type cap feeders; integrable cap feeding',
    ],
    accessories: [],
    dataStatus: 'complete',
    match: {
      operations: ['foil-sealing', 'capping'],
      products: [],
      formats: ['rigid'],
      maxOutputPerHour: 3600,
      outputLabel: 'Up to 3,600 containers/hr',
    },
  },
  // ——— Auxiliary ———
  {
    slug: 'bu-automatic-bottle-unscrambler',
    name: 'Automatic Bottle Unscrambler',
    models: ['BU-900', 'BU-1000', 'BU-1200', 'BU-1500'],
    category: 'auxiliary',
    automation: 'Automatic',
    images: ['/img/machines/bu-900.jpg'],
    summary: 'Feeds bottles to high-speed lines, requiring minimal maintenance and a small footprint.',
    specs: [{ label: 'Speed', value: '100 to 250 bottles / min' }],
    features: [],
    accessories: [],
    dataStatus: 'partial',
    statusNote: 'Detailed specifications have not yet been published.',
    match: {
      operations: ['line-handling'],
      products: [],
      formats: ['rigid'],
      maxOutputPerHour: 15000,
      outputLabel: '100–250 bottles/min',
    },
  },
  {
    slug: 'ajc-linear-air-jet-purging-machine',
    name: 'Linear Air Jet Purging Machine',
    models: ['AJC-2', 'AJC-4', 'AJC-6', 'AJC-8', 'AJC-10', 'AJC-12'],
    category: 'auxiliary',
    images: ['/img/machines/ajc.jpg'],
    summary: 'Uses compressed air to clean containers before filling.',
    specs: [],
    features: [],
    accessories: [],
    dataStatus: 'partial',
    statusNote: 'Model specifications have not yet been published.',
    match: { operations: ['line-handling'], products: [], formats: ['rigid'], maxOutputPerHour: null },
  },
  {
    slug: 'auto-puck-loader',
    name: 'Automatic Puck Loader & Depucking Unit',
    models: [],
    category: 'auxiliary',
    images: [],
    summary: 'Special purpose machine for loading containers into pucks — and depucking — on unstable-container lines.',
    specs: [],
    features: [],
    accessories: [],
    dataStatus: 'pending',
    statusNote: 'Details and photographs are awaiting publication by Autopack.',
    match: { operations: ['line-handling'], products: [], formats: ['rigid'], maxOutputPerHour: null },
  },
  // ——— Listed in range, details pending ———
  {
    slug: 'safs-afs-foil-sealing-machines',
    name: 'Roll Form Cut & Seal Foil Sealing Machines',
    models: ['SAFS-1/2 (Semi-automatic)', 'AFS-1/2/3/4/6/8 (Automatic linear)'],
    category: 'monoblock',
    images: [],
    summary: 'Single and multi-head foil sealing machines working from roll-form foil.',
    specs: [],
    features: [],
    accessories: [],
    dataStatus: 'pending',
    statusNote: 'Listed in the Autopack range; specifications and photographs are awaiting publication.',
    match: { operations: ['foil-sealing'], products: [], formats: ['rigid'], maxOutputPerHour: null },
  },
  {
    slug: 'cp-60-linear-cap-plug-pressing-machine',
    name: 'Linear Cap / Plug Pressing Machine',
    models: ['CP-60'],
    category: 'capping',
    images: [],
    summary: 'Linear pressing machine for push-fit caps, plugs and pumps.',
    specs: [],
    features: [],
    accessories: [],
    dataStatus: 'pending',
    statusNote: 'Listed in the Autopack range; specifications and photographs are awaiting publication.',
    match: { operations: ['capping'], products: [], formats: ['rigid'], maxOutputPerHour: null },
  },
  {
    slug: 'surgical-suture-packing-machine',
    name: 'Surgical Suture Packing Machine',
    models: [],
    category: 'wrapping',
    images: [],
    summary: 'Packs surgical needles and sutures.',
    specs: [],
    features: [],
    accessories: [],
    dataStatus: 'pending',
    statusNote: 'Details are awaiting publication by Autopack.',
    match: { operations: ['pouch-packing'], products: [], formats: ['pouches'], maxOutputPerHour: null },
  },
]

export const getCategory = (id: string) => categories.find((c) => c.id === id)
export const getMachine = (slug: string) => machines.find((m) => m.slug === slug)
export const machinesIn = (id: CategoryId) => machines.filter((m) => m.category === id)
export const machineHref = (m: Machine) => `/machines/${m.category}/${m.slug}`
export const modelLabel = (m: Machine) => (m.models.length ? m.models.map((x) => x.split(' (')[0]).join(' · ') : '—')
export const primaryModel = (m: Machine) => (m.models[0] ? m.models[0].split(' (')[0] : 'TBA')

export const relatedMachines = (m: Machine, limit = 3) =>
  machines
    .filter((x) => x.slug !== m.slug && x.dataStatus !== 'pending')
    .map((x) => ({
      x,
      score:
        (x.subcategory && x.subcategory === m.subcategory ? 3 : 0) +
        (x.category === m.category ? 2 : 0) +
        (x.match.operations.some((o) => m.match.operations.includes(o)) ? 1 : 0),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.x)

export const lineEquipment = [
  'Turn table',
  'Bottle unscrambler',
  'Air jet cleaning machine',
  'Puck loader',
  'Screw feeder with hopper',
  'Capping machine',
  'De-pucking machine',
  'Labelling machine',
  'EOL automation — check-weigher, induction sealer, printer',
]
