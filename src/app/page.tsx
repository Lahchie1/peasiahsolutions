import React from "react";
import SplitScreenIntro from "@/components/SplitScreenIntro";
import CinematicScrollExperience from "@/components/CinematicScrollExperience";
import BrandTrustSection from "@/components/BrandTrustSection";
import CinematicContentSections from "@/components/CinematicContentSections";

export const metadata = {
  title: "Peasiah Solutions: Be Seen. Stay Powered. | Cinematic Experience",
  description:
    "An immersive cinematic digital experience showcasing Peasiah Solutions. Precision corporate visibility architecture starting at ₦120,000, and certified build-on-demand power systems engineered for Nigerian business resilience.",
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
