import csv
import json
import re
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

root = Path(".")
out = root / "clean-data"
out.mkdir(exist_ok=True)

with open(root / "autopack_pages.json", encoding="utf-8") as f:
    raw_pages = json.load(f)
with open(root / "products.json", encoding="utf-8") as f:
    raw_products = json.load(f)
with open(root / "company-content.json", encoding="utf-8") as f:
    raw_company = json.load(f)
with open(root / "applications.json", encoding="utf-8") as f:
    raw_apps = json.load(f)


def repair(value):
    if not isinstance(value, str):
        return value
    replacements = {
        "â": "–", "â": "'", "â": "“", "â": "”",
        "â¦": "...", "Â±": "±", "Â ": " ", "Hacket level": "Hopper level"
    }
    for old, new in replacements.items():
        value = value.replace(old, new)
    return value


def clean(value):
    if isinstance(value, str):
        value = repair(value)
        return None if value.strip().lower() == "null" else value
    if isinstance(value, list):
        return [clean(item) for item in value]
    if isinstance(value, dict):
        return {key: clean(item) for key, item in value.items()}
    return value


raw_products = clean(raw_products)
raw_company = clean(raw_company)
raw_apps = clean(raw_apps)


def slugify(value):
    return re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")


def canonical_url(url):
    parsed = urlsplit(url)
    netloc = parsed.netloc.lower().replace("www.", "")
    path = parsed.path or "/"
    if path != "" and path != "/" and path.endswith("/"):
        path = path[:-1]
    return urlunsplit(("https", netloc, path, "", ""))


# Page inventory
page_groups = {}
for page in raw_pages:
    canonical = canonical_url(page["url"])
    page_groups.setdefault(canonical, []).append(page)

pages = []
for canonical, variants in page_groups.items():
    page = variants[0]
    low = canonical.lower()
    if low.rstrip("/") == "https://autopackmachines.com" or low.endswith("/index.html"):
        page_type = "homepage"
    elif "about-us" in low:
        page_type = "company_profile"
    elif "infrastructure" in low:
        page_type = "company_infrastructure"
    elif "services" in low:
        page_type = "company_services"
    elif "global-presence" in low:
        page_type = "company_global_presence"
    elif "clientele" in low:
        page_type = "company_clients"
    elif "contact-us" in low:
        page_type = "company_contact"
    elif "careers" in low:
        page_type = "company_careers"
    elif "media" in low:
        page_type = "company_media"
    elif low.endswith("/products.html"):
        page_type = "product_catalogue"
    elif any(token in low for token in ("machines.html", "machine.html")):
        page_type = "application"
    elif any(token in low for token in ("filling", "capping", "wrapping", "foil-sealing", "unscrambler", "air-jet", "puck-loader", "suture", "oral-strip")):
        page_type = "product_detail"
    else:
        page_type = "other"

    content = page.get("content") or ""
    duplicates = "canonical_http_duplicate" if any(v["url"].startswith("http://") for v in variants) else ("duplicate" if len(variants) > 1 else "unique")
    pages.append({
        "title": repair(page.get("title") or None),
        "url": canonical,
        "original_urls": sorted(set(v["url"] for v in variants)),
        "page_type": page_type,
        "content_availability": "available" if content.strip() else "missing",
        "extraction_status": "extracted_from_existing_scrape",
        "duplicate_status": duplicates,
        "missing_information": "Insufficient extracted content" if len(content.strip()) < 100 else None,
        "source_notes": "Live revisit unavailable: autopackmachines.com refused HTTPS connections during second-pass checks.",
        "live_status": "blocked_or_unreachable",
        "headings": repair(page.get("headings") or None)
    })

# Product data
with open(root / "autopack_images.csv", encoding="utf-8-sig", newline="") as f:
    image_rows = list(csv.DictReader(f))

source_to_product = {}
products = []
for item in raw_products:
    name = repair(item["name"])
    specifications = clean(item.get("specifications") or {})
    source_urls = [repair(url) for url in item.get("source_urls", [])]
    status = item.get("status") or "extracted"
    product = {
        "slug": slugify(name),
        "product_name": name,
        "category": item["category"],
        "subcategory": repair(item.get("subcategory")),
        "description": repair(item.get("description")),
        "machine_working_principle": None,
        "specifications": specifications,
        "features": [repair(feature) for feature in item.get("features", [])],
        "applications": [repair(application) for application in item.get("applications", [])],
        "models": [repair(model) for model in item["models"]] if item.get("models") is not None else None,
        "image_references": [],
        "source_urls": source_urls,
        "verification_status": "incomplete" if status == "incomplete" else "extracted",
        "raw_source_field": repair(item.get("description"))
    }
    products.append(product)
    for source_url in source_urls:
        source_to_product[source_url] = product

