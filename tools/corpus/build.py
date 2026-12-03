#!/usr/bin/env python3
"""Bangun korpus final berbahasa Indonesia dari struktur EN + overlay terjemahan.

Alur:
  content/corpus/_en/<slug>.json      struktur bersih (Inggris, hasil extract.py)
  content/corpus/_id/<slug>.json      overlay terjemahan {kunci: teks Indonesia}
  content/corpus/_id/_code_comments.json  kamus komentar kode
        |
        v
  content/corpus/<slug>.json          korpus final (dipakai aplikasi)
  content/corpus/index.json           daftar bab + section untuk jalur belajar
  content/corpus/passages.jsonl       passage siap pakai untuk GPL / IR

Perintah:
  python3 tools/corpus/build.py            # build semua
  python3 tools/corpus/build.py --check    # build + validasi cakupan
  python3 tools/corpus/build.py --report   # tulis daftar kunci yang belum diterjemahkan
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CORPUS_DIR = ROOT / "content" / "corpus"
EN_DIR = CORPUS_DIR / "_en"
ID_DIR = CORPUS_DIR / "_id"
CURRICULUM = ROOT / "content" / "curriculum.json"

# Kata yang hampir pasti menandakan sisa teks Inggris pada prosa Indonesia.
# Kata kunci Python (for, while, and, not, is, ...) sering muncul sebagai
# istilah teknis yang memang tidak diterjemahkan, jadi dikecualikan.
ENGLISH_MARKERS = re.compile(
    r"(?<![\w`])("
    r"the|and|this|that|with|from|which|would|should|could|"
    r"is|are|was|were|has|have|does|do|not|you|your|we|they|"
    r"for|when|while|there|these|those|also|only|into|than|then"
    r")(?![\w`])",
    re.IGNORECASE,
)

PY_KEYWORDS = {
    "for", "while", "and", "or", "not", "is", "in", "if", "else", "elif",
    "def", "return", "class", "import", "from", "as", "with", "try",
    "except", "finally", "raise", "yield", "lambda", "pass", "break",
    "continue", "global", "nonlocal", "assert", "del", "none", "true",
    "false", "async", "await", "self",
}

TRANSLATABLE_FIELDS = {
    "heading": ["text"],
    "paragraph": ["md"],
    "note": ["md"],
    "definition": ["term"],
    "admonition": ["title"],
}


class Stats:
    def __init__(self) -> None:
        self.translated = 0
        self.missing: dict[str, str] = {}
        self.unknown: list[str] = []
        self.used: set[str] = set()


def split_comment(line: str) -> tuple[str, str | None]:
    """Pisahkan kode dan komentar `# ...` dengan menghormati string literal."""
    quote: str | None = None
    index = 0
    while index < len(line):
        char = line[index]
        if quote:
            if char == "\\":
                index += 2
                continue
            if char == quote:
                quote = None
        else:
            if char in {"'", '"'}:
                quote = char
            elif char == "#":
                return line[:index], line[index:]
        index += 1
    return line, None


def translate_code(code: str, comments: dict[str, str], stats: Stats) -> str:
    output: list[str] = []
    for line in code.split("\n"):
        body, comment = split_comment(line)
        if comment is None:
            output.append(line)
            continue
        key = comment.strip()
        translated = comments.get(key)
        if translated is None:
            stats.missing[f"code:{key}"] = key
            output.append(line)
            continue
        stats.used.add(key)
        output.append(f"{body}{translated}")
    return "\n".join(output)


def apply_translations(
    blocks: list[dict],
    translations: dict[str, str],
    comments: dict[str, str],
    stats: Stats,
) -> list[dict]:
    result: list[dict] = []

    for block in blocks:
        block = json.loads(json.dumps(block))
        kind = block["type"]
        block_id = block["id"]

        for field in TRANSLATABLE_FIELDS.get(kind, []):
            value = block.get(field)
            if not isinstance(value, str) or not value.strip():
                continue
            key = f"{block_id}#{field}"
            if key in translations:
                block[field] = translations[key]
                stats.translated += 1
                stats.used.add(key)
            else:
                stats.missing[key] = value

        if kind == "code":
            block["code"] = translate_code(block["code"], comments, stats)

        elif kind == "table":
            def cell_value(key: str, cell: str) -> str:
                if key in translations:
                    stats.translated += 1
                    stats.used.add(key)
                    return translations[key]
                if cell.strip():
                    stats.missing[key] = cell
                return cell

            block["head"] = [
                cell_value(f"{block_id}#head.{index}", cell)
                for index, cell in enumerate(block.get("head") or [])
            ]
            block["rows"] = [
                [
                    cell_value(
                        f"{block_id}#cell.{row_index}.{col_index}", cell
                    )
                    for col_index, cell in enumerate(row)
                ]
                for row_index, row in enumerate(block.get("rows") or [])
            ]

        elif kind == "list":
            block["items"] = [
                apply_translations(item, translations, comments, stats)
                for item in block["items"]
            ]

        elif kind == "definition":
            for item in block["items"]:
                item["blocks"] = apply_translations(
                    item["blocks"], translations, comments, stats
                )

        elif kind in {"admonition", "quote"}:
            block["blocks"] = apply_translations(
                block["blocks"], translations, comments, stats
            )

        result.append(block)

    return result


def strip_markdown(text: str) -> str:
    text = re.sub(r"`([^`]*)`", r"\1", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"\*([^*]+)\*", r"\1", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    return re.sub(r"\s+", " ", text).strip()


def blocks_to_text(blocks: list[dict], indent: str = "") -> list[str]:
    """Ubah blok menjadi daftar paragraf siap gabung dengan baris kosong."""
    chunks: list[str] = []
    for block in blocks:
        kind = block["type"]
        if kind == "heading":
            chunks.append(f"{indent}{block['text']}")
        elif kind in {"paragraph", "note"}:
            chunks.append(f"{indent}{strip_markdown(block['md'])}")
        elif kind == "code":
            fence = f"```{block.get('language') or ''}"
            code = "\n".join(f"{indent}{line}" for line in block["code"].split("\n"))
            chunks.append(f"{indent}{fence}\n{code}\n{indent}```")
        elif kind == "list":
            marker = "1." if block.get("ordered") else "-"
            for item in block["items"]:
                item_chunks = blocks_to_text(item, indent + "  ")
                if not item_chunks:
                    continue
                first = item_chunks[0].lstrip()
                rest = item_chunks[1:]
                chunks.append(f"{indent}{marker} {first}")
                chunks.extend(rest)
        elif kind == "definition":
            for item in block["items"]:
                term = strip_markdown(item["term"])
                body = " ".join(
                    chunk.strip() for chunk in blocks_to_text(item["blocks"])
                )
                chunks.append(f"{indent}{term}: {body}".strip())
        elif kind == "table":
            rows = []
            if block.get("head"):
                rows.append(" | ".join(strip_markdown(c) for c in block["head"]))
            for row in block.get("rows") or []:
                rows.append(" | ".join(strip_markdown(c) for c in row))
            chunks.append("\n".join(f"{indent}{row}" for row in rows))
        elif kind in {"admonition", "quote"}:
            if block.get("title"):
                chunks.append(f"{indent}{strip_markdown(block['title'])}")
            chunks.extend(blocks_to_text(block["blocks"], indent))
        elif kind == "separator":
            continue
    return [chunk for chunk in chunks if chunk.strip()]


def iter_prose(blocks: list[dict]):
    """Hasilkan teks prosa saja (tanpa blok kode) untuk deteksi sisa Inggris."""
    for block in blocks:
        kind = block["type"]
        if kind == "heading":
            yield block["text"]
        elif kind in {"paragraph", "note"}:
            yield block["md"]
        elif kind == "definition":
            for item in block["items"]:
                yield item["term"]
                yield from iter_prose(item["blocks"])
        elif kind == "admonition":
            if block.get("title"):
                yield block["title"]
            yield from iter_prose(block["blocks"])
        elif kind == "list":
            for item in block["items"]:
                yield from iter_prose(item)
        elif kind == "quote":
            yield from iter_prose(block["blocks"])
        elif kind == "table":
            yield from block.get("head") or []
            for row in block.get("rows") or []:
                yield from row


def english_leftovers(text: str) -> list[str]:
    if not text:
        return []
    # Abaikan blok kode dan inline code: isinya memang bahasa pemrograman.
    text = re.sub(r"```.*?```", " ", text, flags=re.S)
    text = re.sub(r"`[^`]*`", " ", text)
    return [
        match.group(1)
        for match in ENGLISH_MARKERS.finditer(text)
        if match.group(1).lower() not in PY_KEYWORDS
    ]


def load_json(path: Path, default):
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="validasi cakupan terjemahan")
    parser.add_argument("--report", action="store_true", help="tulis daftar kunci yang belum diterjemahkan")
    args = parser.parse_args()

    ID_DIR.mkdir(parents=True, exist_ok=True)
    curriculum = json.loads(CURRICULUM.read_text(encoding="utf-8"))
    comments = load_json(ID_DIR / "_code_comments.json", {})
    report: dict[str, dict[str, str]] = {}
    leftovers_report: dict[str, list[dict]] = {}

    index_chapters = []
    passages: list[dict] = []
    total_missing = 0
    total_unknown = 0
    total_leftovers = 0

    for path in sorted(EN_DIR.glob("*.json")):
        chapter = json.loads(path.read_text(encoding="utf-8"))
        slug = chapter["slug"]
        translations = load_json(ID_DIR / f"{slug}.json", {})
        stats = Stats()

        sections = []
        for section in chapter["sections"]:
            section_id = section["id"]
            title_key = f"{section_id}#title"
            title = translations.get(title_key, section["title"])
            if title_key in translations:
                stats.translated += 1
                stats.used.add(title_key)
            else:
                stats.missing[title_key] = section["title"]

            blocks = apply_translations(
                section["blocks"], translations, comments, stats
            )
            sections.append(
                {
                    "id": section_id,
                    "title": title,
                    "source": section["source"],
                    "blocks": blocks,
                    "blockCount": len(blocks),
                    "wordCount": sum(
                        len(re.findall(r"\w+", line))
                        for line in blocks_to_text(blocks)
                    ),
                }
            )

        unknown = sorted(set(translations) - stats.used)
        total_unknown += len(unknown)
        total_missing += len(stats.missing)

        payload = {
            "slug": slug,
            "order": chapter.get("order"),
            "title": chapter.get("title"),
            "subtitle": chapter.get("subtitle"),
            "phase": chapter.get("phase"),
            "level": chapter.get("level"),
            "minutes": chapter.get("minutes"),
            "description": chapter.get("description"),
            "objectives": chapter.get("objectives") or [],
            "keyPoints": chapter.get("keyPoints") or [],
            "docVersion": chapter.get("docVersion"),
            "pipeline": "sphinx-json -> corpus-v1",
            "sectionCount": len(sections),
            "blockCount": sum(s["blockCount"] for s in sections),
            "wordCount": sum(s["wordCount"] for s in sections),
            "sections": sections,
        }

        (CORPUS_DIR / f"{slug}.json").write_text(
            json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )

        index_chapters.append(
            {
                "slug": slug,
                "order": chapter.get("order"),
                "title": chapter.get("title"),
                "subtitle": chapter.get("subtitle"),
                "phase": chapter.get("phase"),
                "level": chapter.get("level"),
                "minutes": chapter.get("minutes"),
                "sectionCount": len(sections),
                "blockCount": payload["blockCount"],
                "wordCount": payload["wordCount"],
                "sections": [
                    {
                        "id": section["id"],
                        "title": section["title"],
                        "blockCount": section["blockCount"],
                        "wordCount": section["wordCount"],
                        "source": section["source"],
                    }
                    for section in sections
                ],
            }
        )

        for section in sections:
            text = "\n\n".join(blocks_to_text(section["blocks"]))
            passages.append(
                {
                    "id": f"{slug}/{section['id']}",
                    "chapter": slug,
                    "chapterTitle": payload["title"],
                    "section": section["id"],
                    "sectionTitle": section["title"],
                    "source": section["source"]["url"],
                    "sourceDoc": section["source"]["doc"],
                    "text": text,
                }
            )
            found = english_leftovers("\n".join(iter_prose(section["blocks"])))
            if found:
                total_leftovers += len(found)
                leftovers_report.setdefault(slug, []).append(
                    {
                        "section": section["id"],
                        "count": len(found),
                        "markers": sorted(set(m.lower() for m in found))[:12],
                    }
                )

        if stats.missing:
            report[slug] = stats.missing
        if unknown:
            print(f"  ! {slug}: {len(unknown)} kunci tidak dikenal, mis. {unknown[:3]}")

        status = "OK " if not stats.missing else "TODO"
        print(
            f"[{status}] {slug:26} sections={len(sections):2} "
            f"translated={stats.translated:3} missing={len(stats.missing):3}"
        )

    index = {
        "version": 1,
        "docVersion": curriculum.get("docVersion"),
        "pythonVersion": curriculum.get("pythonVersion"),
        "docUrl": curriculum.get("docUrl"),
        "chapters": index_chapters,
    }
    (CORPUS_DIR / "index.json").write_text(
        json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    with (CORPUS_DIR / "passages.jsonl").open("w", encoding="utf-8") as handle:
        for passage in passages:
            handle.write(json.dumps(passage, ensure_ascii=False) + "\n")

    if args.report:
        (ID_DIR / "_missing.json").write_text(
            json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        print(f"\nDaftar kunci belum diterjemahkan: {ID_DIR / '_missing.json'}")

    print(
        f"\nmissing={total_missing} unknown_keys={total_unknown} "
        f"passages={len(passages)} english_markers={total_leftovers}"
    )

    if args.check:
        ok = True
        if total_missing:
            print("GAGAL: masih ada kunci tanpa terjemahan.", file=sys.stderr)
            ok = False
        if total_unknown:
            print("GAGAL: ada kunci terjemahan yang tidak dipakai.", file=sys.stderr)
            ok = False
        if total_leftovers:
            print(
                "PERINGATAN: masih terdeteksi kata Inggris pada teks Indonesia.",
                file=sys.stderr,
            )
            for slug, items in leftovers_report.items():
                print(f"  {slug}: {items}", file=sys.stderr)
        return 0 if ok else 1

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
