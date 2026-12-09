import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nargis-makeup-artist.vercel.app"),
  title: "Nargis Makeup Artist | Luxury Bridal & Beauty Makeup in Lucknow",
  description:
    "Experience premium bridal makeup, engagement makeup, party makeup, and professional beauty services by Nargis Makeup Artist in Lucknow. Expert hairstyling, facials, and home salon services. Book your appointment today.",
  keywords:
    "bridal makeup artist Lucknow, Nargis makeup artist, luxury bridal makeup, engagement makeup Lucknow, party makeup Lucknow, professional makeup artist, Navratri makeup Lucknow, home salon Lucknow, reception makeup, wedding makeup artist",
  authors: [{ name: "Nargis Makeup Artist" }],
  robots: "index, follow",
  openGraph: {
    title: "Nargis Makeup Artist | Luxury Bridal & Beauty Makeup in Lucknow",
    description:
      "Transform your look with premium bridal, engagement, and party makeup services by Nargis Makeup Artist in Lucknow.",
    type: "website",
    locale: "en_IN",
    url: "https://nargis-makeup-artist.vercel.app",
    siteName: "Nargis Makeup Artist",
    images: [
      {
        url: "/images/hero-bridal.jpg",
        width: 1200,
        height: 630,
        alt: "Nargis Makeup Artist – Premium Bridal Makeup Lucknow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nargis Makeup Artist | Luxury Bridal Makeup Lucknow",
    description:
      "Premium bridal, engagement, and party makeup services in Lucknow.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: "Nargis Makeup Artist",
    description:
      "Premium bridal makeup, party makeup, Navratri makeup, hairstyling, beauty care and home salon services in Lucknow.",
    image: "/images/hero-bridal.jpg",
    telephone: "+918303407836",
    url: "https://nargis-makeup-artist.vercel.app",
    address: {
      "@type": "PostalAddress",
      streetAddress: "E Block Market, Raja Ji Puram Market, Shop No. 209",
      addressLocality: "Lucknow",
      addressRegion: "Uttar Pradesh",
      postalCode: "226017",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "26.8668",
      longitude: "80.9416",
    },
    priceRange: "₹₹",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "20:00",
        description: "By Appointment Only",
      },
    ],
    sameAs: ["https://instagram.com/nargiskhan4544"],
    hasMap: "https://www.google.com/maps/search/?api=1&query=Raja+Ji+Puram+Market+Lucknow",
  };

  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${poppins.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://nargis-makeup-artist.vercel.app" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
