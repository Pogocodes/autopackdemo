// Source: about-us, infrastructure, services, clientele, global-presence and contact pages of autopackmachines.com

export const company = {
  name: 'Autopack Machines Pvt. Ltd.',
  founded: 1978,
  phone: '+91-22-40354800',
  phoneHref: 'tel:+912240354800',
  email: 'purchase@autopackmachines.com',
  office: {
    label: 'Corporate Office',
    lines: ['101-C, Poonam Chambers, ‘A’ Wing', 'Dr. Annie Besant Road, Worli', 'Mumbai – 400018, India'],
  },
  works: [
    {
      label: 'Andheri (E), Mumbai',
      lines: ['C-8 & 9, Ansa Industrial Estate', 'Saki Vihar Road, Sakinaka, Andheri (East)', 'Mumbai – 400072, India'],
    },
    {
      label: 'Dombivli, Thane',
      lines: ['Plot No. 18, M.I.D.C, Phase II', 'Sagaon, Manpada Road', 'Dombivli – 421204, India'],
    },
    {
      label: 'New Mangalore, Karnataka',
      lines: ['Plot No. 42/B, Baikampady Industrial Area', 'New Mangalore – 575001, India'],
    },
  ],
}

export const keyFacts = [
  { value: '1978', label: 'Established in Mumbai' },
  { value: '5', label: 'Core machine categories' },
  { value: '3', label: 'Published works locations' },
  { value: 'Mumbai', label: 'Corporate office' },
]

export const sectors = [
  'Pharmaceuticals',
  'Cosmetics',
  'Food',
  'Oil',
  'Chemicals',
  'Adhesive',
  'Engineering',
  'Paper',
  'Distilleries',
]

export const historyTimeline = [
  { year: '1978', events: ['Autopack established to manufacture automatic and semi-automatic packaging machines.', 'First manufacturing unit opened at Saki Naka, Mumbai.', 'First machine designed and supplied for Colgate tooth powder filling.'] },
  { year: '1988', events: ['An export company was started and the first export order was executed.', 'Second manufacturing unit opened at Dombivli, Thane.'] },
  { year: '1998', events: ['Third manufacturing unit opened at Mangalore.'] },
  { year: '2005', events: ['Turnkey projects began, covering filling, capping, wrapping and allied equipment.'] },
  { year: '2007', events: ['Vertical integration began.'] },
  { year: '2018', events: ['The company profile records a largest single order from IOCL.', 'Exports to the USA began.'] },
]

export const milestones = historyTimeline.flatMap(({ year, events }) => events.map((event) => `${year} — ${event}`))

export const groupCompanies = [
  {
    name: 'Kunnath Engineering Industries (P) Ltd',
    text: 'A machine shop with 40 years of experience in the manufacture of intricate engineering components and spares from ferrous and non-ferrous metals. It also undertakes production in small batches of different quantities.',
  },
  {
    name: 'Perfect Products & Appliances (P) Ltd',
    text: 'A merchant exporter dealing in packaging machines and engineering components, with over 30 years of experience.',
  },
]

export const exportCountries = [
  'USA',
  'Australia',
  'New Zealand',
  'Sweden',
  'South Africa',
  'Uganda',
  'Kenya',
  'Tanzania',
  'Lebanon',
  'Syria',
  'Jordan',
  'Dubai',
  'Muscat',
  'Kuwait',
  'Saudi Arabia',
  'Malaysia',
  'Hong Kong',
  'Nepal',
  'Bangladesh',
  'Sri Lanka',
]

export const infrastructure = {
  intro:
    'Autopack Machines is headquartered in Mumbai with manufacturing facilities located at Mumbai and Mangalore.',
  stats: [
    { value: '2,000 m²', label: 'Enclosed manufacturing area' },
    { value: '5,000 m²', label: 'Open land' },
    { value: '200 HP', label: 'Total power supply, backed by two standby generators' },
    { value: '135', label: 'Trained, experienced employees' },
  ],
  capabilities: [
    {
      title: 'In-house Tool Room',
      text: 'A precision component manufacturing unit — components are manufactured with microscopic precision so machines work flawlessly.',
    },
    {
      title: 'Innovation Centre',
      text: 'Develops machines that address customers’ specific needs, backed by the company’s own R&D team.',
    },
    {
      title: 'Automation-first production',
      text: 'Dependence on manual labour is minimised through automation, reducing losses due to human error and improving machine performance.',
    },
  ],
  photos: ['/img/plant/1.jpg', '/img/plant/2.jpg', '/img/plant/3.jpg', '/img/plant/4.jpg', '/img/plant/5.jpg', '/img/plant/6.jpg'],
}

