import type { CorpusBlock } from "./types";

/** Jenis blok yang bisa dibuat langsung dari halaman admin. */
export type JenisBlokBaru =
  | "paragraph"
  | "code"
  | "heading"
  | "list"
  | "table"
  | "note"
  | "quote"
  | "admonition"
  | "separator";

let urutan = 0;

/**
 * ID unik untuk blok baru. Dipakai juga sebagai anchor judul di halaman materi,
 * jadi cukup huruf/angka/tanda hubung agar aman untuk atribut `id`.
 */
function idBaru(jenis: string): string {
  urutan += 1;
  return `custom-${jenis}-${Date.now().toString(36)}-${urutan}`;
}

function paragrafKosong(): CorpusBlock {
  return { type: "paragraph", id: idBaru("paragraf"), md: "" };
}

/**
 * Membuat blok korpus baru yang masih kosong dan siap diisi lewat editor.
 * Semua tipe mengikuti bentuk `CorpusBlock` supaya langsung tersimpan ke JSON
 * dan dirender tanpa konversi tambahan.
 */
export function buatBlokKorpus(jenis: JenisBlokBaru): CorpusBlock {
  switch (jenis) {
    case "paragraph":
      return paragrafKosong();
    case "code":
      return {
        type: "code",
        id: idBaru("kode"),
        language: "python",
        code: "",
      };
    case "heading":
      return { type: "heading", id: idBaru("judul"), level: 3, text: "" };
    case "list":
      return {
        type: "list",
        id: idBaru("daftar"),
        ordered: false,
        items: [[paragrafKosong()]],
      };
    case "table":
      return {
        type: "table",
        id: idBaru("tabel"),
        head: ["Kolom 1", "Kolom 2"],
        rows: [["", ""]],
      };
    case "note":
      return { type: "note", id: idBaru("catatan"), kind: "note", md: "" };
    case "quote":
      return {
        type: "quote",
        id: idBaru("kutipan"),
        blocks: [paragrafKosong()],
      };
    case "admonition":
      return {
        type: "admonition",
        id: idBaru("callout"),
        kind: "note",
        title: null,
        blocks: [paragrafKosong()],
      };
    case "separator":
      return { type: "separator", id: idBaru("pemisah") };
  }
}
