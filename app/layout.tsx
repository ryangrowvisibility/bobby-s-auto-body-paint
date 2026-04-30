import type { Metadata } from "next";
import { Archivo_Black, IBM_Plex_Mono, Spectral } from "next/font/google";
import "./globals.css";

const display = Archivo_Black({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const body = Spectral({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bobby's Auto Body & Paint — Fresno's Most Reasonable Estimate, Done Fast",
  description:
    "Family collision repair on N Sierra Vista since the neighborhood was new. 4.9★ across 27 Yelp reviews. Military discount honored. Call (559) 453-7051 for a free estimate.",
  openGraph: {
    title: "Bobby's Auto Body & Paint",
    description:
      "Fresno's most reasonable collision estimate, done fast. Military discount honored.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="grain">{children}</body>
    </html>
  );
}