export const services = [
  {
    id: 'service',
    title: 'Service',
    text: 'Our real commitment to customers begins after the sale. We help you get maximum output with minimum down-time through individual or package services that prevent the predictable and unpredictable breakdowns that cause production losses.',
    image: '/img/plant/service-1.jpg',
  },
  {
    id: 'amc',
    title: 'Annual Maintenance Contracts',
    text: 'Systematic diagnostics and timely maintenance help your machines deliver optimum operational equipment efficiency. AMCs help obtain the best rated output from the machines, minimising wastage and enhancing profits.',
    image: '/img/plant/service-2.jpg',
  },
  {
    id: 'spares',
    title: 'Original Spares',
    text: 'For effective and smooth performance we strongly suggest using only original spares. Our spares team helps you select the right spares and delivers them in time. Please share the machine type, machine number and/or part number.',
    image: '/img/plant/service-3.jpg',
  },
]

export const clientsNational = [
  'Alkem Laboratories Ltd.', 'Abbott Healthcare Pvt Ltd', 'Adani Wilmar Ltd', 'Kerry Ingredients India Pvt Ltd',
  'Lotus Surgicals Pvt Ltd', 'Lyka Labs Ltd', 'Ankur Oil Industries', 'Apis India Limited',
  'The Arya Vaidya Pharmacy (Coimbatore) Ltd', 'Bharat Petroleum Corporation Limited', 'Bhabha Atomic Research Centre',
  'Vithoba Industries Pvt. Ltd', 'Lupin Limited', 'Bajaj Consumer Care Ltd', 'Blendpack', 'Marico Limited',
  'Budge Budge Refineries Ltd', 'Cachet Pharmaceuticals Pvt. Ltd.', 'Mother Dairy Fruit & Vegetable Pvt Ltd',
  'Cadila Health Care Ltd.', 'Mondelez India Foods Private Limited', '3M India Ltd', 'Castrol India Limited',
  'CavinKare Pvt. Ltd.', 'Charak Pharma Pvt. Ltd', 'Cipla Ltd', 'N K Proteins Pvt Ltd', 'Nikhil Adhesives Ltd',
  'Colgate Palmolive (India) Ltd.', 'Dabur India Ltd.', 'Nu Therapeutics Pvt. Ltd.', "Dr. Reddy's Laboratories Ltd",
  'Olivia Healthcare Industries', 'E.I. DuPont India Pvt Limited', 'Pidilite Industries Ltd.', 'Emami Ltd.',
  'Plethico Pharmaceuticals Limited', 'Excel Industries Ltd.', 'FDC Limited', 'Cremica Food Industries Ltd',
  'Schaeffler India Limited', 'Reckitt Benckiser (I) Ltd.', 'G. D. Pharmaceuticals Ltd.', 'Savita Oil Technologies Ltd',
  'Gemini Edibles And Fats India Pvt Ltd', 'Sandoz India Pvt Ltd', 'GlaxoSmithKline Pharmaceuticals Ltd',
  'Saraf Trading Corporation Pvt. Ltd', 'Godrej Consumer Products Ltd', 'T.S.R & Co, Madras',
  'Sun Pharmaceutical Industries Ltd', 'The Vanity Case Group Of Companies', 'Teva Pharma India Private Ltd.',
  'Gulf Oil Lubricants India Limited', 'HMT Bearings Limited', 'Tide Water Oil Co. (India) Ltd', 'Heinz India Pvt. Ltd.',
  'Torrent Pharmaceuticals Ltd', 'SKF India Ltd', 'Herbal Concepts Health Care Pvt. Ltd', 'UPL Limited',
  'The Himalaya Drug Company', 'Velnik India Pvt Ltd', 'Hindustan Unilever Limited',
  'Hindustan Petroleum Corporation Limited', 'Yodeva Plastics Pvt. Ltd.', 'Zim Laboratories Ltd',
  'Indian Oil Corporation Ltd.', 'Kellogg India Pvt. Ltd.', 'KSE Limited', 'Johnson & Johnson Private Limited',
  'Jyothy Labs Limited', 'Karnataka Soaps & Detergents Ltd.', 'Shilpa Medicare Ltd',
]

export const clientsInternational = [
  'Aldrich Chemical Co., U.S.A.', 'Azur SA, Cameroon', 'Canon Chemicals Ltd', 'Chemi & Cotex Industries Ltd',
  'Chemical & Allied Products, Nigeria', 'Citrol Lubricants LLC, UAE', 'Cormat Nigeria Limited', 'Dover Cosmetics Limited',
  'Falcon Chemicals Ltd', 'Ghandour Cosmetics Ltd', 'GlaxoSmithKline Sri Lanka',
  'Gulf Centre for Soap and Chemical Industries LLC', 'Kohinoor Chemical Company (Bangladesh) Limited',
  'Kuwait Lube Oil Company', 'Lanka Lubricants, Sri Lanka', 'Mamujee Products Ltd', 'Marsavco SA, DRC',
  'Mutual Food Products Ltd, Bangladesh', 'Nova Products SPRL Congo', 'Pidilite Speciality Chemicals BD Pvt. Ltd.',
  'PT. Indah Kiat Pulp & Paper TBK', 'Purechem Industries Limited', 'Strength of Nature LLC', 'Unilever Sri Lanka Limited',
]

