#!/usr/bin/env python3
"""Ekstrak korpus dari JSON hasil Sphinx menjadi struktur bersih per section.

Sumber  : content/generated/chapters_backup_en/<slug>.json  (HTML Sphinx, teks Inggris)
Keluaran: content/corpus/_en/<slug>.json                    (blok bersih, teks Inggris)

Setiap section H2 menjadi satu node belajar. Heading H3 dan seterusnya tetap
disimpan sebagai blok "heading" di dalam section agar isi tetap utuh.
Semua HTML dekoratif (span, anchor, div) dibuang; inline code dipertahankan
sebagai `backtick`. Setiap blok punya id stabil yang dipakai sebagai kunci
terjemahan, mis. "numbers.4" atau "numbers.6.i0.1".
"""

from __future__ import annotations

import json
import re
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SOURCE_DIR = ROOT / "content" / "generated" / "chapters_backup_en"
CURRICULUM = ROOT / "content" / "curriculum.json"
OUT_DIR = ROOT / "content" / "corpus" / "_en"

CODE_TAGS = {"code", "samp", "kbd", "var", "tt"}


def _classes(attrs: list[tuple[str, str | None]]) -> str:
    for key, value in attrs:
        if key == "class" and value:
            return value
    return ""


class InlineMarkdown(HTMLParser):
    """Ubah fragmen HTML inline Sphinx menjadi Markdown ringan."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []
        self.in_code = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag in CODE_TAGS or (tag == "span" and "pre" in _classes(attrs).split()):
            self.in_code += 1
            self.parts.append("`")
        elif tag in {"em", "i"}:
            self.parts.append("*")
        elif tag in {"strong", "b"}:
            self.parts.append("**")
        elif tag == "br":
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        if tag in CODE_TAGS:
            if self.in_code:
                self.in_code -= 1
                self.parts.append("`")
        elif tag in {"em", "i"}:
            self.parts.append("*")
        elif tag in {"strong", "b"}:
            self.parts.append("**")

    def handle_data(self, data: str) -> None:
        self.parts.append(data)


def _normalize(parts: list[str]) -> str:
    """Rapikan spasi tanpa merusak isi inline code."""
    text = "".join(parts)
    protected: list[str] = []

    def stash(match: re.Match[str]) -> str:
        protected.append(match.group(1).strip())
        return f"\x00{len(protected) - 1}\x00"

    text = re.sub(r"`([^`]*)`", stash, text)
    text = re.sub(r"[ \t\r\f\v]+", " ", text)
    text = re.sub(r" *\n *", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    text = text.strip()

    def restore(match: re.Match[str]) -> str:
        inner = protected[int(match.group(1))]
        return f"`{inner}`" if inner else ""

    # Buang penanda catatan kaki seperti [3] yang tersisa di luar inline code.
    text = re.sub(r"\[\d+\]", "", text)
    return re.sub(r"\x00(\d+)\x00", restore, text)


def html_to_md(fragment: str | None) -> str:
    if not fragment:
        return ""
    parser = InlineMarkdown()
    parser.feed(fragment)
    parser.close()
    return _normalize(parser.parts)


class TableParser(HTMLParser):
    """Ambil isi tabel Sphinx sebagai baris dan sel HTML mentah."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.rows: list[list[tuple[str, str]]] = []
        self._row: list[tuple[str, str]] | None = None
        self._cell: list[str] | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "tr":
            self._row = []
        elif tag in {"td", "th"} and self._row is not None:
            self._cell = []
            self._cell_tag = tag

    def handle_endtag(self, tag: str) -> None:
        if tag in {"td", "th"} and self._cell is not None and self._row is not None:
            self._row.append((self._cell_tag, "".join(self._cell)))
            self._cell = None
        elif tag == "tr" and self._row is not None:
            if self._row:
                self.rows.append(self._row)
            self._row = None

    def handle_data(self, data: str) -> None:
        if self._cell is not None:
            self._cell.append(data)


def parse_table(html: str) -> dict:
    parser = TableParser()
    parser.feed(html or "")
    parser.close()

    head: list[str] = []
    rows: list[list[str]] = []
    for row in parser.rows:
        cells = [html_to_md(raw) for _, raw in row]
        if any(tag == "th" for tag, _ in row) and not head:
            head = cells
            continue
        rows.append(cells)

    if not head and rows:
        head = ["" for _ in rows[0]]

    return {"type": "table", "head": head, "rows": rows}


def slugify(value: str) -> str:
    value = value.lower().strip()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return value.strip("-")


