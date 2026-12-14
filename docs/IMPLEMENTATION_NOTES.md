# Implementation Notes

## Application

The maintained demo is `autopack-demo/`, built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS and Lucide icons. Product, company and finder data live in the existing `lib/` modules. The previous v0, Framer recreation and scraper remain under `references/`.

## Current redesign work

- Introduced the machine-atlas visual system: chalk paper, graphite, cobalt and oxide orange.
- Rebuilt the homepage into an image-led opening, asymmetric machine-family index, featured-machine story, data-driven finder, applications index, manufacturing feature, logo loop and enquiry path.
- Updated shared page headings and machine cards to use an editorial hierarchy with reduced card framing.
- Changed machine photo presentation to contain images where cropping could hide equipment.
- Preserved the 70-image Autopack logo strip, slowed its loop, retained hover/focus pause, added edge fade and added reduced-motion handling. No image is labeled with a client name because the filenames are not mapped to cleaned client records.
- Replaced an unverified one-working-day response promise with a recorded-enquiry confirmation.
- Updated the source-data content audit and design documentation.

## Enquiry behavior

The server action validates fields and attempts to store an enquiry in the PostgreSQL `enquiries` table using `DATABASE_URL`. A successful database insert produces the message “Your enquiry has been recorded.” A failed insert displays a contact fallback; the UI does not claim delivery when storage fails. A database must be configured for successful submission.

## Research notes

- Industrial references reviewed: [Accupack](https://www.accupackengineering.com/), [TCPL](https://www.tcpl.in/), [IMA](https://imagroup.com/), [Serac](https://www.serac-group.com/), [Marchesini](https://www.marchesini.com/en), [Krones](https://www.krones.com/en/) and [Syntegon](https://www.syntegon.com/solutions/food/packaging-automation/).
- Autopack’s `autopackmachines.com` could not be opened directly in the research browser. The supplied scraper data and reports remain the content source; no alternate Autopack domain was substituted.
- Watermelon UI’s block, animation and template catalogs and developer/agent documentation were inspected. Its component-source model is compatible with the stack, but its ready-made layouts were not used as templates.
- React Bits Logo Loop, Split Text, Animated Content, Scroll Expand and Carousel were reviewed. The CSS logo loop already in the project matches the continuous marquee behavior with less runtime and dependency weight; the featured and headline effects were kept restrained for industrial credibility.
- No new UI or motion dependencies were added.

## Validation completed

- `npm.cmd run build` passed and generated all 42 routes.
- `npx.cmd tsc --noEmit` passed separately because the project config tells `next build` to ignore type errors.
- Finder matching logic passed a temporary check covering a valid cream-filling match, explainable results, an unlisted-capacity confirmation case and a no-match consultation fallback.
- Production-server HTTP smoke checks returned 200 for the homepage, catalogue, all five category pages, a product page, finder, applications, company pages, contact and quote routes; representative machine, logo, client and facility assets returned 200.
- Scraper JSON inventory was recounted: 25 products, 78 models, 26 applications, 23 industries, 61 normalized pages, 454 image references and 266 downloaded images.

## Remaining validation and review

- Browser-based visual checks at desktop and mobile sizes are still needed; no browser automation bridge is available in this session.
- Exercise the responsive menu, catalogue search/filters, finder choices, logo pause/reduced motion and enquiry validation in a browser before presenting the demo.
- Confirm current contact/facility details, company claims and product specifications with Autopack before production.
- Confirm permission to use the customer logo artwork for public production.
- Configure and verify the PostgreSQL database before accepting live enquiries.
- Four incomplete product records and two products without source-confirmed images are documented in `CONTENT_AUDIT.md`.
