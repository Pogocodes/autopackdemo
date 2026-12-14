# Project Audit

## Sources available

- `references/v0/`: Next.js 16, React 19, TypeScript and Tailwind implementation with catalog, product detail, finder, supporting pages and enquiry routes.
- `references/framer/`: Portable HTML/CSS/JavaScript recreation of the Framer landing-page demo. It includes a carousel and selected machine/factory assets, but is not an editable native Framer project.
- `references/scraper/`: Scraped source data, cleaned JSON, validation reports, source mapping and downloaded Autopack assets.

The original source folders remain outside `autopack-demo` and are not modified.

## Strongest foundation

The v0 Next.js implementation is the strongest maintainable foundation because it already provides:

- App Router routes and metadata
- Typed machine/category data
- Search and filter behavior
- Machine detail pages
- A guided finder flow
- Supporting company, application, contact and infrastructure pages
- Existing product/factory imagery

The Framer static export is a visual implementation reference. Its strongest elements are restrained industrial presentation, selected photography and a lightweight carousel. It is not used as the application source.

## Data readiness

The cleaned scraper reports:

- 61 unique normalized pages
- 25 product records
- 23 extracted source-status products
- 2 incomplete source-status products
- 21 demo-ready extracted products
- 78 reconciled model entries
- 26 application records
- 23 industry records
- 266 independently verified downloaded images

The unresolved source-status products are `Auto Puck Loader` and `Surgical Suture Packing Machine`. The unresolved technical detail records are `Automatic Bottle Unscrambler` and `Automatic Air Jet Cleaning Machine`.

## Image readiness

The promoted v0 project contains 23 machine photographs, 9 plant/service photographs and 70 client-image slots. The scraper archive contains 214 product assets, 12 infrastructure assets, 32 banners and 8 company assets. Product-image associations must remain evidence-led and should not use a generic category image for an individual machine unless the source supports it.

## Claims requiring review

The existing v0 copy includes figures such as `5,000+ machines installed` and `1,000+ customers served`. These are not independently validated by the supplied audit and should not be presented as final facts until confirmed. Customer logos also require usage permission and were excluded from the final source-data claims.

## Weaknesses to improve

- Replace or qualify unsupported homepage statistics.
- Reduce repetitive card-heavy compositions.
- Improve visual hierarchy and product storytelling.
- Add source-accurate banners and infrastructure media where usable.
- Verify live form behavior and label backend limitations honestly.
- Add a complete responsive visual pass and browser testing.