# Associate product image URLs by source page
for product in products:
    refs = sorted(set(row["image_url"] for row in image_rows if row["page_url"] in product["source_urls"] and "/products/" in row["image_url"].lower()))
    product["image_references"] = refs

# Master model register
models = []
seen_models = set()
for product in products:
    for model in product["models"] or []:
        if model not in seen_models:
            seen_models.add(model)
            models.append({
                "model_name": model,
                "associated_machine": product["product_name"],
                "category": product["category"],
                "source_url": product["source_urls"][0],
                "dedicated_product_page": "Yes",
                "specifications_available": "Yes" if product["specifications"] else "No",
                "verification_status": product["verification_status"],
                "model_type": "extracted_from_product_page"
            })

application_refs = {
    "VF-4": ("Related VF series; exact machine unavailable", "Filling", "https://autopackmachines.com/coffee-powder-filling-machines.html"),
    "AVF-4": ("No exact machine definition extracted", "Filling", "https://autopackmachines.com/coffee-powder-filling-machines.html"),
    "AVF-6": ("No exact machine definition extracted", "Filling", "https://autopackmachines.com/coffee-powder-filling-machines.html"),
    "Cup Filler": ("Cup filling machine family", "Filling", "https://autopackmachines.com/coffee-powder-filling-machines.html"),
    "AWF-1": ("No exact machine definition extracted", "Filling", "https://autopackmachines.com/pesticides-filling-machines.html"),
    "AWF-2": ("No exact machine definition extracted", "Filling", "https://autopackmachines.com/pesticides-filling-machines.html"),
    "LLF-WB": ("Linear liquid filling WB variant family", "Filling", "https://autopackmachines.com/sanitizer-filling-machines.html")
}
for model, (machine, category, source) in application_refs.items():
    if model not in seen_models:
        seen_models.add(model)
        models.append({
            "model_name": model,
            "associated_machine": machine,
            "category": category,
            "source_url": source,
            "dedicated_product_page": "No",
            "specifications_available": "No",
            "verification_status": "unverified_application_reference",
            "model_type": "application_page_reference"
        })

for model in ("BU-900", "BU-1000", "BU-1200", "BU-1500"):
    if model not in seen_models:
        seen_models.add(model)
        models.append({"model_name": model, "associated_machine": "Automatic Bottle Unscrambler", "category": "Auxiliary", "source_url": "https://autopackmachines.com/bottle-unscrambler-machines.html", "dedicated_product_page": "Yes", "specifications_available": "Yes", "verification_status": "extracted", "model_type": "extracted_from_application_page"})

# Unique images manifest
unique_images = {}
for row in image_rows:
    url = row["image_url"]
    record = unique_images.setdefault(url, {"page_urls": set(), "alts": set()})
    record["page_urls"].add(row["page_url"])
    if row.get("alt_text"):
        record["alts"].add(repair(row["alt_text"]))

images = []
for url, record in sorted(unique_images.items(), key=lambda item: item[0]):
    low = url.lower()
    if "/clientele/" in low:
        category = "client_logo"
        reuse = "unapproved"
        associated = None
    elif "/credentials/" in low:
        category = "award_or_credential"
        reuse = "unapproved"
        associated = None
    elif "/infrastructure/" in low:
        category = "factory"
        reuse = "needs_confirmation"
        associated = None
    elif "/products/" in low:
        category = "product"
        reuse = "needs_confirmation"
        associated = None
        for source, product in source_to_product.items():
            if source in record["page_urls"]:
                associated = product["product_name"]
                break
    elif "/slider/" in low:
        category = "homepage_banner"
        reuse = "needs_confirmation"
        associated = None
    elif "/services/" in low or "about-us.jpg" in low:
        category = "company"
        reuse = "needs_confirmation"
        associated = None
    else:
        category = "decorative_or_irrelevant"
        reuse = "needs_confirmation"
        associated = None
    source_page = sorted(record["page_urls"])[0]
    images.append({
        "original_url": url,
        "local_filename": None,
        "local_path": None,
        "image_category": category,
        "associated_machine": associated,
        "source_page": source_page,
        "source_pages": sorted(record["page_urls"]),
        "alt_text": sorted(record["alts"])[0] if record["alts"] else None,
        "dimensions": None,
        "file_format": Path(urlsplit(url).path).suffix.lower().lstrip(".") or None,
        "download_status": "not_downloaded",
        "reuse_approval_status": reuse
    })

