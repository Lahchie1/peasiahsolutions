import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title:
    "Contact Peasiah Solutions | Request Branding, Web or Custom Power Quotes in Lagos",
  description:
    "Start a conversation with Peasiah Solutions in Lagos, Nigeria. Request corporate branding packages, web development quotes, custom lithium battery packs, or solar generator installations across all 36 states & FCT.",
  alternates: {
    canonical: "https://peasiahsolutions.com.ng/contact",
  },
  openGraph: {
    title:
      "Contact Peasiah Solutions | Lagos Branding & Custom Energy Studio",
    description:
      "Reach our Lagos hub via WhatsApp (+234 806 672 6631) or project inquiry form for corporate visibility and custom lithium power builds.",
    url: "https://peasiahsolutions.com.ng/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
