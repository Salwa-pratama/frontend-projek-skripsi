import { chapters } from "./curriculum";
import { getQuest, quests } from "./quests";
import { getQuiz } from "./quizzes";

/** Navigasi utama landing page. */
export const landingNav = [
  { label: "Beranda", href: "/" },
  { label: "Fitur", href: "/#fitur" },
  { label: "Kurikulum", href: "/#roadmap" },
  { label: "Cerita", href: "/#cerita" },
] as const;

export const landingStats = [
  {
    icon: "route",
    value: String(chapters.length),
    label: "Bab Terstruktur",
    tone: "primary",
  },
  {
    icon: "play_circle",
    value: String(
      chapters.reduce(
        (total, chapter) => total + (chapter.episodes?.length ?? 0),
        0,
      ),
    ),
    label: "Episode Belajar",
    tone: "secondary",
  },
  {
    icon: "terminal",
    value: String(Object.keys(quests).length),
    label: "Misi Interaktif",
    tone: "tertiary",
  },
  {
    icon: "verified",
    value: "3.13",
    label: "Standar Python",
    tone: "secondary",
  },
] as const;

export type FeatureVisual = "path" | "sandbox" | "progress" | "quiz";

export const landingFeatures: {
  visual: FeatureVisual;
  icon: string;
  tone: "primary" | "secondary" | "tertiary" | "error";
  span: string;
  title: string;
  description: string;
}[] = [
  {
    visual: "path",
    icon: "route",
    tone: "primary",
    span: "md:col-span-7",
    title: "Jalur Pembelajaran Interaktif",
    description:
      "Alur belajar berurutan dari variabel, percabangan, perulangan, fungsi, sampai list dan dictionary. Setiap bab punya episode pendek, kuis, dan misi kode yang membuka pemahaman berikutnya.",
  },
  {
    visual: "sandbox",
    icon: "code_blocks",
    tone: "tertiary",
    span: "md:col-span-5",
    title: "Validator Kode & AST",
    description:
      "Kode Python dijalankan di server dengan batas waktu, lalu dianalisis memakai modul AST untuk memastikan konstruksi yang diminta benar-benar dipakai.",
  },
  {
    visual: "progress",
    icon: "military_tech",
    tone: "secondary",
    span: "md:col-span-5",
    title: "Progres & Pencapaian",
    description:
      "Status bab disimpan otomatis di perangkat, jadi kamu bisa berhenti kapan saja dan melanjutkan dari titik terakhir tanpa kehilangan progres.",
  },
  {
    visual: "quiz",
    icon: "task_alt",
    tone: "error",
    span: "md:col-span-7",
    title: "Kuis & Misi Terintegrasi",
    description:
      "Setiap bab dilengkapi kuis pilihan ganda dan misi koding dengan starter code, hint bertahap, serta umpan balik berbahasa Indonesia.",
  },
];

export type Testimonial = {
  quote: string;
  role: string;
  avatar: string;
  alt: string;
};

/**
 * Testimoni masih berupa contoh narasi. Ganti isinya setelah ada
 * pembelajar nyata — foto dan teks sengaja dipisah agar mudah diganti.
 */
export const landingTestimonials: Testimonial[] = [
  {
    quote:
      "Format babnya pendek-pendek, jadi saya bisa belajar sekitar 20 menit per hari. Yang paling membantu justru misi kode dan validasi AST-nya.",
    role: "Mahasiswa Sistem Informasi",
    avatar: "/assets/avatars/pembelajar-1.jpg",
    alt: "Ilustrasi pembelajar perempuan di depan komputer",
  },
  {
    quote:
      "Alurnya jelas: baca materi, kerjakan kuis, lalu langsung praktik. Saya tidak lagi bingung harus mulai belajar Python dari mana.",
    role: "Pembelajar Mandiri",
    avatar: "/assets/avatars/pembelajar-2.jpg",
    alt: "Ilustrasi pembelajar laki-laki dengan kacamata",
  },
  {
    quote:
      "Sebagai pemula, penjelasan error berbahasa Indonesia dan hint di setiap misi bikin saya tidak cepat menyerah.",
    role: "Guru SMK Jurusan RPL",
    avatar: "/assets/avatars/pembelajar-3.jpg",
    alt: "Ilustrasi pembelajar perempuan di depan monitor",
  },
];

export const ctaHighlights = [
  { icon: "bolt", label: "Mulai dalam 30 detik", tone: "secondary" },
  {
    icon: "devices",
    label: "Bisa diakses di laptop & tablet",
    tone: "primary",
  },
  { icon: "verified", label: "Berbasis Python 3.13", tone: "tertiary" },
] as const;

export const footerGroups = [
  {
    title: "Jelajahi",
    links: [
      { label: "Roadmap Python", href: "/#roadmap" },
      { label: "Fitur", href: "/#fitur" },
      { label: "Cerita Pembelajar", href: "/#cerita" },
    ],
  },
  {
    title: "Akun",
    links: [
      { label: "Masuk", href: "/masuk" },
      { label: "Daftar Gratis", href: "/daftar" },
    ],
  },
  {
    title: "Ketentuan",
    links: [
      { label: "Syarat Layanan", href: "#" },
      { label: "Kebijakan Privasi", href: "#" },
      { label: "Pusat Bantuan", href: "#" },
    ],
  },
] as const;