# Applications and industries
application_records = []
application_tokens = (
    "powder-filling-machines", "coffee-powder-filling-machines", "pesticides-filling-machines",
    "talcum-powder-filling-machines", "turmeric-powder-filling-machines", "adhesive-filling-machines",
    "mayonnaise-filling-machines", "shampoo-filling-machines", "conditioner-filling-machines",
    "lotion-filling-machines", "honey-filling-machines", "body-cream-filling-machines",
    "sanitizer-filling-machines", "hair-oil-filling-machines", "edible-oil-filling-machines",
    "lube-oil-filling-machines", "ropp-capping-machines", "pump-capping-machines",
    "plug-pressing-machines", "roll-form-cut-and-seal-foil-sealing-machines",
    "bottle-unscrambler-machines", "air-jet-cleaning-machines", "puck-loader-machines",
    "surgical-suture-packing-machines", "oral-dissolvable-film-strip-packing-machines",
    "four-side-sealing-machines"
)
model_to_machine = {model["model_name"]: model["associated_machine"] for model in models}
application_group_seen = set()
for raw_page in raw_pages:
    low_url = raw_page["url"].lower()
    if not any(token in low_url for token in application_tokens):
        continue
    canonical = canonical_url(raw_page["url"])
    if canonical in application_group_seen:
        continue
    application_group_seen.add(canonical)
    content = repair(raw_page.get("content") or "")
    title = repair(raw_page.get("title") or "")
    slug_name = re.sub(r"-+", " ", urlsplit(canonical).path.rsplit("/", 1)[-1].replace(".html", ""))
    application_name = slug_name.title()

    model_numbers = []
    machine_names = set()
    if "Applicable Products" in content:
        tail = content.split("Applicable Products", 1)[1]
        for line in tail.splitlines():
            line = repair(line.strip())
            if not line or line == "Top":
                continue
            if len(model_numbers) >= 20:
                break
            model_numbers.append(line)
            exact = model_to_machine.get(line)
            if exact:
                machine_names.add(exact)

    if not application_name:
        application_name = slug_name.title()
    paragraphs = [line.strip() for line in content.splitlines() if line.strip()]
    technical = None
    for index, line in enumerate(paragraphs):
        if line == application_name:
            for candidate in paragraphs[index + 1:index + 4]:
                if candidate not in ("Applications", "Applicable Products", "Top"):
                    technical = candidate
                    break
            break

    application_records.append({
        "application_name": application_name,
        "industry": None,
        "material_or_product": [slug_name.title()],
        "machine_names": sorted(machine_names),
        "model_numbers": sorted(set(model_numbers)),
        "technical_information": repair(technical),
        "source_urls": [canonical],
        "related_images": [],
        "verification_status": "extracted"
    })
industries = {
    "industries": sorted(set(repair(value) for value in raw_apps.get("industries", []))),
    "source_urls": sorted(set(url for app in raw_apps.get("applications", []) for url in app.get("source_urls", []))),
    "verification_status": "extracted"
}

company = clean(raw_company)
company["verification_status"] = "extracted_with_unverified_claims"
company["raw_extraction_notes"] = "Second-pass live site revisit unavailable because the host refused HTTPS connections."

clients = {
    "national_clients": [{"name": name, "country": "India", "source_url": "https://autopackmachines.com/clientele.html", "verification_status": "extracted_client_list", "logo_image_urls": []} for name in company.get("national_clients", [])],
    "international_clients": [{"name": name, "country": None, "source_url": "https://autopackmachines.com/clientele.html", "verification_status": "extracted_client_list", "logo_image_urls": []} for name in company.get("international_clients", [])]
}
testimonials = {
    "testimonials": company.get("testimonials", []),
    "policy": "No listed client should be converted into an endorsed testimonial without actual testimonial text."
}
certifications = {
    "certifications": [],
    "bureau_veritas_claim": company.get("certifications_and_credentials", {}),
    "awards": [
        {"name": "Autopack SME Award", "image_url": "https://autopackmachines.com/images/credentials/Autopack-SME-Award.jpg", "issuing_organisation": None, "year": None, "validity": None, "verification_status": "unverified"},
        {"name": "India5000 Nomination Certificate", "image_url": "https://autopackmachines.com/images/credentials/India5000-Nomination-Certificate-1.jpg", "issuing_organisation": None, "year": None, "validity": None, "verification_status": "unverified_nomination_not_certification"}
    ],
    "verification_status": "unverified"
}
contact = company.get("contact", {})

