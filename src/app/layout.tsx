import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AnjWarningBanner } from "@/components/AnjWarningBanner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AgeNotice } from "@/components/AgeNotice";
import { CookieConsent } from "@/components/CookieConsent";
import { SITE_CONFIG } from "@/data/operators";

export const viewport: Viewport = {
  themeColor: "#060a12",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.brand,
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.brand,
    locale: "fr_FR",
    type: "website",
    url: SITE_CONFIG.url,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr-FR" className="min-h-full scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="flex min-h-full flex-col font-sans antialiased bg-[var(--background)] text-[var(--foreground)]">
        <AnjWarningBanner />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <AgeNotice />
        <CookieConsent />
      </body>
    </html>
  );
}
