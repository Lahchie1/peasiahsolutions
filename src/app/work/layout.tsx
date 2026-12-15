import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title:
    "Selected Works & Case Studies | Branding, Web & App Portfolio in Nigeria",
  description:
    "Explore Peasiah Solutions' selected works: brand identity guidelines, Next.js web applications, mobile platforms, media kits, and motion graphics delivered for Nigerian and global businesses.",
  alternates: {
    canonical: "https://peasiahsolutions.com.ng/work",
  },
  openGraph: {
    title:
      "Selected Works & Case Studies | Peasiah Solutions Portfolio",
    description:
      "Featured brand identities, web/mobile applications, media kits, and motion graphics built for high-growth Nigerian and international brands.",
    url: "https://peasiahsolutions.com.ng/work",
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
