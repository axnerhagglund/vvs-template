import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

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
      <body className={`${plusJakarta.variable} antialiased`}>{children}</body>
    </html>
  );
}
