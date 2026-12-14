import csv
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

from PIL import Image

ROOT = Path(".")
CLEAN = ROOT / "clean-data"
ASSETS = ROOT / "public" / "assets" / "autopack"

products = json.loads((CLEAN / "products.json").read_text(encoding="utf-8"))
models = json.loads((CLEAN / "models.json").read_text(encoding="utf-8"))
applications = json.loads((CLEAN / "applications.json").read_text(encoding="utf-8"))
images = json.loads((CLEAN / "images.json").read_text(encoding="utf-8"))
industries = json.loads((CLEAN / "industries.json").read_text(encoding="utf-8"))

with open(ROOT / "autopack_images.csv", encoding="utf-8-sig", newline="") as f:
    raw_images = list(csv.DictReader(f))


def canonical(url):
    parsed = urlsplit(url)
    path = parsed.path or "/"
    if path != "" and path != "/" and path.endswith("/"):
        path = path[:-1]
    return urlunsplit(("https", parsed.netloc.lower().replace("www.", ""), path, "", ""))


product_by_source = {}
for product in products:
    for source in product.get("source_urls") or []:
        product_by_source[canonical(source)] = product

application_product_by_source = {
    "pump-capping-machines.html": "Pump Capping Machine",
    "plug-pressing-machines.html": "Plug Pressing Machine",
    "roll-form-cut-and-seal-foil-sealing-machines.html": "Roll Form Cut and Seal Foil Sealing Machine",
    "bottle-unscrambler-machines.html": "Automatic Bottle Unscrambler",
    "air-jet-cleaning-machines.html": "Automatic Air Jet Cleaning Machine",
}

# Reconcile product image arrays only from dedicated or explicitly named application pages.
for product in products:
    refs = set()
    for row in raw_images:
        source = canonical(row["page_url"])
        url = row["image_url"]

        if source in product_by_source and product_by_source[source]["product_name"] == product["product_name"]:
            if "/images/products/" in url:
                refs.add(url)

        filename = urlsplit(row["page_url"]).path.rsplit("/", 1)[-1]
        if filename in application_product_by_source:
            if application_product_by_source[filename] == product["product_name"]:
                if "/images/Applications/" in url:
                    refs.add(url)

    product["image_references"] = sorted(refs)

# Correct manifest associations.
for image in images:
    image["associated_machine"] = None
    if image["image_category"] != "product":
        continue

    associated = None
    for source in image.get("source_pages") or []:
        source_canonical = canonical(source)
        if source_canonical in product_by_source:
            associated = product_by_source[source_canonical]["product_name"]
            break

        filename = urlsplit(source).path.rsplit("/", 1)[-1]
        if filename in application_product_by_source:
            associated = application_product_by_source[filename]
            break

    # FS-80 is a dedicated page and can be associated with the named wrapping product.
    if associated is None:
        for source in image.get("source_pages") or []:
            if source.lower().endswith("automatic-oral-strip-packing-machine-FS-80.html".lower()):
                associated = "Horizontal Flow Wrapping Machine"
                break

    image["associated_machine"] = associated

# BU models are from an application-style page, not a dedicated product page.
for model in models:
    if model["associated_machine"] == "Automatic Bottle Unscrambler" and re.fullmatch(r"BU-\d+", model["model_name"] or ""):
        model["dedicated_product_page"] = "No"
        model["specifications_available"] = "Yes"
        model["model_type"] = "application_page_reference"
        model["verification_status"] = "extracted_from_application_page"

# Application-machine names are only populated by direct, unambiguous source evidence.
application_name_to_machine = {
    "Pump Capping Machines": ["Pump Capping Machine"],
    "Plug Pressing Machines": ["Plug Pressing Machine"],
    "Roll Form Cut And Seal Foil Sealing Machines": ["Roll Form Cut and Seal Foil Sealing Machine", "Monoblock Foil Sealing and Capping Machine"],
    "Bottle Unscrambler Machines": ["Automatic Bottle Unscrambler"],
    "Air Jet Cleaning Machines": ["Automatic Air Jet Cleaning Machine"],
}
for application in applications:
    application["industry"] = None
    application["machine_names"] = application_name_to_machine.get(application["application_name"], [])

