# Content Audit

## Missing or Incomplete Information

- The Media page says **“Details available in shortly”** and has no substantive content.
- The Auto Puck Loader page says only that details will be available shortly; model numbers and complete specifications are missing.
- The Oral Dissolvable Film Strip Packing Machine and Surgical Suture Packing Machine pages say details will be available shortly, but their application content exists. Models and specifications remain incomplete.
- The roll-form foil-sealing application page has model names but no complete product dimensions or a consolidated specification table.
- Several product pages do not provide exact dimensions, weight, electrical voltage, model-specific air consumption, or model-specific container ranges.
- No brochure, datasheet, catalogue PDF, or formal certification document was extracted.
- The extracted files do not include testimonial text for BPCL, Colgate Palmolive India Ltd, or Indian Oil Corporation Limited. Only their names are listed under Testimonials.
- Client and global-presence claims are company-published; independent verification is not present in the extracted source set.

## Duplicate Content

- The homepage and `/index.html` contain substantially duplicate content.
- HTTP and HTTPS variants of some product pages appear in `autopack_pages.json` and `autopack_content.md`:
  - `rotary-liquid-filling-machine.html`
  - `semi-automatic-weighmetric-filling-machine.html`
  - `automatic-rotary-capping-machine.html`
  - `automatic-carton-collating-overwrapping-machine-CW-20.html`
  - `automatic-flow-wrap-machine-HT-80.html`
  - `automatic-oral-strip-packing-machine-FS-80.html`
- Several category overview pages repeat the machines already listed on `products.html` and in homepage navigation.
- The About Us, Infrastructure, Services, Global Presence and Clientele content appears in both HTTPS and HTTP extraction sections in the combined markdown.

## Encoding and Source Quality Issues

- `autopack_pages.csv` and `autopack_content.md` contain mojibake such as `â`, `Â±`, `â`, `â` and `â` for punctuation and symbols.
- The original JSON extraction preserves more reliable text than the rendered combined Markdown in some cases, but accuracy should be confirmed by viewing live pages before public reuse.
- Some page headings and descriptions appear to be SEO-style copy with generic statements that cannot be attributed to the listed Autopack product specifications without confirmation.

## Questionable or Unverified Claims

- “5000+” installed machines and “more than a thousand” satisfied customers need independent support or updated confirmation.
- “Over four decades” and “premium/reliable supplier” are company marketing claims, not independently verified facts.
- “Machines are tested, certified and recommended by Bureau Veritas for IOCL/HPCL” is published in the company content, but the underlying certificate/scope was not extracted.
- SME Award and India5000 Nomination Certificate images exist, but their issuing authority, dates, scope and current validity require confirmation. They should not be represented as ISO or general quality certifications.
- The client/logo page does not establish logos, approval, testimonial rights or contractual endorsement. **Do not reuse customer logos or imply endorsement without permission.**
- International client and five-continent presence claims require current-date confirmation.
- Claims such as GMP compliance in application pages are presented as descriptive text. Confirmation against the exact model and available documentation is needed.
- CE-certified conditioner-page wording is generic and is not a verified product model certification. Mark it unverified.
- Published output numbers, such as the Lube Oil page's accuracy “±0.5 percent,” should be checked against a model-specific datasheet before quoting.

## Image Usage

- Customer logos in `/images/Clientele/` have no extracted names tied to image filenames.
- Credential and award images may be genuine but are not enough to establish scope or validity without the original certificates.
- Product and company images are identified by URL only; no image licensing or reuse approval was extracted.

## Data Integrity Notes

- Null values are used for unavailable fields.
- Application-page models are preserved even when no dedicated machine specification page exists.
- Auxiliary machines are included in `products.json` and marked as outside the Filling/Capping/Wrapping/Monoblock taxonomy where appropriate.
- Machine names and model strings preserve the extracted website wording, including differences such as “Dozing” and “Weighmetric.”
