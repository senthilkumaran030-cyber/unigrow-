import type { Metadata } from "next";
import { Suspense } from "react";
import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/cormorant";
import "@fontsource-variable/cormorant/wght-italic.css";
import "./globals.css";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { CookieConsent } from "@/components/CookieConsent";
import { siteConfig } from "@/lib/cms";

const SITE_URL = "https://unigrowlandscapes.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UNIGROW Garden Shop & Landscapes | Landscaping & Gardening Solutions",
    template: "%s | UNIGROW Garden Shop & Landscapes",
  },
  description:
    "Established in 2013, UNIGROW Garden Shop & Landscapes provides professional landscaping, garden design, fountain installations, irrigation systems, garden maintenance (AMC), live plants, cocopeat, organic manures, and bio-fertilizers in Coimbatore and Dharmapuri, Tamil Nadu.",
  keywords: [
    "Landscaping company in Coimbatore",
    "Landscaping services in Tamil Nadu",
    "Garden maintenance services",
    "Landscape design services",
    "Gardening services in Coimbatore",
    "Organic manure suppliers",
    "Cocopeat suppliers",
    "Bio-fertilizer suppliers",
    "Garden products",
    "Irrigation system installation",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: siteConfig.brandName,
    title: "UNIGROW Garden Shop & Landscapes — Make Your Plants Happy and Healthy",
    description:
      "Complete landscaping, gardening, irrigation, maintenance, and organic horticultural products across Coimbatore, Dharmapuri, and Tamil Nadu.",
    images: [
      {
        url: "/images/hero-garden.jpg",
        width: 1200,
        height: 675,
        alt: "UNIGROW Garden Shop & Landscapes — Residential Landscaped Garden",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UNIGROW Garden Shop & Landscapes",
    description:
      "Professional landscaping, gardening services, and horticultural supplies in Coimbatore and Dharmapuri, Tamil Nadu.",
    images: ["/images/hero-garden.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.brandName,
    url: SITE_URL,
    logo: `${SITE_URL}/images/unigrow-logo.png`,
    image: `${SITE_URL}/images/hero-garden.jpg`,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phones,
    foundingDate: String(siteConfig.establishedYear),
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
    },
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.corporateGroup.parentEntity,
    },
    areaServed: ["Coimbatore", "Dharmapuri", "Tamil Nadu", "India"],
    address: siteConfig.contact.locations.map((loc) => ({
      "@type": "PostalAddress",
      streetAddress: loc.address,
      addressLocality: loc.city,
      addressRegion: loc.state,
      addressCountry: "IN",
    })),
  };

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#242B25]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <AnnouncementBar />
        <Suspense fallback={<div className="h-20 bg-white border-b border-[#E1E8DC]" />}>
          <SiteHeader />
        </Suspense>
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
        <CookieConsent />
      </body>
    </html>
  );
}
