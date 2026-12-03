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
  title: {
    default: "Peasiah Solutions: Be Seen. Stay Powered.",
    template: "%s | Peasiah Solutions",
  },
  description:
    "Precision digital brand presence that wins high-value clients, backed by enterprise-grade build-on-demand power systems engineered for Nigerian business resilience.",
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
    title: "Peasiah Solutions: Be Seen. Stay Powered.",
    description:
      "Precision digital brand presence that wins high-value clients, backed by enterprise-grade build-on-demand power systems engineered for Nigerian business resilience.",
    url: "https://peasiahsolutions.com.ng",
    siteName: "Peasiah Solutions",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peasiah Solutions: Be Seen. Stay Powered.",
    description:
      "Precision digital brand presence that wins high-value clients, backed by enterprise-grade build-on-demand power systems engineered for Nigerian business resilience.",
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
