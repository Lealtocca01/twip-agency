import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Twip Agency - Marketing Digitale che Trasforma il Tuo Business",
  description: "Aumenta le vendite del 300% con strategie di marketing digitale personalizzate. Social media, Google Ads, SEO e molto altro. Risultati garantiti in 90 giorni.",
  keywords: "marketing digitale, social media, google ads, seo, agenzia marketing, crescita business",
  authors: [{ name: "Twip Agency" }],
  openGraph: {
    title: "Twip Agency - Marketing Digitale che Trasforma il Tuo Business",
    description: "Aumenta le vendite del 300% con strategie di marketing digitale personalizzate.",
    type: "website",
    locale: "it_IT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
