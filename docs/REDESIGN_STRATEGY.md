# Redesign Strategy

## Objective

Create a distinctive, useful Autopack website for production and procurement teams. The visual design should feel art-directed and technically credible while helping visitors move from a packaging task to a machine and a real enquiry.

## Creative concept: the machine atlas

Treat the site as an editorial field guide to packaging machinery and the production floor. Use large, source-accurate machine photography; strong typographic hierarchy; a compact technical index; and a deliberate change of pace between catalogue, editorial feature, interactive finder and company evidence.

The visual system uses chalk paper, graphite, cobalt blue and oxide orange. Fine rules, mono labels and limited glass overlays add an industrial-document quality. Bento layouts are reserved for content that benefits from grouping; machine families and product information use indexes, rows and image-led compositions instead of a repeated card grid.

## Homepage sequence

1. **Opening image and proposition:** an Autopack machine photograph, a concise statement, and direct finder/catalogue paths.
2. **Machine atlas:** all five families, with source images and links into category pages.
3. **Machines in focus:** one larger product story with a small index of related machine records.
4. **Find a machine:** the existing data-driven wizard, with explainable matches and an enquiry fallback.
5. **Applications:** published product/application themes and company-listed sectors.
6. **Manufacturing:** actual facility photography and company-published location information.
7. **Clientele:** retain the rolling Autopack logo strip; keep assets undistorted, the loop seamless and slow, pause on interaction, and stop it for reduced-motion users.
8. **Enquiry:** a direct next step with honest form status.

## Functional foundation

Keep the Next.js App Router, typed machine catalogue, category and product routes, search/filter controls, machine finder, company pages, and enquiry flow. Improve the global page shell, typography, product-image presentation and browsing hierarchy without discarding functional work that already serves the brief.

## Content and media rules

- The cleaned scraper data, source mappings and downloaded Autopack images are the content reference.
- Preserve the distinction between source-extracted and independently verified information.
- Do not infer product/image relationships from category membership or filenames alone.
- Mark incomplete records and omit missing details rather than filling gaps.
- Client names and images come from Autopack material; do not infer a one-to-one mapping between the numbered logo image files and names.
- Do not turn client listings into testimonials or imply a specific endorsement.
- Customer-logo permission remains a launch-review item in the supplied audit.

## Motion and accessibility

Use CSS motion for image entry, hover feedback and the continuous logo strip. Keep motion short and tied to user feedback. Support keyboard focus, visible controls, semantic headings, useful image text, mobile layouts and `prefers-reduced-motion`.

## UI resources and dependencies

Use Watermelon UI and React Bits as implementation references, not as page templates. Prefer native CSS and existing React primitives for effects that are small and local. Add a library only if it solves a concrete interaction or accessibility need better than the existing stack.

## Implementation sequence

1. Reconfirm repository instructions, route/data structure and reference assets.
2. Establish the shared visual system and navigation/page shell.
3. Build the homepage story and refine the logo marquee.
4. Apply the system to catalogue, category, product and finder experiences.
5. Align the company, applications, infrastructure, services and enquiry pages.
6. Review content integrity, responsive layouts, accessibility and interactions.
7. Update the audit, design decisions and implementation notes with verified results and remaining client decisions.