export type CodeTokenTone =
  "default" | "keyword" | "string" | "number" | "function" | "muted";

export type CodeToken = {
  text: string;
  tone?: CodeTokenTone;
};

export type CodeLine = {
  indent?: number;
  tokens: CodeToken[];
};

export type ChapterCodeSample = {
  label: string;
  lines: CodeLine[];
  output: string;
};

export const chapterCodeSamples: Record<string, ChapterCodeSample> = {
  "variabel-dan-tipe-data": {
    label: "Misi 1 — Variabel & Tipe Data",
    lines: [
      {
        tokens: [
          { text: "nama_hero", tone: "muted" },
          { text: " = " },
          { text: '"Ksatria Byte"', tone: "string" },
        ],
      },
      {
        tokens: [
          { text: "level", tone: "muted" },
          { text: " = " },
          { text: "1", tone: "number" },
        ],
      },
      {
        tokens: [
          { text: "xp_awal", tone: "muted" },
          { text: " = " },
          { text: "0", tone: "number" },
        ],
      },
      {
        tokens: [
          { text: "print", tone: "function" },
          { text: "(f" },
          { text: '"Pahlawan {nama_hero} di level {level}"', tone: "string" },
          { text: ")" },
        ],
      },
    ],
    output: "Pahlawan Ksatria Byte di level 1",
  },
  percabangan: {
    label: "Misi 2 — Percabangan",
    lines: [
      {
        tokens: [
          { text: "skor", tone: "muted" },
          { text: " = " },
          { text: "82", tone: "number" },
        ],
      },
      {
        tokens: [
          { text: "if", tone: "keyword" },
          { text: " skor >= " },
          { text: "85", tone: "number" },
          { text: ":" },
        ],
      },
      {
        indent: 1,
        tokens: [
          { text: "print", tone: "function" },
          { text: "(" },
          { text: '"Nilai: A"', tone: "string" },
          { text: ")" },
        ],
      },
      {
        tokens: [
          { text: "elif", tone: "keyword" },
          { text: " skor >= " },
          { text: "70", tone: "number" },
          { text: ":" },
        ],
      },
      {
        indent: 1,
        tokens: [
          { text: "print", tone: "function" },
          { text: "(" },
          { text: '"Nilai: B"', tone: "string" },
          { text: ")" },
        ],
      },
    ],
    output: "Nilai: B",
  },
  perulangan: {
    label: "Misi 3 — Perulangan",
    lines: [
      {
        tokens: [
          { text: "total", tone: "muted" },
          { text: " = " },
          { text: "0", tone: "number" },
        ],
      },
      {
        tokens: [
          { text: "for", tone: "keyword" },
          { text: " i " },
          { text: "in", tone: "keyword" },
          { text: " " },
          { text: "range", tone: "function" },
          { text: "(" },
          { text: "1", tone: "number" },
          { text: ", " },
          { text: "6", tone: "number" },
          { text: "):" },
        ],
      },
      {
        indent: 1,
        tokens: [{ text: "total", tone: "muted" }, { text: " += i" }],
      },
      {
        tokens: [{ text: "print", tone: "function" }, { text: "(total)" }],
      },
    ],
    output: "15",
  },
  fungsi: {
    label: "Misi 4 — Fungsi",
    lines: [
      {
        tokens: [
          { text: "def", tone: "keyword" },
          { text: " " },
          { text: "hitung_diskon", tone: "function" },
          { text: "(harga, persen):" },
        ],
      },
      {
        indent: 1,
        tokens: [
          { text: "potongan", tone: "muted" },
          { text: " = harga * (persen / " },
          { text: "100", tone: "number" },
          { text: ")" },
        ],
      },
      {
        indent: 1,
        tokens: [
          { text: "return", tone: "keyword" },
          { text: " harga - potongan" },
        ],
      },
      {
        tokens: [
          { text: "print", tone: "function" },
          { text: "(hitung_diskon(" },
          { text: "100000", tone: "number" },
          { text: ", " },
          { text: "20", tone: "number" },
          { text: "))" },
        ],
      },
    ],
    output: "80000",
  },
  "list-dan-dictionary": {
    label: "Misi 5 — List & Dictionary",
    lines: [
      {
        tokens: [
          { text: "mahasiswa", tone: "muted" },
          { text: " = {" },
          { text: '"nama"', tone: "string" },
          { text: ": " },
          { text: '"Budi"', tone: "string" },
          { text: ", " },
          { text: '"nilai"', tone: "string" },
          { text: ": [" },
          { text: "80", tone: "number" },
          { text: ", " },
          { text: "85", tone: "number" },
          { text: "]" },
          { text: "}" },
        ],
      },
      {
        tokens: [
          { text: "mahasiswa", tone: "muted" },
          { text: '["nilai"].append(' },
          { text: "95", tone: "number" },
          { text: ")" },
        ],
      },
      {
        tokens: [
          { text: "print", tone: "function" },
          { text: "(len(mahasiswa[" },
          { text: '"nilai"', tone: "string" },
          { text: "]))" },
        ],
      },
    ],
    output: "4",
  },
};

/** Data roadmap yang dipakai client component. */
export const roadmapChapters = chapters.map((chapter) => ({
  ...chapter,
  quest: getQuest(chapter.slug),
  quizCount: getQuiz(chapter.slug).length,
  code: chapterCodeSamples[chapter.slug],
}));
