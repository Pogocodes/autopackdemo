# Data Validation Report

## Exact Counts

- Unique normalized pages: 61
- Raw extracted page records: 115
- Product records: 25
- Extracted source-status products: 23
- Incomplete source-status products: 2
- Demo-ready extracted products: 21
- Products needing further information: 4
- Master model entries: 78
- Dedicated-product-page models: 67
- Application/application-style model references: 11
- Application records: 26
- Industries: 23
- Unique image references: 454
- Downloaded and independently verified images: 266
- Download failures: 0
- Products without confirmed source-evidenced images: 2

## Reconciliation

The 21/4 demo-readiness split is separate from the 23/2 source-status split:

- 21 products are usable for the demo as extracted source content, not independently verified facts.
- Automatic Bottle Unscrambler and Automatic Air Jet Cleaning Machine are extracted but require technical completeness review.
- Auto Puck Loader and Surgical Suture Packing Machine remain incomplete.

The exact unresolved products are:

- Automatic Bottle Unscrambler
- Automatic Air Jet Cleaning Machine
- Auto Puck Loader
- Surgical Suture Packing Machine

## Image Validation

- 266 image files exist under `public/assets/autopack/`.
- Every downloaded file was opened and verified with Pillow.
- Customer logos and award/credential images were not downloaded.
- Product arrays contain only source-evidenced page images.
- Auto Puck Loader and Surgical Suture Packing Machine have empty image arrays.

## Raw and Model Integrity

- Every product has at least one source URL.
- Duplicate product slugs: 0
- Duplicate model names: 0
- All 115 source-mapping rows are preserved.
- BU-900, BU-1000, BU-1200 and BU-1500 are application-page references, not dedicated-page models.
- Original raw extraction checksums remain unchanged.
- All generated JSON files parse successfully.
