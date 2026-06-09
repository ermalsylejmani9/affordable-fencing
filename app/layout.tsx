import type { Metadata } from "next";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const display = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://affordable-fencing.vercel.app"),
  title: "Fencing & Landscaping in Colchester | AFFORDABLE Fencing & Landscaping",
  description:
    "Wood fence installation, fence repairs and landscaping in Colchester. Tidy, professional, fairly priced — and the old fencing taken away. Rated 4.3★. Call Dan on 07591 805013 for a free quote.",
  keywords: [
    "fencing Colchester",
    "fence installation Colchester",
    "fence repairs Colchester",
    "wood fence Essex",
    "landscaping Colchester",
    "fence contractor Colchester",
  ],
  openGraph: {
    title: "AFFORDABLE Fencing & Landscaping | Colchester",
    description: "Wood fence installation, repairs and landscaping across Colchester. Tidy, professional, fairly priced.",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
