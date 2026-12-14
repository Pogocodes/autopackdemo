
import requests
import pandas as pd
import json
import time
import re
import xml.etree.ElementTree as ET

from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
from collections import deque

BASE_URL = "https://autopackmachines.com/"
DOMAIN = urlparse(BASE_URL).netloc

HEADERS = {
    "User-Agent": "Mozilla/5.0 (compatible; AutopackResearchBot/1.0)"
}

MAX_PAGES = 150
visited = set()
queue = deque([BASE_URL])

pages = []
images = []


def get_sitemap_urls():
    urls = []

    for sitemap in [
        urljoin(BASE_URL, "sitemap.xml"),
        urljoin(BASE_URL, "sitemap_index.xml")
    ]:
        try:
            response = requests.get(
                sitemap, headers=HEADERS, timeout=15
            )
            if response.status_code != 200:
                continue

            root = ET.fromstring(response.content)

            for element in root.iter():
                if element.tag.endswith("loc") and element.text:
                    urls.append(element.text.strip())

            if urls:
                return urls

        except Exception:
            pass

    return urls


def clean_text(soup):
    for tag in soup([
        "script", "style", "noscript",
        "header", "footer", "nav"
    ]):
        tag.decompose()

    main = soup.find("main") or soup.find("body")

    if not main:
        return ""

    return re.sub(
        r"\n{3,}", "\n\n",
        main.get_text(separator="\n", strip=True)
    )


# Start with sitemap URLs if available
sitemap_urls = get_sitemap_urls()

if sitemap_urls:
    queue = deque(sitemap_urls)

while queue and len(visited) < MAX_PAGES:
    url = queue.popleft()

    if url in visited:
        continue

    parsed = urlparse(url)

    if parsed.netloc != DOMAIN:
        continue

    if parsed.path.lower().endswith(
        (".pdf", ".jpg", ".png", ".jpeg", ".zip")
    ):
        continue

    visited.add(url)

    try:
        response = requests.get(
            url, headers=HEADERS, timeout=20
        )

        if response.status_code != 200:
            continue

        content_type = response.headers.get(
            "Content-Type", ""
        )

        if "text/html" not in content_type:
            continue

        soup = BeautifulSoup(response.text, "html.parser")

        title = (
            soup.title.get_text(strip=True)
            if soup.title else ""
        )

        headings = [
            h.get_text(" ", strip=True)
            for h in soup.find_all(["h1", "h2", "h3"])
        ]

        text = clean_text(soup)

        pages.append({
            "url": url,
            "title": title,
            "headings": " | ".join(headings),
            "content": text
        })

        for img in soup.find_all("img"):
            src = (
                img.get("src")
                or img.get("data-src")
                or img.get("data-lazy-src")
            )

            if src:
                images.append({
                    "page_url": url,
                    "image_url": urljoin(url, src),
                    "alt_text": img.get("alt", "")
                })

        for link in soup.find_all("a", href=True):
            next_url = urljoin(url, link["href"]).split("#")[0]
            next_parsed = urlparse(next_url)

            if (
                next_parsed.netloc == DOMAIN
                and next_url not in visited
                and next_parsed.scheme in ("http", "https")
            ):
                queue.append(next_url)

        print(f"Extracted: {url}")

        time.sleep(0.5)

    except Exception as error:
        print(f"Skipped {url}: {error}")


# Save extracted information
pd.DataFrame(pages).to_csv(
    "autopack_pages.csv", index=False
)

pd.DataFrame(images).drop_duplicates().to_csv(
    "autopack_images.csv", index=False
)

with open("autopack_pages.json", "w", encoding="utf-8") as f:
    json.dump(pages, f, indent=2, ensure_ascii=False)

with open("autopack_content.md", "w", encoding="utf-8") as f:
    for page in pages:
        f.write(f"\n# {page['title']}\n")
        f.write(f"Source: {page['url']}\n\n")
        f.write(page["content"])
        f.write("\n\n---\n")

print(f"\nFinished. Extracted {len(pages)} pages.")
print("Files: autopack_pages.csv, autopack_images.csv,")
print("autopack_pages.json, autopack_content.md")
