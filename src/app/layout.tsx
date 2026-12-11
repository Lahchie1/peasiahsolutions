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
  metadataBase: new URL("http://peasiahsolutions.com.ng"),
  alternates: {
    canonical: "http://peasiahsolutions.com.ng",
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
    url: "http://peasiahsolutions.com.ng",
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