export const clientLogos = Array.from({ length: 70 }, (_, i) => `/img/clients/${i + 1}.jpg`)

export type Application = { name: string; machines: string[]; note?: string }
export type ApplicationGroup = { id: string; title: string; text: string; items: Application[] }

const powder = [
  'pd-30-semi-automatic-powder-dozing-machine',
  'pf-45-automatic-linear-powder-filling-machine',
  'lpf-6-automatic-multi-head-linear-powder-filling-machine',
  'rpf-4-automatic-rotary-powder-filling-machine',
]
const cream = [
  'cf-30-semi-automatic-cream-filling-machine',
  'cf-45-automatic-cream-filling-machine',
  'cf-70-automatic-twin-head-cream-filling-machine',
]
const rlf = 'rlf-automatic-rotary-liquid-filling-machine'
const llf = 'llf-automatic-linear-liquid-filling-machine'

export const applicationGroups: ApplicationGroup[] = [
  {
    id: 'powders',
    title: 'Powders & spices',
    text: 'Auger fillers for non free-flowing powders; cup and weighmetric fillers for free-flowing granules.',
    items: [
      { name: 'Powder filling', machines: powder },
      { name: 'Coffee powder', machines: [...powder, 'vf-6-semi-automatic-volumetric-cup-filling-machine'] },
      { name: 'Talcum powder', machines: powder },
      { name: 'Turmeric powder', machines: powder },
      {
        name: 'Pesticides',
        machines: ['wf-1-semi-automatic-weighmetric-filling-machine'],
        note: 'Automatic weighmetric AWF-1/2 also listed — details on request.',
      },
    ],
  },
  {
    id: 'creams',
    title: 'Creams, pastes & food',
    text: 'Positive displacement piston fillers with twin rotary valves for high and low viscosity products.',
    items: [
      { name: 'Adhesives', machines: cream },
      { name: 'Mayonnaise', machines: cream },
      { name: 'Honey', machines: cream },
      { name: 'Body cream & lotion', machines: [...cream, rlf] },
    ],
  },
  {
    id: 'personal-care',
    title: 'Personal care liquids',
    text: 'From cream fillers for viscous shampoos to rotary piston fillers for high-volume lines.',
    items: [
      { name: 'Shampoo', machines: [...cream, rlf] },
      { name: 'Conditioner', machines: [...cream, rlf] },
      { name: 'Hand sanitiser', machines: [llf] },
    ],
  },
  {
    id: 'oils',
    title: 'Oils & lubricants',
    text: 'Turnkey solutions for the lube and edible oil industries, with linear and rotary piston fillers.',
    items: [
      { name: 'Lube oil', machines: [llf, rlf] },
      { name: 'Edible oil', machines: [llf, rlf] },
      { name: 'Hair oil', machines: [llf, rlf] },
    ],
  },
  {
    id: 'closures',
    title: 'Closing & sealing',
    text: 'Screw, ROPP, pump and plug closures plus induction-free pre-cut and roll-form foil sealing.',
    items: [
      {
        name: 'ROPP capping',
        machines: ['ac-1-automatic-single-station-screw-capping-machine', 'ac-rotary-multi-head-screw-capping-machine'],
      },
      {
        name: 'Pump capping',
        machines: ['ac-1-automatic-single-station-screw-capping-machine', 'cp-60-linear-cap-plug-pressing-machine'],
      },
      {
        name: 'Plug pressing',
        machines: [
          'ac-1-automatic-single-station-screw-capping-machine',
          'ac-rotary-multi-head-screw-capping-machine',
          'cp-60-linear-cap-plug-pressing-machine',
        ],
      },
      {
        name: 'Foil sealing',
        machines: ['fsc-50-monoblock-foil-sealing-capping-machine', 'safs-afs-foil-sealing-machines'],
      },
    ],
  },
  {
    id: 'pharma',
    title: 'Pharma & medical packs',
    text: 'Specialised pouch packing for medicated strips and medical products.',
    items: [
      { name: 'Oral dissolvable film strips', machines: ['fs-80-oral-strip-packing-machine'] },
      { name: 'Surgical sutures', machines: ['surgical-suture-packing-machine'] },
    ],
  },
]
