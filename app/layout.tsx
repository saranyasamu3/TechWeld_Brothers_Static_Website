import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { company } from "@/data/company";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: `${company.fullName} | Welding & Fabrication in Coimbatore`,
    template: `%s | ${company.name}`,
  },
  description:
    "TechWeld Brothers Engineering Work, Coimbatore: precision welding, gate & grill work, metal fabrication, roofing works and custom metal designs.",
  keywords: [
    "welding Coimbatore",
    "gate and grill work Coimbatore",
    "metal fabrication Coimbatore",
    "roofing works Coimbatore",
    "steel fabrication",
    "TechWeld Brothers",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: company.fullName,
    images: [{ url: "/images/brand/banner.jpg", width: 1002, height: 604, alt: company.fullName }],
  },
  icons: { icon: "/images/brand/logo.jpg" },
};

export const viewport: Viewport = { themeColor: "#0b1220" };

// LocalBusiness structured data for Google
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.fullName,
  image: `${company.siteUrl}/images/brand/banner.jpg`,
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${company.address.line1}, ${company.address.line2}`,
    addressLocality: company.address.city,
    postalCode: company.address.pincode.replace(/\s/g, ""),
    addressRegion: company.address.state,
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
