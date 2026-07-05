import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Masoor Restaurant | Where Armenian Tradition Meets European Taste",
  description: "Located in the heart of Yerevan, just steps away from Republic Square. Experience premium Armenian hospitality together with European culinary traditions, fine wine, and a cozy terrace atmosphere.",
  keywords: ["Masoor", "Masoor Restaurant", "Yerevan restaurants", "Armenian food", "European food", "Republic Square restaurant", "Yerevan cafe", "dine in Yerevan"],
  authors: [{ name: "Masoor Restaurant Team" }],
  openGraph: {
    title: "Masoor Restaurant | Taste the Heart of Yerevan",
    description: "Located in the heart of Yerevan, just steps away from Republic Square. Experience premium Armenian hospitality together with European culinary traditions, fine wine, and a cozy terrace atmosphere.",
    url: "https://masoor.am",
    siteName: "Masoor Restaurant",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Masoor Restaurant Interior",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Masoor Restaurant",
    "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    "@id": "https://masoor.am",
    "url": "https://masoor.am",
    "telephone": "+374 95 820810",
    "email": "masoorcafe@gmail.com",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Pavstos Buzand 3/1",
      "addressLocality": "Yerevan",
      "postalCode": "0010",
      "addressCountry": "AM"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.1783,
      "longitude": 44.5126
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "09:00",
        "closes": "23:00"
      }
    ],
    "menu": "https://masoor.am/#menu",
    "servesCuisine": ["Armenian", "European"],
    "sameAs": [
      "https://www.instagram.com/masoor_restaurant",
      "https://www.facebook.com/masoor_restaurant"
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${cormorant.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
