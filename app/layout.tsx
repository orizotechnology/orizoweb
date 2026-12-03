import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.orizotechnologies.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Orizo Technologies | Business Solutions & EdTech Software Development",
    template: "%s | Orizo Technologies",
  },
  description:
    "Orizo Technologies builds custom software, digital transformation and EdTech solutions for large and small scale businesses. Web, mobile, cloud, AI and learning platforms.",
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
    description:
      "Custom software, digital transformation and EdTech solutions for businesses of every size.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Orizo Technologies",
    description:
      "Custom software, digital transformation and EdTech solutions for businesses of every size.",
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
  description:
    "Software company providing business solutions for large and small scale enterprises and EdTech platforms.",
  sameAs: [
    "https://www.linkedin.com/company/orizo-technologies",
    "https://twitter.com/orizotech",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