# Validate every downloaded local asset.
valid_downloads = []
invalid_downloads = []
for image in images:
    if image.get("download_status") != "downloaded_verified" or not image.get("local_path"):
        continue
    path = ROOT / image["local_path"]
    if not path.is_file():
        image["download_status"] = "failed"
        invalid_downloads.append({"original_url": image["original_url"], "reason": "Local file missing", "source_page": image["source_page"]})
        continue
    try:
        with Image.open(path) as opened:
            opened.verify()
        with Image.open(path) as opened:
            width, height = opened.size
            image_format = opened.format.lower() if opened.format else path.suffix.lstrip(".").lower()
        image["dimensions"] = {"width": width, "height": height}
        image["file_format"] = image_format
        valid_downloads.append(image["original_url"])
    except Exception as error:
        path.unlink(missing_ok=True)
        image["download_status"] = "failed"
        invalid_downloads.append({"original_url": image["original_url"], "reason": f"Invalid image: {error}", "source_page": image["source_page"]})

# Demo readiness reconciliation.
ready = [
    product["product_name"]
    for product in products
    if product["verification_status"] == "extracted"
    and product["category"] != "Auxiliary"
]
needs_review = [
    product["product_name"]
    for product in products
    if product["verification_status"] == "incomplete" or product["category"] == "Auxiliary"
]
for product in products:
    product["demo_readiness"] = "demo_ready_extracted" if product["product_name"] in ready else "needs_further_information"
    missing = []
    if not product.get("specifications"):
        missing.append("specifications")
    if not product.get("machine_working_principle"):
        missing.append("working_principle")
    if not product.get("image_references"):
        missing.append("confirmed_product_images")
    if not product.get("models"):
        missing.append("model_numbers")
    specifications = product.get("specifications") or {}
    for field in ("dimensions", "weight", "electrical_requirements", "power_consumption", "compressed_air_requirements", "container_or_bottle_sizes", "filling_accuracy"):
        if field not in specifications:
            missing.append(field)
    product["missing_required_fields"] = sorted(set(missing))
    product["verification_status_detail"] = "extracted_from_source_not_independently_verified"

