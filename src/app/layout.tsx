import type { Metadata, Viewport } from "next";
import { Sora, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransitionCurtain from "@/components/PageTransitionCurtain";
import BrandCursor from "@/components/BrandCursor";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://peasiahsolutions.com.ng"),
  alternates: {
    canonical: "https://peasiahsolutions.com.ng",
  },
  title: {
    default: "Peasiah Solutions: Be Seen. Stay Powered. | Cinematic Experience",
    template: "%s | Peasiah Solutions",
  },
  description:
    "Peasiah Solutions delivers creative branding, corporate visibility, and reliable energy solutions that help Nigerian businesses stand out and grow.",
  keywords: [
    "Nigerian business branding",
    "web design Lagos",
    "visibility solutions Nigeria",
    "solar generators Nigeria",
    "custom lithium battery Nigeria",
    "pure sine wave inverters",
    "electric bikes Nigeria",
    "business branding ₦120000",
  ],
  authors: [{ name: "Peasiah Solutions" }],
  creator: "Peasiah Solutions",
  publisher: "Peasiah Solutions",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "Peasiah Solutions: Be Seen. Stay Powered. | Cinematic Experience",
    description:
      "Peasiah Solutions delivers creative branding, corporate visibility, and reliable energy solutions that help Nigerian businesses stand out and grow.",
    url: "https://peasiahsolutions.com.ng",
    siteName: "Peasiah Solutions",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "https://peasiahsolutions.com.ng/images/og-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Peasiah Solutions — Be Seen. Stay Powered.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peasiah Solutions: Be Seen. Stay Powered. | Cinematic Experience",
    description:
      "Peasiah Solutions delivers creative branding, corporate visibility, and reliable energy solutions that help Nigerian businesses stand out and grow.",
    images: ["https://peasiahsolutions.com.ng/images/og-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#030303",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": "https://peasiahsolutions.com.ng/#organization",
  name: "Peasiah Solutions",
  alternateName: "Peasiah Solutions Nigeria",
  url: "https://peasiahsolutions.com.ng",
  logo: "https://peasiahsolutions.com.ng/logo/logo-w.png",
  image: "https://peasiahsolutions.com.ng/images/og-hero.jpg",
  description:
    "Peasiah Solutions delivers corporate brand identity, web development, digital marketing, custom lithium battery packs, e-bike conversions, and solar power generators across Lagos and all 36 Nigerian states & FCT.",
  telephone: "+2348066726631",
  email: "info@peasiahsolutions.com.ng",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressRegion: "Lagos State",
    addressCountry: "NG",
  },
  areaServed: [
    {
      "@type": "Country",
      name: "Nigeria",
    },
    {
      "@type": "AdministrativeArea",
      name: "All 36 Nigerian States & FCT Abuja",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+2348066726631",
    email: "info@peasiahsolutions.com.ng",
    contactType: "customer service",
    areaServed: "NG",
    availableLanguage: ["English"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${hankenGrotesk.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#030303] text-zinc-100 font-body antialiased selection:bg-[#D6A83F] selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SmoothScroll>
          <BrandCursor />
          <PageTransitionCurtain />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </SmoothScroll>
      </body>
    </html>
  );
}
