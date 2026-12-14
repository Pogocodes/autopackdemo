import csv
import hashlib
import json
import re
import shutil
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from PIL import Image, UnidentifiedImageError

ROOT = Path(".")
CLEAN = ROOT / "clean-data"
ASSETS = ROOT / "public" / "assets" / "autopack"

with open(CLEAN / "products.json", encoding="utf-8") as f:
    products = json.load(f)
with open(CLEAN / "models.json", encoding="utf-8") as f:
    models = json.load(f)
with open(CLEAN / "images.json", encoding="utf-8") as f:
    images = json.load(f)
with open(ROOT / "autopack_images.csv", encoding="utf-8-sig", newline="") as f:
    raw_images = list(csv.DictReader(f))


def slug(value):
    return re.sub(r"[^a-z0-9]+", "-", (value or "").lower()).strip("-")


product_by_source = {}
for product in products:
    for source in product.get("source_urls") or []:
        product_by_source[source] = product

application_image_pages = {
    "https://autopackmachines.com/pump-capping-machines.html": "Pump Capping Machine",
    "http://autopackmachines.com/pump-capping-machines.html": "Pump Capping Machine",
    "https://autopackmachines.com/plug-pressing-machines.html": "Plug Pressing Machine",
    "http://autopackmachines.com/plug-pressing-machines.html": "Plug Pressing Machine",
    "https://autopackmachines.com/roll-form-cut-and-seal-foil-sealing-machines.html": "Roll Form Cut and Seal Foil Sealing Machine",
    "http://autopackmachines.com/roll-form-cut-and-seal-foil-sealing-machines.html": "Roll Form Cut and Seal Foil Sealing Machine",
    "https://autopackmachines.com/bottle-unscrambler-machines.html": "Automatic Bottle Unscrambler",
    "http://autopackmachines.com/bottle-unscrambler-machines.html": "Automatic Bottle Unscrambler",
    "https://autopackmachines.com/air-jet-cleaning-machines.html": "Automatic Air Jet Cleaning Machine",
    "http://autopackmachines.com/air-jet-cleaning-machines.html": "Automatic Air Jet Cleaning Machine",
}

# Reclassify application-page product evidence and populate only evidenced product arrays.
for image in images:
    matching_page = next((page for page in image["source_pages"] if page in application_image_pages), None)
    if matching_page:
        image["image_category"] = "product"
        image["associated_machine"] = application_image_pages[matching_page]

for product in products:
    refs = set(product.get("image_references") or [])
    for row in raw_images:
        machine = application_image_pages.get(row["page_url"])
        if machine == product["product_name"]:
            refs.add(row["image_url"])
    product["image_references"] = sorted(refs)

# BU variants come from the application-style page, not a dedicated model page.
for model in models:
    if model["associated_machine"] == "Automatic Bottle Unscrambler" and model["model_name"].startswith("BU-"):
        model["dedicated_product_page"] = "No"
        model["specifications_available"] = "Yes"
        model["model_type"] = "application_page_reference"
        model["verification_status"] = "extracted_from_application_page"

# Explicit readiness reconciliation. Verification remains unverified; this is website demo readiness, not independent certification.
ready_names = [
    p["product_name"] for p in products
    if p["verification_status"] == "extracted" and p["category"] != "Auxiliary"
]
incomplete_names = [
    p["product_name"] for p in products
    if p["verification_status"] == "incomplete" or p["category"] == "Auxiliary"
]
for product in products:
    if product["product_name"] in ready_names:
        status = "demo_ready_extracted"
    else:
        status = "needs_further_information"
    product["demo_readiness"] = status

    missing = []
    specifications = product.get("specifications") or {}
    if not specifications:
        missing.append("specifications")
    if not product.get("machine_working_principle"):
        missing.append("working_principle")
    if not product.get("image_references"):
        missing.append("confirmed_product_images")
    if not product.get("models"):
        missing.append("model_numbers")
    for field in ("dimensions", "weight", "electrical_requirements", "power_consumption", "compressed_air_requirements", "container_or_bottle_sizes", "filling_accuracy"):
        if field not in specifications:
            missing.append(field)
    product["missing_required_fields"] = sorted(set(missing))
    product["verification_status_detail"] = "extracted_from_source_not_independently_verified"

with open(CLEAN / "products.json", "w", encoding="utf-8") as f:
    json.dump(products, f, indent=2, ensure_ascii=False)
    f.write("\n")
with open(CLEAN / "models.json", "w", encoding="utf-8") as f:
    json.dump(models, f, indent=2, ensure_ascii=False)
    f.write("\n")

