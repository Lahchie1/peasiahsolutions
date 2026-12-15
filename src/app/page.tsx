import type { Metadata } from "next";
import React from "react";
import dynamic from "next/dynamic";
import SplitScreenIntro from "@/components/SplitScreenIntro";
import CinematicScrollExperience from "@/components/CinematicScrollExperience";

const BrandTrustSection = dynamic(() => import("@/components/BrandTrustSection"));
const CinematicContentSections = dynamic(
  () => import("@/components/CinematicContentSections")
);

export const metadata: Metadata = {
  title: {
    absolute:
      "Peasiah Solutions | Corporate Branding, Web Development & Solar Power Systems in Nigeria",
  },
  description:
    "Peasiah Solutions helps Nigerian businesses stand out and stay powered—combining corporate brand identity, web & app development, and digital marketing with custom lithium battery packs, e-bike conversions, and solar generators built in Lagos.",
  alternates: {
    canonical: "https://peasiahsolutions.com.ng",
  },
  openGraph: {
    title:
      "Peasiah Solutions | Corporate Branding, Web Development & Solar Power Systems in Nigeria",
    description:
      "Corporate brand identity, web development, custom LiFePO4 lithium battery packs, e-bike conversions, and solar generators engineered in Lagos and delivered across all 36 Nigerian states & FCT.",
    url: "https://peasiahsolutions.com.ng",
  },
};

export default function HomePage() {
  return (
    <div className="w-full flex flex-col bg-[#FFFFFF] text-[#1A1A1A]">
      {/* 1. INTRO SPLIT-SCREEN LOGO PRELOADER (2s hold + horizontal split into 2 halves) */}
      <SplitScreenIntro />

      {/* 2. CINEMATIC SCROLL-DRIVEN EXPERIENCE (Pinned Video & HUD) */}
      <CinematicScrollExperience />

      {/* 3. BRAND TRUST SECTION (Brands That Trust Us: Staggered Circles + Hover Arrow & Info Card) */}
      <BrandTrustSection />

      {/* 4. STRUCTURED BRAND CONTENT SECTIONS */}
      <CinematicContentSections />
    </div>
  );
}
