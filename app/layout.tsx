import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { StoreProvider } from "@/lib/store";
import { jsonLd } from "@/lib/data";
import "./globals.css";

// Latin subsets of the same Google fonts, stored in the repo so the Pages
// build does not download them from Google Fonts.
const display = localFont({
  src: [
    { path: "../fonts/cormorant-garamond.woff2", weight: "400 600", style: "normal" },
    { path: "../fonts/cormorant-garamond-italic.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const sans = localFont({
  src: "../fonts/outfit.woff2",
  weight: "400 500",
  variable: "--font-sans",
  display: "swap",
});

const script = localFont({
  src: "../fonts/great-vibes.woff2",
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hey Ladies — Lingerie, nightwear and beauty in Maninagar",
  description:
    "Premium lingerie, nightwear, hair accessories and cosmetics at Rajratna Arcade, Maninagar, Ahmedabad. PAN-India delivery. WhatsApp +91 63588 14568.",
  applicationName: "Hey Ladies",
};

export const viewport: Viewport = {
  themeColor: "#F7F3EE",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${script.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
