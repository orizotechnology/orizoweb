import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.orizotechnologies.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Orizo Technologies | Business Solutions & EdTech Software Development",
    template: "%s | Orizo Technologies",
  },
  description:
    "Orizo Technologies builds custom software, digital transformation and EdTech solutions for large and small scale businesses.",
  keywords: [
    "Orizo Technologies",
    "business software solutions",
    "EdTech development",
    "digital transformation",
    "custom software development",
    "enterprise solutions",
    "SMB software",
    "e-learning platform",
  ],
  authors: [{ name: "Orizo Technologies" }],
  openGraph: {
    type: "website",
    siteName: "Orizo Technologies",
    title: "Orizo Technologies | Business Solutions & EdTech Software Development",
    description: "Custom software, digital transformation and EdTech solutions for businesses of every size.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Orizo Technologies",
    description: "Custom software, digital transformation and EdTech solutions for businesses of every size.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Orizo Technologies",
  url: SITE_URL,
  description: "Software company providing business solutions for large and small scale enterprises and EdTech platforms.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Load fonts directly — works without Google Fonts network access */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body style={{
        margin: 0,
        padding: 0,
        background: "#ffffff",
        color: "#0F172A",
        fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
