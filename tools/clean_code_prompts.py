#!/usr/bin/env python3
"""Ubah blok kode bergaya REPL (``>>>`` / ``...``) menjadi kode biasa.

Sphinx merender contoh doctest sebagai transkrip konsol interaktif:

    >>> 2 + 2
    4

Agar materi terbaca sebagai kode yang bisa diketik di editor, skrip ini:

* menghapus prompt ``>>>`` dan ``...`` di awal baris;
* mengubah baris keluaran (output) menjadi komentar ``# ...`` supaya tidak
  tertukar dengan kode;
* memperlakukan HTML Pygments dengan aturan yang sama agar warna sintaks tetap.

Jalankan dari root proyek:

    python3 tools/clean_code_prompts.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CHAPTERS_DIR = ROOT / "content" / "generated" / "chapters"

PROMPT_HTML = re.compile(
    r'^(?:<span></span>)?<span class="gp">(?:&gt;&gt;&gt;|\.\.\.)(?: )?</span>'
)


def classify(line: str) -> str:
    """Kembalikan 'prompt', 'blank', atau 'output' untuk satu baris teks."""
    if line.startswith(">>> ") or line.startswith("... "):
        return "prompt"
    if line in {">>>", "..."}:
        return "blank"
    if line.startswith(">>>") or line.startswith("..."):
        # Prompt tanpa spasi tetapi langsung diikuti kode, mis. ">>>x".
        return "prompt"
    if not line.strip():
        return "blank"
    return "output"


def strip_prompt(line: str) -> str:
    for prefix in (">>> ", "... ", ">>>", "..."):
        if line.startswith(prefix):
            return line[len(prefix):]
    return line


def clean_text(text: str) -> str:
    lines = text.split("\n")
    result: list[str] = []
    for line in lines:
        kind = classify(line)
        if kind == "prompt":
            result.append(strip_prompt(line))
        elif kind == "blank":
            result.append("")
        else:
            result.append(f"# {line}")
    return "\n".join(result)


def clean_html(html: str, text: str) -> str:
    html_lines = html.split("\n")
    text_lines = text.split("\n")
    if len(html_lines) != len(text_lines):
        return html

    result: list[str] = []
    for html_line, text_line in zip(html_lines, text_lines):
        kind = classify(text_line)
        if kind == "prompt":
            result.append(PROMPT_HTML.sub("", html_line))
        elif kind == "output":
            result.append(f'<span class="c1"># </span>{html_line}')
        else:
            # Baris kosong bisa berasal dari prompt ">>>" / "..." tanpa kode.
            result.append(PROMPT_HTML.sub("", html_line))
    return "\n".join(result)


def has_prompt(text: str) -> bool:
    return any(line.startswith(">>>") for line in text.split("\n"))


def clean_block(block: dict) -> bool:
    if block.get("type") != "code":
        return False
    text = block.get("text") or ""
    if not has_prompt(text):
        return False

    block["html"] = clean_html(block.get("html") or "", text)
    block["text"] = clean_text(text)
    return True


def clean_chapter(path: Path) -> int:
    with path.open(encoding="utf-8") as handle:
        data = json.load(handle)

    changed = 0
    for group in data.get("groups", []):
        for block in group.get("blocks", []):
            if clean_block(block):
                changed += 1

    if changed:
        with path.open("w", encoding="utf-8") as handle:
            json.dump(data, handle, indent=2, ensure_ascii=False)
            handle.write("\n")
    return changed


def main() -> int:
    files = sorted(CHAPTERS_DIR.glob("*.json"))
    if not files:
        print(f"Tidak ada bab di {CHAPTERS_DIR}", file=sys.stderr)
        return 1

    total = 0
    for path in files:
        changed = clean_chapter(path)
        if changed:
            print(f"✅ {path.name}: {changed} blok kode dibersihkan")
        total += changed

    print(f"Selesai. {total} blok kode diubah dari gaya REPL ke kode biasa.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
