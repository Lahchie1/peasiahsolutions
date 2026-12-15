import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { POWER_PRODUCTS } from "@/lib/data";
import PowerProductCard from "@/components/PowerProductCard";
import CustomBatteryBuilder from "@/components/CustomBatteryBuilder";
import SolarLoadCalculator from "@/components/SolarLoadCalculator";
import ServiceBoundaryNotice from "@/components/ServiceBoundaryNotice";
import ScrollSnapCarousel from "@/components/ScrollSnapCarousel";
import {
  ShieldAlert,
  Truck,
  ShieldCheck,
  Zap,
  ArrowRight,
  Clock,
  Layers,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Custom Lithium Battery Builds, E-Bike Conversions & Solar Generators in Lagos, Nigeria",
  description:
    "Build-on-request Grade-A LiFePO4 lithium battery packs, custom solar generators & solar packages, pure sine wave inverters, and e-bike battery conversions in Lagos—plus our live Solar Load & Custom Battery Pack Calculators.",
  alternates: {
    canonical: "https://peasiahsolutions.com.ng/power",
  },
  openGraph: {
    title:
      "Custom Lithium Battery Builds, E-Bike Conversions & Solar Generators in Lagos, Nigeria | Peasiah Solutions",
    description:
      "Configure custom lithium battery packs, size your solar generator & inverter package, and order quality-assured energy builds shipped across Nigeria.",
    url: "https://peasiahsolutions.com.ng/power",
  },
};

export default function PowerPage() {
  const systemBuilds = POWER_PRODUCTS.filter((p) => p.section === "systems");
  const batteryPackBuilds = POWER_PRODUCTS.filter((p) => p.section === "battery-packs");
  const heroWhatsappUrl = `https://wa.me/2348066726631?text=${encodeURIComponent(
    "Hello Peasiah Solutions, I want to request a custom build-on-request power solution (Solar Generator / Custom Battery / E-Bike Conversion). Here is what I need: "
  )}`;

  return (
    <div className="w-full flex flex-col">
      {/* 1. HERO HEADER (Aligned with Landing Page Hero) */}
      <div className="relative w-full bg-[#030303] text-white overflow-hidden py-24 sm:py-32">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[70vw] max-w-4xl h-[45vh] rounded-full opacity-50"
          style={{
            background:
              "radial-gradient(ellipse at 50% 10%, rgba(255, 255, 255, 0.22) 0%, rgba(31, 78, 170, 0.18) 35%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center">
          <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-[1.05]">
            Power <span className="text-[#3A6BC4]">Solutions</span>
          </h1>
          <p className="mt-6 text-base sm:text-xl text-zinc-200 font-light max-w-2xl leading-relaxed">
            Custom build-on-request power systems, e-bike conversions, and replacement lithium
            battery packs engineered for Nigerian grid conditions and shipped nationwide.
          </p>
          <div className="mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={heroWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto justify-center px-6 py-3.5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all shadow-lg flex items-center gap-2"
            >
              <span>Request a Build Quote</span>
              <span className="inline-flex overflow-hidden">
                <ArrowRight className="w-3.5 h-3.5 icon-fly" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. SECTION 1: COMPLETE POWER SYSTEMS & TURNKEY CONVERSIONS */}
      <div className="w-full bg-[#F8FAFC] py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 max-w-3xl mb-12 text-center sm:text-left items-center sm:items-start">
            <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-[#0F172A]">
              Complete Power Systems &amp; Conversions
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Self-contained power units and full bicycle-to-e-bike retrofits engineered, assembled,
              and quality assurance checked to your exact specifications upon request. (No pre-stocked
              off-the-shelf inventory.)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {systemBuilds.map((prod) => (
              <PowerProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </div>

      {/* 3. SECTION 2: CUSTOM BATTERY PACKS FOR YOUR EXISTING DEVICES */}
      <div className="w-full bg-[#F1F5F9] py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 max-w-3xl mb-12 text-center sm:text-left items-center sm:items-start">
            <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-[#0F172A]">
              Custom Battery Packs For Your Equipment
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              We engineer and build replacement and upgraded lithium battery packs for the devices
              below.{" "}
              <em className="text-[#0F172A] font-medium">
                (Note: We supply the custom battery pack only—standalone bicycles, fans, and UPS
                hardware are not for sale.)
              </em>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {batteryPackBuilds.map((prod) => (
              <PowerProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </div>

      {/* 4. CUSTOM BATTERY PACK BUILDER */}
      <CustomBatteryBuilder />

      {/* 5. SOLAR LOAD SIZING CALCULATOR */}
      <SolarLoadCalculator />
    </div>
  );
}