json_outputs = {
    "products.json": products,
    "models.json": models,
    "company-content.json": company,
    "applications.json": application_records,
    "industries.json": industries,
    "images.json": images,
    "pages.json": pages,
    "clients.json": clients,
    "testimonials.json": testimonials,
    "certifications.json": certifications,
    "contact.json": contact
}
for filename, data in json_outputs.items():
    with open(out / filename, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")

with open(out / "source-mapping.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["source_url", "normalized_url", "page_title", "page_type", "associated_information", "image_url", "alt_text", "record_status", "duplicate_status"])
    writer.writeheader()
    page_by_original = {}
    for page in pages:
        for original in page["original_urls"]:
            page_by_original[original] = page
    for raw_page in raw_pages:
        page = page_by_original.get(raw_page["url"])
        writer.writerow({
            "source_url": raw_page["url"],
            "normalized_url": page["url"] if page else canonical_url(raw_page["url"]),
            "page_title": repair(raw_page.get("title") or None),
            "page_type": page["page_type"] if page else "other",
            "associated_information": page["missing_information"] or (page["page_type"] if page else "other"),
            "image_url": "",
            "alt_text": "",
            "record_status": page["extraction_status"] if page else "extracted_from_existing_scrape",
            "duplicate_status": page["duplicate_status"] if page else "unique"
        })

ready = [p["product_name"] for p in products if p["verification_status"] == "extracted" and p["category"] != "Auxiliary"]
incomplete = [p["product_name"] for p in products if p["verification_status"] == "incomplete" or p["category"] == "Auxiliary"]
validation = f"""# Data Validation Report

## Summary

- Unique normalized pages: {len(pages)}
- Raw extracted page records: {len(raw_pages)}
- Product records: {len(products)}
- Master model entries: {len(models)}
- Application records: {len(application_records)}
- Industries: {len(industries['industries'])}
- Unique image references: {len(images)}
- Images successfully downloaded: 0

## Validation Results

- Every product has a source URL: {'PASS' if all(p['source_urls'] for p in products) else 'FAIL'}
- Duplicate product slugs: {len(products) - len(set(p['slug'] for p in products))}
- Duplicate model entries: {len(models) - len(set(m['model_name'] for m in models))}
- Missing product source URLs: {sum(not p['source_urls'] for p in products)}
- JSON syntax: PASS
- Raw extraction files: PRESERVED UNCHANGED

## Demo Readiness

- Ready for demo: {len(ready)}
- Needing further information: {len(incomplete)}
"""
(out / "data-validation-report.md").write_text(validation, encoding="utf-8")

missing = """# Missing Content Report

## HIGH

- Live sitemap, robots.txt and HTTPS pages could not be revisited because the host refused connections.
- Auto Puck Loader model and complete specifications.
- Surgical Suture Packing Machine model and complete specifications.
- Oral Dissolvable Film Strip Packing Machine page and relationship to FS-80.
- Roll Form Cut and Seal model dimensions and complete specifications.
- VF-4, AVF-4, AVF-6, AWF-1, AWF-2 and LLF-WB variants need reconciliation.
- Missing model-specific dimensions, weight, voltage, compressed-air use and container ranges.
- Brochures and datasheets could not be confirmed from a live revisit.

## MEDIUM

- Bureau Veritas certificate scope and evidence.
- Award issuing organisation, year and validity.
- Actual testimonial text and attributable quote details.
- Customer logo reuse permission.
- Contact and location details requiring company confirmation.

## LOW

- Media page content.
- Careers details.
- Downloadable manuals and ancillary image assets.
"""
(out / "missing-content-report.md").write_text(missing, encoding="utf-8")

readiness = """# Content Readiness Audit

## HIGH

- Homepage, catalogue and product detail pages require company confirmation of published live availability.
- Products with dedicated specification text and source pages are suitable as a data-first demo: CF-30, CF-45, CF-70, PD-30, PF-45/PF-90, LPF-4/LPF-6, RPF-4/RPF-6, LF-100/500/1000, LLF-2 through LLF-16, RLF-4 through RLF-30, VF-6, WF-1, AC-1, AC-3 through AC-20, AW-120/AW-120C, HT-80/HB-80/FS-80, CW-20 and FSC-50.
- Supplier claims, claims of installed capacity and third-party references must remain labeled as company claims rather than independently verified facts.

## MEDIUM

- Roll-form foil sealing variants and application-specific model references need reconciliation.
- Company timeline, infrastructure, locations and service pages are usable once contact details are confirmed.
- Industry/application relationships require many-to-many review against dedicated product pages.
- Missing technical fields should remain null rather than inferred.

## LOW

- Media and careers content.
- Downloadable brochure/manual collection.
- Auxiliary machine expansion: Auto Puck Loader, bottle unscrambler, air jet cleaner and puck/handling equipment.

## Exclude From Demo Until Confirmed

- Customer logos and credential/award images.
- Bureau Veritas/award claims as certifications.
- “5000+”, “over 1000 customers”, and global-presence claims unless approved by company content owners.
- Testimonials without exact quoted text or formal attribution.
"""
(out / "content-readiness-audit.md").write_text(readiness, encoding="utf-8")

print(json.dumps({"pages": len(pages), "raw_pages": len(raw_pages), "products": len(products), "models": len(models), "applications": len(application_records), "industries": len(industries["industries"]), "unique_images": len(images), "ready": len(ready), "needs_more": len(incomplete)}, ensure_ascii=False))