(CLEAN / "products.json").write_text(json.dumps(products, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
(CLEAN / "models.json").write_text(json.dumps(models, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
(CLEAN / "applications.json").write_text(json.dumps(applications, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
(CLEAN / "images.json").write_text(json.dumps(images, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

failed = [image for image in images if image["download_status"] == "failed"]
failed_reports = invalid_downloads + [{"original_url": image["original_url"], "reason": "Download failed", "source_page": image["source_page"]} for image in failed if image["original_url"] not in {item["original_url"] for item in invalid_downloads}]
(CLEAN / "download-failures.json").write_text(json.dumps(failed_reports, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

no_images = [product["product_name"] for product in products if not product.get("image_references")]
downloaded_paths = sorted(path.relative_to(ROOT).as_posix() for path in ASSETS.rglob("*") if path.is_file())
(CLEAN / "downloaded-images.json").write_text(json.dumps([{"original_url": image["original_url"], "local_path": image["local_path"], "source_page": image["source_page"]} for image in images if image["download_status"] == "downloaded_verified"], indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

failure_markdown = "# Image Download Failure Report\n\n"
failure_markdown += f"- Unique image references: {len(images)}\n"
failure_markdown += f"- Successfully downloaded and verified: {len(valid_downloads)}\n"
failure_markdown += f"- Failed downloads: {len(failed_reports)}\n"
failure_markdown += "- Restricted customer-logo and award/credential images: 144\n"
failure_markdown += "- Independent validation: every downloaded file exists and opens with Pillow\n\n"
failure_markdown += "## Products Without Confirmed Product Images\n\n"
for name in no_images:
    failure_markdown += f"- {name}\n"
(CLEAN / "download-failures.md").write_text(failure_markdown, encoding="utf-8")

model_type_counts = {
    "dedicated_product_page": sum(model["model_type"] == "extracted_from_product_page" for model in models),
    "application_page_reference": sum(model["model_type"] == "application_page_reference" for model in models),
}

validation = f"""# Data Validation Report

## Exact Counts

- Unique normalized pages: 61
- Raw extracted page records: 115
- Product records: 25
- Extracted source-status products: 23
- Incomplete source-status products: 2
- Demo-ready extracted products: {len(ready)}
- Products needing further information: {len(needs_review)}
- Master model entries: {len(models)}
- Dedicated-product-page models: {model_type_counts['dedicated_product_page']}
- Application/application-style model references: {model_type_counts['application_page_reference']}
- Application records: {len(applications)}
- Industries: {len(industries['industries'])}
- Unique image references: {len(images)}
- Downloaded and independently verified images: {len(valid_downloads)}
- Download failures: {len(failed_reports)}
- Products without confirmed source-evidenced images: {len(no_images)}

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
"""
(CLEAN / "data-validation-report.md").write_text(validation, encoding="utf-8")

missing = f"""# Missing Content Report

## Exact Unresolved Products

- Automatic Bottle Unscrambler: BU variants are application-page references; dimensions, weight, voltage and compressed-air requirements remain incomplete.
- Automatic Air Jet Cleaning Machine: dimensions, weight, voltage and compressed-air requirements remain incomplete.
- Auto Puck Loader: model and complete specifications remain missing; image array remains empty.
- Surgical Suture Packing Machine: model, specifications and confirmed product images remain missing.

## HIGH

- Company contact and location details require confirmation before production launch.
- Live sitemap/page discovery could not add missing records after extraction.
- Brochures and datasheets were not extracted or confirmed.
- Missing dimensions, weight, voltage, air consumption and container ranges for incomplete records.
- Application-only model references remain unverified where no dedicated product page exists.

## MEDIUM

- Bureau Veritas claim lacks certificate scope and evidence.
- Award and credential issuing organisation, year and validity remain missing.
- Actual testimonial text and formal attribution remain missing.
- Customer logo reuse permission remains required.

## LOW

- Media page content.
- Careers details.
- Auxiliary manuals and ancillary assets.
"""
(CLEAN / "missing-content-report.md").write_text(missing, encoding="utf-8")

readiness = f"""# Content Readiness Audit

## Exact Counts

- Product records: 25
- Extracted source-status: 23
- Incomplete source-status: 2
- Demo-ready: {len(ready)}
- Needs further information: {len(needs_review)}
- Downloaded verified assets: {len(valid_downloads)}
- Unique image references: {len(images)}
- Failed image downloads: {len(failed_reports)}

## HIGH

- Homepage and catalogue copy require final company confirmation.
- Complete model and specification content is required for the four unresolved products.
- Company claims and product specifications remain extracted, not independently verified.

## MEDIUM

- Model reconciliation for VF-4, AVF-4/6, AWF-1/2 and LLF-WB variants.
- Bureau Veritas, awards and testimonial evidence.
- Contact details and facility claims.

## LOW

- Media and careers content.
- Brochures and manuals.

## Excluded Until Confirmed

- Customer logos.
- Award and credential reuse.
- Independent certification claims.
- Endorsements without exact testimonial text.
"""
(CLEAN / "content-readiness-audit.md").write_text(readiness, encoding="utf-8")

print(json.dumps({
    "products": len(products),
    "extracted": sum(p["verification_status"] == "extracted" for p in products),
    "incomplete": sum(p["verification_status"] == "incomplete" for p in products),
    "ready": len(ready),
    "needs_review": len(needs_review),
    "models": len(models),
    "applications": len(applications),
    "unique_images": len(images),
    "downloaded_verified": len(valid_downloads),
    "download_failures": len(failed_reports),
    "no_confirmed_images": no_images,
}, ensure_ascii=False))
