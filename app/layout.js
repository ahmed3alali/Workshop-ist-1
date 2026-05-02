import "./globals.css";

export const metadata = {
  title: "EstateElite — Luxury Real Estate",
  description:
    "Discover the most exceptional properties in Dubai and beyond. EstateElite represents the pinnacle of luxury real estate — curated homes, villas, and commercial spaces for those who expect more.",
  keywords: "luxury real estate, Dubai property, villas for sale, apartments for rent, DIFC office space",
  openGraph: {
    title: "EstateElite — Luxury Real Estate",
    description: "Curated luxury properties across Dubai's most prestigious addresses.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
