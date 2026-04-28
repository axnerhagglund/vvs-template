import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "VVS Göteborg – Snabb hjälp med blandare & toalett",
  description:
    "Lokal VVS-firma i Göteborg. Vi installerar och byter blandare och toaletter för privatpersoner – snabb bokning, tydligt pris och tryggt utfört arbete.",
  keywords: [
    "VVS Göteborg",
    "byta blandare Göteborg",
    "toalettbyte Göteborg",
    "rörmokare Göteborg",
    "VVS-hjälp hemma",
  ],
  openGraph: {
    title: "VVS Göteborg – Snabb hjälp med blandare & toalett",
    description:
      "Snabb bokning, tydligt pris och professionell installation. Kontakta oss idag.",
    locale: "sv_SE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv">
      <body className={`${geist.variable} antialiased`}>{children}</body>
    </html>
  );
}
