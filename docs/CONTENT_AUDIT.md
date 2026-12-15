# Content Audit

## Current scraped-data inventory

Recounted from `references/scraper/clean-data` during the redesign:

- 25 product records
- 78 model records
- 26 applications
- 23 industries
- 61 normalized pages
- 454 image references
- 266 downloaded image files; the historical report records zero download failures
- 98 client-name records, including national and international lists
- 4 testimonial records, of which only one has quote text and its attribution is unverified
- 0 verified certifications in the cleaned certification record

These are extraction counts. They do not mean the underlying claims have been independently validated.

## Retained source-published information

- Company name: Autopack Machines Pvt. Ltd.
- Establishment year: 1978
- Office and works addresses as listed in cleaned company/contact data
- Product names, model references and specifications tied to source pages
- Company-listed sectors and applications
- Client names explicitly listed by Autopack
- Company history years and milestone descriptions are taken from the cleaned `company-content.json` history extracted from Autopack's About page. The redesigned timeline groups entries by the six published years: 1978, 1988, 1998, 2005, 2007 and 2018.
- The ECharts globe markers use the source-listed export markets in `company-content.json`; the page labels them as markets listed by Autopack and notes that current installations are not independently confirmed.

## Incomplete product records

- `Automatic Bottle Unscrambler`: BU model references appear on application pages; technical requirements are incomplete.
- `Automatic Air Jet Cleaning Machine`: dimensions, weight, voltage and air requirements are incomplete.
- `Auto Puck Loader`: model/specifications are incomplete and no source-confirmed image is associated.
- `Surgical Suture Packing Machine`: model/specifications are incomplete and no source-confirmed image is associated.

The product pages must show available data and a clear incomplete-data note. Finder results for uncertain capacity or suitability must ask the visitor to confirm with Autopack.

## Claims requiring company confirmation

- Exact customer and installation counts
- Bureau Veritas testing/certification wording and scope
- Award and credential claims, issuing bodies, dates and validity
- Testimonial quotations and named attributions
- International presence and export-market claims as current statements
- Facility areas, employee counts, power supply and manufacturing capability figures
- Contact details and works locations before production launch

## Logo and testimonial handling

- `references/scraper/clean-data/clients.json` contains 98 extracted names; its client records have empty `logo_image_urls`.
- The demo contains 70 numbered image files in `public/img/clients/`; their filenames do not map them to the cleaned client records. They are displayed in the concept carousel without inferred name labels.
- Logo reuse permission remains unconfirmed in the supplied audits and must be confirmed before public production use.
- Do not convert client listings into endorsements or testimonials. The cleaned testimonial records explicitly have incomplete or unverified attribution.

## Image policy

- Use a product photo only when the source mapping associates it with that product.
- Do not use a category image as a machine-specific photograph without source evidence.
- Preserve machine images with `object-contain` where cropping would obscure equipment.
- Use a neutral placeholder for records without a confirmed product image.
- Treat award and credential images as unverified claims, not certification proof.
