import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Nunito_Sans } from "next/font/google";
import { QueryProvider } from "@/providers/query-provider";
import { ProgressProvider } from "@/lib/progress";
import { curriculum } from "@/lib/curriculum";
import { env } from "@/env";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  title: {
    default: "PyJourney — Belajar Python 3 Interaktif",
    template: "%s | PyJourney",
  },
  description: curriculum.description,
  applicationName: "PyJourney",
  keywords: [
    "belajar python",
    "kursus python indonesia",
    "python interaktif",
    "latihan python",
    "PyJourney",
  ],
  authors: [{ name: "PyJourney" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "PyJourney",
    title: "PyJourney — Belajar Python 3 Interaktif",
    description: curriculum.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "PyJourney — Belajar Python 3 Interaktif",
    description: curriculum.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#09151a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${nunitoSans.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- Material Symbols belum tersedia lewat next/font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-surface font-sans text-on-surface antialiased">
        <QueryProvider>
          <ProgressProvider>{children}</ProgressProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