def convert_block(block: dict) -> dict | None:
    kind = block.get("type")

    if kind == "heading":
        text = html_to_md(block.get("text") or block.get("html") or "")
        if not text:
            return None
        return {
            "type": "heading",
            "level": int(block.get("level") or 2),
            "id": block.get("id"),
            "text": text,
        }

    if kind == "paragraph":
        text = html_to_md(block.get("html"))
        return {"type": "paragraph", "md": text} if text else None

    if kind == "code":
        code = (block.get("text") or "").rstrip("\n")
        if not code.strip():
            return None
        return {
            "type": "code",
            "language": block.get("language") or "text",
            "code": code,
        }

    if kind == "list":
        items: list[list[dict]] = []
        for item in block.get("items") or []:
            converted = [convert_block(child) for child in item]
            items.append([child for child in converted if child])
        if not items:
            return None
        return {
            "type": "list",
            "ordered": bool(block.get("ordered")),
            "items": items,
        }

    if kind == "definition":
        items = []
        for item in block.get("items") or []:
            converted = [convert_block(child) for child in item.get("blocks") or []]
            items.append(
                {
                    "term": html_to_md(item.get("termHtml")),
                    "blocks": [child for child in converted if child],
                }
            )
        if not items:
            return None
        return {"type": "definition", "items": items}

    if kind == "table":
        table = parse_table(block.get("html") or "")
        return table if table["rows"] else None

    if kind == "admonition":
        converted = [convert_block(child) for child in block.get("blocks") or []]
        return {
            "type": "admonition",
            "kind": block.get("kind") or "note",
            "title": html_to_md(block.get("titleHtml")) or None,
            "blocks": [child for child in converted if child],
        }

    if kind == "note":
        text = html_to_md(block.get("html"))
        return {"type": "note", "kind": block.get("kind") or "note", "md": text}

    if kind == "quote":
        converted = [convert_block(child) for child in block.get("blocks") or []]
        return {"type": "quote", "blocks": [child for child in converted if child]}

    if kind == "separator":
        return {"type": "separator"}

    return None


def assign_ids(blocks: list[dict], prefix: str) -> None:
    """Beri id stabil pada setiap blok, termasuk blok bersarang."""
    for index, block in enumerate(blocks):
        block["id"] = f"{prefix}.{index}"
        if block["type"] == "list":
            for item_index, item in enumerate(block["items"]):
                assign_ids(item, f"{block['id']}.i{item_index}")
        elif block["type"] == "definition":
            for item_index, item in enumerate(block["items"]):
                assign_ids(item["blocks"], f"{block['id']}.d{item_index}")
        elif block["type"] in {"admonition", "quote"}:
            assign_ids(block["blocks"], block["id"])


def split_sections(groups: list[dict]) -> list[dict]:
    sections: list[dict] = []
    current: dict | None = None

    for group in groups:
        source = group.get("source") or {}
        doc = source.get("doc") or ""
        doc_title = source.get("title") or ""
        doc_url = source.get("url") or ""
        skip_rest = False

        for raw in group.get("blocks") or []:
            if skip_rest:
                break

            if raw.get("type") == "heading" and int(raw.get("level") or 2) == 2:
                section_id = raw.get("id") or slugify(html_to_md(raw.get("text") or ""))
                current = {
                    "id": section_id,
                    "title": html_to_md(raw.get("text") or ""),
                    "source": {
                        "doc": doc,
                        "docTitle": doc_title,
                        "url": f"{doc_url}#{section_id}" if doc_url else doc_url,
                    },
                    "blocks": [],
                }
                sections.append(current)
                continue

            block = convert_block(raw)
            if block is None:
                continue

            # Catatan kaki Sphinx terpisah dari isi pelajaran; potong di penanda
            # "Footnotes" agar artefak "[", "1", "]" tidak masuk korpus.
            if (
                block["type"] == "paragraph"
                and block["md"].strip().lower() == "footnotes"
            ):
                skip_rest = True
                continue

            if current is None:
                current = {
                    "id": f"{slugify(doc)}-intro",
                    "title": doc_title or "Pengantar",
                    "source": {
                        "doc": doc,
                        "docTitle": doc_title,
                        "url": doc_url,
                    },
                    "blocks": [],
                }
                sections.append(current)

            current["blocks"].append(block)

    for section in sections:
        assign_ids(section["blocks"], section["id"])

    return sections


def count_words(value) -> int:
    if isinstance(value, str):
        return len(re.findall(r"\w+", value))
    if isinstance(value, list):
        return sum(count_words(item) for item in value)
    if isinstance(value, dict):
        return sum(count_words(item) for key, item in value.items() if key != "type")
    return 0


def main() -> None:
    curriculum = json.loads(CURRICULUM.read_text(encoding="utf-8"))
    meta_by_slug = {chapter["slug"]: chapter for chapter in curriculum["chapters"]}
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    total_sections = 0
    total_blocks = 0

    for path in sorted(SOURCE_DIR.glob("*.json")):
        raw = json.loads(path.read_text(encoding="utf-8"))
        slug = raw["slug"]
        meta = meta_by_slug.get(slug, {})
        sections = split_sections(raw.get("groups") or [])

        payload = {
            "slug": slug,
            "order": meta.get("order"),
            "title": meta.get("title") or raw.get("title") or slug,
            "subtitle": meta.get("subtitle"),
            "phase": meta.get("phase"),
            "level": meta.get("level"),
            "minutes": meta.get("minutes"),
            "description": meta.get("description"),
            "objectives": meta.get("objectives") or [],
            "keyPoints": meta.get("keyPoints") or [],
            "docVersion": raw.get("docVersion") or curriculum.get("docVersion"),
            "sections": sections,
        }

        block_count = sum(len(section["blocks"]) for section in sections)
        payload["sectionCount"] = len(sections)
        payload["blockCount"] = block_count
        payload["wordCount"] = count_words(sections)

        out = OUT_DIR / f"{slug}.json"
        out.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )

        total_sections += len(sections)
        total_blocks += block_count
        print(
            f"{slug:26} sections={len(sections):2} blocks={block_count:3} "
            f"words={payload['wordCount']:5}"
        )
        for section in sections:
            print(f"    - {section['id']:38} {len(section['blocks']):3} blok  {section['title']}")

    print(f"\nTOTAL sections={total_sections} blocks={total_blocks}")
    print(f"Output: {OUT_DIR}")


if __name__ == "__main__":
    main()
