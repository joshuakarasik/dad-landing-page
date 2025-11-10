import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luxury Real Estate in Southern California | Bruce Karasik, ABR, SRES - The Karasik Team at RE/MAX",
  description: "Award-winning real estate broker Bruce Karasik, ABR, SRES, with 25+ years experience serving Thousand Oaks, Westlake Village, Calabasas, Malibu, and Los Angeles.",
  keywords: "Southern California real estate, homes for sale, Calabasas real estate, Malibu homes, Westlake Village, Thousand Oaks broker, Bruce Karasik, RE/MAX, ABR, SRES",
  authors: [{ name: "Bruce Karasik" }],
  creator: "Bruce Karasik",
  publisher: "Bruce Karasik",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://your-domain.com"), // Replace with actual domain
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Luxury Real Estate in Southern California | Bruce Karasik, ABR, SRES - The Karasik Team at RE/MAX",
    description: "Award-winning real estate broker Bruce Karasik, ABR, SRES, with 25+ years experience serving Thousand Oaks, Westlake Village, Calabasas, Malibu, and Los Angeles.",
    url: "https://your-domain.com", // Replace with actual domain
    siteName: "Bruce Karasik Real Estate",
    images: [
      {
        url: "/og-image.jpg", // Add this image to public folder
        width: 1200,
        height: 630,
        alt: "Luxury Real Estate in Southern California",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxury Real Estate in Southern California | Bruce Karasik, ABR, SRES - The Karasik Team at RE/MAX",
    description: "Award-winning real estate broker Bruce Karasik, ABR, SRES, with 25+ years experience serving Thousand Oaks, Westlake Village, Calabasas, Malibu, and Los Angeles.",
    images: ["/og-image.jpg"], // Add this image to public folder
    creator: "@yourtwitterhandle", // Replace with actual Twitter handle
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-site-verification-code", // Replace with actual verification code
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Bruce Karasik",
    "jobTitle": "Real Estate Broker, ABR, SRES",
    "image": "https://your-domain.com/profile-image.jpg", // Replace with actual image URL
    "telephone": "(805) 657-0654",
    "email": "bruce@thekarasikteam.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "30699 Russell Ranch Rd., Suite 100",
      "addressLocality": "Westlake Village",
      "addressRegion": "CA",
      "postalCode": "91361",
      "addressCountry": "US"
    },
    "url": "https://your-domain.com", // Replace with actual domain
    "areaServed": ["Thousand Oaks", "Westlake Village", "Calabasas", "Malibu", "Los Angeles"],
    "sameAs": [
      "https://www.facebook.com/yourpage", // Replace with actual social media URLs
      "https://www.instagram.com/yourhandle",
      "https://www.linkedin.com/in/yourprofile"
    ],
    "knowsAbout": [
      "Real Estate",
      "Property Management",
      "California Real Estate Law",
      "Luxury Homes",
      "Commercial Real Estate"
    ]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfairDisplay.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
