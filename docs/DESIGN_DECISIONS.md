# Design Decisions

## Concept

The visual concept is a machine atlas: a premium industrial editorial system that feels like a carefully composed field guide to Autopack’s equipment and manufacturing work. The homepage uses an actual machinery video, a varied family index, a featured-machine composition, an interactive finder, and documentary company sections.

## Visual language

- Chalk paper and graphite establish a technical-journal foundation.
- Cobalt marks navigation, links and active discovery actions.
- Oxide orange is a restrained signal for detail, emphasis and motion anchors.
- Archivo supplies the primary interface voice; IBM Plex Mono carries model and technical labels.
- Fine rules and square geometry create order without turning every content group into a card.
- Selective glass appears on image labels and small overlays only.
- Machine photography is source-derived, presented without unnecessary cropping where the machine itself is the subject, and normalized to a shared catalogue aspect ratio.
- The homepage hero uses the supplied Monoblock Liquid Filling and Capping video with a static poster, a restrained navy tint, and viewport-triggered playback. Reduced-motion visitors retain the poster.
- Machines in Focus uses a pale blue surface to distinguish it while keeping the machines prominent.

## Composition

- Homepage sections use different structures: split editorial opening, asymmetric family grid, featured image plus compact index, finder panel, application index, manufacturing image and logo strip.
- Category and catalogue browsing remain practical and searchable, with image-led entries and less ornamental framing.
- Product pages prioritize verified imagery, model names, published specifications and explicit data-status notes.

## Motion

- The client-logo strip loops continuously with duplicated sequence width, pauses on hover/focus and stops for reduced-motion users.
- Small image and arrow transitions provide spatial feedback.
- Avoid scroll-jacking, constant parallax and motion that delays access to information.

## Data presentation

- Keep source-published content distinct from independently verified claims.
- Do not fill incomplete machine records with inferred specifications.
- Keep client logo artwork unmapped to names unless the source confirms the association; permission remains subject to the project audit.
- The About timeline uses only years present in the scraped company history. Export market markers use the source-listed markets and carry an explicit qualification that current installations are not confirmed.
- Do not create testimonials from client listings.

## Rejected approaches

- Reusing the v0 homepage or the Framer static export as a template.
- Generic SaaS or dashboard framing.
- Repeating identical rounded-card grids down the page.
- Oversized gradients, glows or decorative effects without a user purpose.
- Stretching logos or cropping machine photographs to fit arbitrary card ratios.
- Unverified customer counts, installation figures, certifications or endorsements.