# Download useful image categories. Client logos and credentials are never downloaded.
allowed_categories = {"product", "factory", "company", "homepage_banner"}
failures = []
successes = []
ASSETS.mkdir(parents=True, exist_ok=True)

subdirs = {
    "product": "products",
    "factory": "infrastructure",
    "company": "company",
    "homepage_banner": "banners"
}

for image in images:
    category = image["image_category"]
    if category not in allowed_categories:
        if category in ("client_logo", "award_or_credential"):
            image["download_status"] = "not_downloaded_reuse_unapproved"
            image["reuse_approval_status"] = "unapproved"
        else:
            image["download_status"] = "not_downloaded_irrelevant_or_not_selected"
            image["reuse_approval_status"] = "needs_confirmation"
        continue

    original = image["original_url"]
    try:
        request = Request(original, headers={"User-Agent": "AutopackContentAudit/1.0"})
        with urlopen(request, timeout=30) as response:
            data = response.read()
            content_type = response.headers.get("Content-Type", "")
    except (HTTPError, URLError, TimeoutError) as error:
        image["download_status"] = "failed"
        failures.append({"original_url": original, "reason": f"{type(error).__name__}: {error}", "source_page": image["source_page"]})
        continue

    if not data:
        image["download_status"] = "failed"
        failures.append({"original_url": original, "reason": "Empty response", "source_page": image["source_page"]})
        continue

    extension = Path(original.split("?", 1)[0]).suffix.lower()
    if extension not in (".jpg", ".jpeg", ".png", ".gif", ".webp"):
        image["download_status"] = "failed"
        failures.append({"original_url": original, "reason": f"Unsupported extension: {extension}", "source_page": image["source_page"]})
        continue

    destination_dir = ASSETS / subdirs[category]
    if category == "product":
        associated = image.get("associated_machine")
        product_category = None
        if associated:
            found = next((p for p in products if p["product_name"] == associated), None)
            if found:
                product_category = found["category"].lower()
        destination_dir = destination_dir / (product_category if product_category in ("filling", "capping", "wrapping", "monoblock", "auxiliary") else "unclassified")
    destination_dir.mkdir(parents=True, exist_ok=True)

    stem = slug(Path(original.split("?", 1)[0]).stem) or "image"
    hash_suffix = hashlib.sha1(original.encode("utf-8")).hexdigest()[:8]
    filename = f"{stem}-{hash_suffix}{extension if extension != '.jpeg' else '.jpg'}"
    destination = destination_dir / filename

    try:
        destination.write_bytes(data)
        with Image.open(destination) as opened:
            opened.verify()
        with Image.open(destination) as opened:
            width, height = opened.size
            image_format = opened.format.lower() if opened.format else extension.lstrip(".")
    except (UnidentifiedImageError, OSError, ValueError) as error:
        destination.unlink(missing_ok=True)
        image["download_status"] = "failed"
        failures.append({"original_url": original, "reason": f"Invalid image: {error}", "source_page": image["source_page"]})
        continue

    relative = destination.relative_to(ROOT).as_posix()
    image["local_filename"] = filename
    image["local_path"] = relative
    image["dimensions"] = {"width": width, "height": height}
    image["file_format"] = image_format
    image["download_status"] = "downloaded_verified"
    image["reuse_approval_status"] = "publicly_accessible_reuse_pending_owner_confirmation"
    successes.append({"original_url": original, "local_path": relative, "source_page": image["source_page"]})

with open(CLEAN / "images.json", "w", encoding="utf-8") as f:
    json.dump(images, f, indent=2, ensure_ascii=False)
    f.write("\n")

(CLEAN / "download-failures.json").write_text(json.dumps(failures, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
failed_markdown = "# Image Download Failure Report\n\n"
failed_markdown += f"Successfully downloaded and verified: {len(successes)}\n\n"
failed_markdown += f"Failed downloads: {len(failures)}\n\n"
if failures:
    for failure in failures:
        failed_markdown += f"- `{failure['original_url']}` — {failure['reason']} (Source: `{failure['source_page']}`)\n"
else:
    failed_markdown += "No allowed download failed.\n"
(CLEAN / "download-failures.md").write_text(failed_markdown, encoding="utf-8")

with open(CLEAN / "downloaded-images.json", "w", encoding="utf-8") as f:
    json.dump(successes, f, indent=2, ensure_ascii=False)
    f.write("\n")

print(json.dumps({
    "successes": len(successes),
    "failures": len(failures),
    "products_ready": len(ready_names),
    "products_needing_information": len(incomplete_names),
    "product_images_confirmed": sum(bool(p["image_references"] ) for p in products),
}, ensure_ascii=False))
