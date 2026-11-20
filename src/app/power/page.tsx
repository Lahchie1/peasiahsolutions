import React from "react";
import Image from "next/image";
import { POWER_PRODUCTS } from "@/lib/data";
import PowerProductCard from "@/components/PowerProductCard";
import PowerRequisitionForm from "@/components/PowerRequisitionForm";
import ServiceBoundaryNotice from "@/components/ServiceBoundaryNotice";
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
  title: "Power Solutions — Hardware Supply & Nationwide Shipping",
  description:
    "Build-on-request power systems: Solar Generators, Custom LiFePO4 Battery Builds, Pure Sine Inverters, E-Bikes, UPS & Power Banks. Supply & Shipping only (No installation).",
};

export default function PowerPage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. MANDATORY HARD SERVICE BOUNDARY NOTICE */}
      <section className="w-full bg-[#FCF8F8] border-b border-red-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceBoundaryNotice />
        </div>
      </section>

      {/* 2. HERO HEADER & LOGISTICAL SPECIFICATIONS */}
      <section className="w-full bg-white border-b border-brand-border py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-primary font-bold">
                <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                <span>DIVISION OF HEAVY HARDWARE &amp; DISPATCH</span>
                <span className="text-zinc-400">•</span>
                <span className="text-zinc-600">SPEC: 2025/NG-VOLT</span>
              </div>

              <h1 className="font-headline text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-brand-text leading-[1.05]">
                Power Solutions — Hardware Supply &amp; Logistics
              </h1>

              <p className="text-base sm:text-xl text-zinc-600 max-w-2xl leading-relaxed">
                Custom build-on-request power hardware and clean transit gear, shipped
                securely nationwide across Nigeria. Engineered specifically for high-amplitude
                voltage fluctuations and environmental stresses of the national grid.
              </p>

              {/* Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                <div className="p-4 bg-zinc-50 border border-zinc-200/80 rounded-sm">
                  <div className="flex items-center justify-between text-zinc-500 mb-1">
                    <span className="font-mono text-[10px] uppercase font-bold">
                      Logistical Range
                    </span>
                    <Truck className="w-4 h-4 text-brand-primary" />
                  </div>
                  <div className="font-headline text-2xl font-bold text-brand-text">
                    36 States + FCT
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">
                    Full Interstate Transit Reach
                  </span>
                </div>

                <div className="p-4 bg-zinc-50 border border-zinc-200/80 rounded-sm">
                  <div className="flex items-center justify-between text-zinc-500 mb-1">
                    <span className="font-mono text-[10px] uppercase font-bold">
                      Cargo Protection
                    </span>
                    <ShieldCheck className="w-4 h-4 text-brand-primary" />
                  </div>
                  <div className="font-headline text-2xl font-bold text-brand-text">
                    100% Insured
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">
                    Waybilled Escrow Coverage
                  </span>
                </div>

                <div className="p-4 bg-zinc-50 border border-zinc-200/80 rounded-sm">
                  <div className="flex items-center justify-between text-zinc-500 mb-1">
                    <span className="font-mono text-[10px] uppercase font-bold">
                      Grid Tolerance
                    </span>
                    <Zap className="w-4 h-4 text-brand-primary" />
                  </div>
                  <div className="font-headline text-2xl font-bold text-brand-text">
                    85V – 275V
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">
                    High Surge Resistance Range
                  </span>
                </div>
              </div>
            </div>

            {/* Right Depot Status Panel */}
            <div className="lg:col-span-4 bg-zinc-50 p-6 border border-brand-border rounded-sm flex flex-col gap-4 shadow-subtle">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200">
                <span className="font-mono text-xs uppercase font-bold text-zinc-600">
                  HARDWARE LOGISTICS DISPATCH
                </span>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold uppercase rounded">
                  ACTIVE DEPOT
                </span>
              </div>

              <div className="relative w-full h-44 bg-zinc-900 rounded-sm overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80"
                  alt="Industrial power testing laboratory and dispatch bench in Lagos"
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover opacity-80"
                />
                <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-1 rounded text-[10px] font-mono text-white">
                  DEPOT UNIT #4 — IKEJA LAGOS
                </div>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-500">Daily Hub Departure:</span>
                  <span className="font-semibold text-zinc-800">14:00 Daily Freight</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-500">Nationwide Average ETA:</span>
                  <span className="font-semibold text-zinc-800">48 – 72 Hours Guaranteed</span>
                </div>
                <div className="flex justify-between items-center text-red-700">
                  <span>Dispatch Mandate:</span>
                  <span className="font-bold uppercase">Crated Supply Only</span>
                </div>
              </div>

              <a
                href="#hardware-requisition-form"
                className="w-full py-2.5 px-4 bg-zinc-800 hover:bg-black text-white font-headline text-xs font-semibold uppercase tracking-wider text-center rounded-sm transition-colors mt-2"
              >
                Go to Requisition Form
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HARDWARE SPECIFICATION CATALOGUE (7 CATEGORIES) */}
      <section className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-primary font-bold mb-2">
                <span className="w-2 h-2 bg-brand-primary rounded-full"></span>
                <span>TIER-1 POWER SPECIFICATION CATALOGUE</span>
              </div>
              <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-brand-text">
                Build-on-Request Hardware Classes
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase bg-white px-3 py-1.5 rounded border border-zinc-200 text-zinc-600 font-semibold">
                7 SPEC CLASSES RECORDED
              </span>
            </div>
          </div>

          {/* 7 Products Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POWER_PRODUCTS.map((prod) => (
              <PowerProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. GUIDED POWER REQUISITION DESK */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <PowerRequisitionForm />
        </div>
      </section>
    </div>
  );
}
