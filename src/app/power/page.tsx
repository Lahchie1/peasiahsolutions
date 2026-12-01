import React from "react";
import Image from "next/image";
import { POWER_PRODUCTS } from "@/lib/data";
import PowerProductCard from "@/components/PowerProductCard";
import PowerRequisitionForm from "@/components/PowerRequisitionForm";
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

export const metadata = {
  title: "Power Solutions: Hardware Supply & Nationwide Shipping",
  description:
    "Build-on-request power systems: Solar Generators, Custom LiFePO4 Battery Builds, Pure Sine Inverters, E-Bikes, UPS & Power Banks. Supply & Shipping only (No installation).",
};

export default function PowerPage() {
  return (
    <div className="w-full flex flex-col">
      

      {/* 2. HERO HEADER (Aligned with Landing Page Hero) */}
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
            Custom build-on-request power hardware and clean transit gear, shipped securely
            nationwide across Nigeria. Engineered specifically for high-amplitude voltage
            fluctuations and environmental stresses of the national grid.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#hardware-requisition-form"
              className="group px-6 py-3.5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all shadow-lg flex items-center gap-2"
            >
              <span>Go to Requisition Form</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      {/* 3. HARDWARE SPECIFICATION CATALOGUE (6 CATEGORIES) */}
      <div className="w-full bg-[#F8FAFC] py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-[#0F172A]">
                Build-on-Request Hardware
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#475569] max-w-2xl">
                Every system is bench-tested before dispatch and delivered directly to any location
                within Nigeria.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase bg-white px-3.5 py-2 rounded-full border border-[#E2E8F0] text-[#0F172A] font-semibold shadow-sm">
                {POWER_PRODUCTS.length} HARDWARE CLASSES
              </span>
            </div>
          </div>

          {/* 6 Products Clean Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POWER_PRODUCTS.map((prod) => (
              <PowerProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </div>

      {/* 4. GUIDED POWER REQUISITION DESK */}
      <div className="w-full bg-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <PowerRequisitionForm />
        </div>
      </div>
    </div>
  );
}
