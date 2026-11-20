import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  TrendingUp,
  Zap,
  Layers,
  MessageSquare,
  AlertOctagon,
  Truck,
  Check,
} from "lucide-react";
import ServiceBoundaryNotice from "@/components/ServiceBoundaryNotice";

export const metadata = {
  title: "Peasiah Solutions — Be Seen. Stay Powered.",
  description:
    "Visibility Solutions (Brand, design & web presence) starting at ₦120,000, and Power Solutions (Build-on-demand hardware supply & crated shipping).",
};

export default function HomePage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. HERO SECTION: Architectural Dual-Pathway Display */}
      <section className="relative w-full bg-white border-b border-brand-border overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F0F2F5_1px,transparent_1px),linear-gradient(to_bottom,#F0F2F5_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-60"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="flex flex-col gap-6">
            {/* Telemetry Header Badge */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-secondary">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-100 text-zinc-800 rounded-sm font-semibold border border-zinc-200">
                <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-pulse"></span>
                SYS REF: PEA-NG-2025-ARCH
              </span>
              <span className="text-zinc-300">/</span>
              <span className="text-brand-primary font-bold">
                NIGERIA&apos;S DEDICATED DUAL-PATHWAY GROWTH PARTNER
              </span>
              <span className="text-zinc-300 hidden sm:inline">/</span>
              <span className="hidden sm:inline">LAGOS DISPATCH HUB</span>
            </div>

            {/* Master Hero Display Headline */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-2">
              <div className="lg:col-span-8 flex flex-col gap-4">
                <h1 className="font-headline text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-brand-text leading-[1.05]">
                  BE SEEN.
                  <br />
                  <span className="text-brand-primary">STAY POWERED.</span>
                </h1>
                <p className="text-base sm:text-xl text-zinc-600 max-w-2xl leading-relaxed">
                  Precision digital brand presence that wins high-value clients, backed
                  by enterprise-grade build-on-demand power systems engineered for
                  Nigerian business resilience.
                </p>
              </div>

              {/* Direct CTAs */}
              <div className="lg:col-span-4 flex flex-col gap-3">
                <Link
                  href="/visibility"
                  className="w-full h-13 py-3.5 px-5 bg-brand-primary hover:bg-brand-primary-dark text-white font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-between rounded-sm transition-colors shadow-sm"
                >
                  <span>Explore Visibility Architecture</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/power"
                  className="w-full h-13 py-3.5 px-5 bg-zinc-100 hover:bg-zinc-200 text-brand-text font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-between rounded-sm border border-zinc-200 transition-colors"
                >
                  <span className="flex items-center gap-1.5">
                    <span>Review Power Products</span>
                    <span className="text-[10px] font-mono text-zinc-500 font-normal">
                      (Supply Only)
                    </span>
                  </span>
                  <Zap className="w-4 h-4 text-brand-secondary" />
                </Link>

                <div className="flex items-center justify-between px-1 text-[11px] font-mono text-zinc-500 pt-1">
                  <span>FIXED SCOPE &amp; SLA</span>
                  <span>•</span>
                  <span>RC VERIFIED</span>
                  <span>•</span>
                  <a
                    href="https://wa.me/2348066726631"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-semibold hover:underline"
                  >
                    WHATSAPP DIRECT
                  </a>
                </div>
              </div>
            </div>

            {/* Spec Ticker: Architectural 3-Block Metric Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-brand-border bg-white mt-8 shadow-subtle divide-y md:divide-y-0 md:divide-x divide-brand-border">
              <div className="p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between text-zinc-500 mb-2">
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Transparent Entry Rate
                  </span>
                  <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                </div>
                <div className="font-headline text-3xl sm:text-4xl font-bold text-brand-text">
                  ₦120,000
                </div>
                <p className="text-xs text-zinc-600 mt-1">
                  Standardized visibility floor with deterministic delivery timeline.
                </p>
              </div>

              <div className="p-6 flex flex-col justify-between bg-zinc-50/70">
                <div className="flex items-center justify-between text-zinc-500 mb-2">
                  <span className="font-mono text-xs uppercase tracking-wider">
                    National Reach
                  </span>
                  <Truck className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="font-headline text-3xl sm:text-4xl font-bold text-brand-text">
                  36 States + FCT
                </div>
                <p className="text-xs text-zinc-600 mt-1">
                  Logistics hubs operating via Ikeja Central and Lekki corridor express lines.
                </p>
              </div>

              <div className="p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between text-zinc-500 mb-2">
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Direct Advisory Desk
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                </div>
                <div className="font-headline text-3xl sm:text-4xl font-bold text-brand-text">
                  &lt; 15 Mins
                </div>
                <p className="text-xs text-zinc-600 mt-1">
                  Instant scope qualification via WhatsApp engineering lead (08066726631).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL DUAL-PATHWAY SECTION (70% Visibility Dominance vs 30% Power Bounded) */}
      <section className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Indicator Bar */}
          <div className="flex items-center justify-between p-4 mb-8 bg-white border border-brand-border rounded-sm">
            <div className="flex items-center gap-2 font-mono text-xs uppercase text-zinc-600 font-bold">
              <span className="w-2.5 h-2.5 bg-brand-primary"></span>
              <span>
                DIVISION SPLIT // 01 BRAND VISIBILITY (70%) + 02 HARDWARE POWER (30%)
              </span>
            </div>
            <span className="font-mono text-xs text-zinc-400 uppercase hidden sm:inline">
              DUAL RESILIENCE MATRIX
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* FLAGSHIP PATHWAY 01: VISIBILITY ARCHITECTURE (70% Dominance, lg:col-span-8) */}
            <div className="lg:col-span-8 flex flex-col bg-white p-6 sm:p-10 border border-brand-border shadow-subtle justify-between rounded-sm">
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-brand-primary text-white font-mono text-xs uppercase font-bold rounded-sm">
                      PATHWAY 01
                    </span>
                    <span className="font-mono text-xs text-brand-secondary uppercase tracking-wider font-semibold">
                      DIGITAL INFRASTRUCTURE (PRIMARY OFFER)
                    </span>
                  </div>
                  <span className="font-mono text-xs px-2.5 py-1 bg-brand-primary-pale text-brand-primary uppercase font-bold rounded">
                    From ₦120,000 Flat Engagement
                  </span>
                </div>

                <div>
                  <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-brand-text">
                    Visibility Solutions
                  </h2>
                  <p className="font-headline text-lg sm:text-xl text-brand-primary font-semibold mt-1">
                    Brand Identity, Strategy &amp; High-Conversion Web Presence
                  </p>
                </div>

                {/* Studio Workspace Image */}
                <div className="relative w-full h-64 sm:h-80 bg-zinc-900 rounded-sm overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                    alt="Peasiah creative technology studio in Lagos designing high-conversion corporate web platforms"
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover opacity-85 hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 bg-black/75 p-3 rounded text-xs font-mono text-white flex items-center justify-between backdrop-blur-sm">
                    <span className="text-zinc-300">
                      DELIVERY SPRINT: 5 – 10 WORKING DAYS
                    </span>
                    <span className="text-emerald-400 font-bold uppercase">
                      GUARANTEED COMPLETION SLA
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  Moving Nigerian SMEs, consultancies, and commercial enterprises past
                  fragmented freelance chaos into structured, authoritative digital presence.
                  We build defensible market credibility through rigorous typography,
                  conversion-driven UI engineering, and direct WhatsApp sales channels.
                </p>

                {/* Deliverables Ledger */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-4 bg-zinc-50 border border-zinc-200/80 rounded-sm">
                    <div className="w-8 h-8 rounded bg-brand-primary-pale text-brand-primary flex items-center justify-center font-bold mb-2">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                    <h4 className="font-headline text-xs uppercase font-bold text-brand-text mb-1">
                      Corporate Identity
                    </h4>
                    <p className="text-xs text-zinc-600 leading-snug">
                      Master vector logo suite, color tokens, and corporate typography rules.
                    </p>
                  </div>

                  <div className="p-4 bg-zinc-50 border border-zinc-200/80 rounded-sm">
                    <div className="w-8 h-8 rounded bg-brand-primary-pale text-brand-primary flex items-center justify-center font-bold mb-2">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                    <h4 className="font-headline text-xs uppercase font-bold text-brand-text mb-1">
                      High-Speed Web Platform
                    </h4>
                    <p className="text-xs text-zinc-600 leading-snug">
                      Mobile-first architecture tailored for Nigerian 3G/4G bandwidth (sub-1.8s).
                    </p>
                  </div>

                  <div className="p-4 bg-zinc-50 border border-zinc-200/80 rounded-sm">
                    <div className="w-8 h-8 rounded bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-2">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <h4 className="font-headline text-xs uppercase font-bold text-brand-text mb-1">
                      WhatsApp Lead Engine
                    </h4>
                    <p className="text-xs text-zinc-600 leading-snug">
                      Zero-friction buyer hooks routing qualified leads directly into your phone.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  href="/visibility"
                  className="w-full sm:w-auto px-6 py-3.5 bg-brand-primary hover:bg-brand-primary-dark text-white font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 rounded-sm transition-colors shadow-sm"
                >
                  <span>Explore Visibility Packages &amp; Pricing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="font-mono text-xs text-zinc-500 uppercase">
                  CORE (₦120K) &amp; GROWTH (₦180K–₦220K)
                </span>
              </div>
            </div>

            {/* SECONDARY PATHWAY 02: POWER INFRASTRUCTURE (30% Scope, lg:col-span-4) */}
            <div className="lg:col-span-4 flex flex-col bg-white p-6 sm:p-8 border border-brand-border shadow-subtle justify-between rounded-sm">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-zinc-800 text-white font-mono text-[11px] uppercase font-bold rounded-sm">
                      PATHWAY 02
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider font-semibold">
                      HARDWARE (SECONDARY)
                    </span>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 bg-red-100 text-red-800 uppercase font-bold rounded border border-red-200">
                    SUPPLY ONLY
                  </span>
                </div>

                <div>
                  <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-brand-text">
                    Power Solutions
                  </h3>
                  <p className="text-xs font-mono text-brand-secondary mt-0.5">
                    Build-on-Demand Clean Energy &amp; Backup Hardware
                  </p>
                </div>

                {/* MANDATORY SERVICE BOUNDARY ALERT */}
                <div className="bg-red-50 border-l-4 border-red-700 p-4 rounded-sm flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-red-900 font-headline text-xs font-bold uppercase">
                    <AlertOctagon className="w-4 h-4 text-red-700 shrink-0" />
                    <span>Operational Boundary</span>
                  </div>
                  <p className="font-mono text-[11px] font-bold text-red-950 uppercase">
                    PRODUCT SUPPLY &amp; CRATED SHIPPING ONLY.
                  </p>
                  <p className="text-xs text-red-900 leading-snug">
                    We engineer and ship hardware nationwide. Internal site cabling, building
                    retrofitting, and on-site technician labor are strictly{" "}
                    <strong>NOT</strong> provided.
                  </p>
                </div>

                {/* Hardware Thumbnail */}
                <div className="relative w-full h-36 bg-zinc-900 rounded-sm overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80"
                    alt="Custom Grade A Lithium LiFePO4 battery pack assembly and pure sine inverters in Lagos"
                    fill
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover opacity-80"
                  />
                  <div className="absolute top-2 right-2 bg-black/80 text-white text-[9px] font-mono uppercase px-2 py-0.5 rounded">
                    BUILT TO SPEC
                  </div>
                </div>

                {/* Hardware Supply Specs Grid */}
                <div className="space-y-1.5 text-xs font-mono">
                  <span className="text-[10px] uppercase text-zinc-500 font-bold block">
                    SUPPLY LINE CLASSES:
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 text-zinc-700">
                    <div className="p-2 bg-zinc-50 border border-zinc-200/80 rounded-sm">
                      • Solar Generators
                    </div>
                    <div className="p-2 bg-zinc-50 border border-zinc-200/80 rounded-sm">
                      • LiFePO4 Packs
                    </div>
                    <div className="p-2 bg-zinc-50 border border-zinc-200/80 rounded-sm">
                      • Pure Sine Inverters
                    </div>
                    <div className="p-2 bg-zinc-50 border border-zinc-200/80 rounded-sm">
                      • Commute E-Bikes
                    </div>
                    <div className="p-2 bg-zinc-50 border border-zinc-200/80 rounded-sm col-span-2">
                      • Industrial Fans &amp; UPS / E-Bike Kits
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-zinc-200 flex flex-col gap-2">
                <Link
                  href="/power"
                  className="w-full py-3 px-4 bg-zinc-800 hover:bg-black text-white font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-between rounded-sm transition-colors"
                >
                  <span>View Power Products &amp; Inquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[10px] font-mono text-zinc-400 text-center uppercase">
                  INSURED FREIGHT TO ALL 36 STATES
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OPERATIONAL INTEGRITY / "Built for Nigerian Business Reality" */}
      <section className="w-full bg-white py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-primary font-bold mb-2">
                <span className="w-2 h-2 bg-brand-primary rounded-full"></span>
                <span>SYSTEM GUARANTEES &amp; INTEGRITY</span>
              </div>
              <h2 className="font-headline text-3xl sm:text-4xl uppercase font-bold tracking-tight text-brand-text">
                Built for Nigerian Business Reality
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed">
              Commercial resilience starts with eliminating ambiguity. We reject hidden
              agency fees, endless revisions without closure, and non-responsive suppliers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-zinc-50 border border-brand-border rounded-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-brand-primary-pale text-brand-primary flex items-center justify-center font-bold mb-4">
                  01
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-bold block mb-1">
                  Financial Certainty
                </span>
                <h3 className="font-headline text-xl uppercase font-bold text-brand-text mb-2">
                  Transparent ₦120,000 Floor
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Predictable, contractually locked budgets. Every deliverable is itemized
                  upfront before invoice transmission. Zero surprise variations or midway fee
                  renegotiations.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-200 text-xs font-mono text-brand-primary font-bold uppercase">
                100% FIXED MILESTONE PRICING
              </div>
            </div>

            <div className="p-8 bg-zinc-50 border border-brand-border rounded-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-brand-primary-pale text-brand-primary flex items-center justify-center font-bold mb-4">
                  02
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-bold block mb-1">
                  Operational Rigor
                </span>
                <h3 className="font-headline text-xl uppercase font-bold text-brand-text mb-2">
                  Strict SLA Turnaround
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Clear sprint milestones. If we commit to an 8-day turnaround for digital
                  rollout or 48-hour hardware dispatch, you track progress against verified
                  checkpoints.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-200 text-xs font-mono text-brand-primary font-bold uppercase">
                WRITTEN SLA WITH DATES
              </div>
            </div>

            <div className="p-8 bg-zinc-50 border border-brand-border rounded-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-4">
                  03
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-bold block mb-1">
                  Rapid Communication
                </span>
                <h3 className="font-headline text-xl uppercase font-bold text-brand-text mb-2">
                  WhatsApp Direct Advisory
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Immediate connection to operational leadership. No automated AI loop
                  dead-ends or unmonitored ticket queues. Instant spec checks and invoice dispatch
                  via 08066726631.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-200 text-xs font-mono text-emerald-700 font-bold uppercase">
                &lt; 15 MIN AVERAGE RESPONSE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LOGISTICS & NATIONWIDE FULFILLMENT */}
      <section className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-primary font-bold mb-2">
                  <span className="w-2 h-2 bg-brand-primary rounded-full"></span>
                  <span>NATIONAL FULFILLMENT NETWORK</span>
                </div>
                <h2 className="font-headline text-3xl sm:text-4xl uppercase font-bold tracking-tight text-brand-text">
                  Strategic Logistics &amp; Fast Dispatch
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 mt-2 leading-relaxed">
                  From our strategic assembly and design labs in Lagos (Ikeja &amp; Lekki corridor),
                  we service corporate operations, retail outlets, and remote industrial setups
                  across all 36 Nigerian states and Abuja FCT.
                </p>
              </div>

              {/* Delivery Timetable Spec Table */}
              <div className="border border-brand-border bg-white rounded-sm divide-y divide-zinc-200 text-xs font-mono">
                <div className="p-3.5 bg-zinc-100 flex items-center justify-between font-bold text-zinc-700 uppercase tracking-wider">
                  <span>Territory / Destination</span>
                  <span>Estimated Freight SLA</span>
                  <span className="hidden sm:inline">Protocol</span>
                </div>
                <div className="p-3.5 flex items-center justify-between">
                  <span className="font-semibold text-zinc-900">Lagos Metropolitan</span>
                  <span className="text-brand-primary font-bold">Same-Day / 24 Hours</span>
                  <span className="text-zinc-500 hidden sm:inline">Direct Courier</span>
                </div>
                <div className="p-3.5 flex items-center justify-between bg-zinc-50/50">
                  <span className="font-semibold text-zinc-900">South-West &amp; South-South</span>
                  <span className="text-brand-primary font-bold">24 – 48 Hours</span>
                  <span className="text-zinc-500 hidden sm:inline">Secured Road Freight</span>
                </div>
                <div className="p-3.5 flex items-center justify-between">
                  <span className="font-semibold text-zinc-900">North-Central (Abuja) &amp; East</span>
                  <span className="text-brand-primary font-bold">48 – 72 Hours</span>
                  <span className="text-zinc-500 hidden sm:inline">Express Crating</span>
                </div>
                <div className="p-3.5 flex items-center justify-between bg-zinc-50/50">
                  <span className="font-semibold text-zinc-900">North-West &amp; North-East Hubs</span>
                  <span className="text-brand-primary font-bold">72 – 96 Hours</span>
                  <span className="text-zinc-500 hidden sm:inline">Heavy Waybill Cargo</span>
                </div>
              </div>
            </div>

            {/* Map / Dispatch Simulation Panel */}
            <div className="lg:col-span-6 bg-white p-6 border border-brand-border rounded-sm shadow-subtle flex flex-col gap-4">
              <div className="relative w-full h-80 bg-zinc-900 rounded-sm overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1000&q=80"
                  alt="Peasiah logistics freight dispatch operations hub in Lagos"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                <div className="absolute top-4 left-4 bg-black/85 text-white p-3.5 rounded-sm max-w-xs border border-zinc-800 font-mono text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    OPERATIONAL HUB: LAGOS HQ
                  </div>
                  <p className="text-[11px] text-zinc-300 mt-1">
                    Dispatch corridors active via Ikeja Industrial Axis. Direct freight handoffs to GIG, DHL, and interstate motor lines.
                  </p>
                </div>

                <div className="absolute bottom-4 right-4 bg-white/95 px-3 py-1.5 rounded text-[11px] font-mono text-zinc-900 font-semibold shadow">
                  ALL 36 CORRIDORS OPEN
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>COORDINATES: 6.5244° N, 3.3792° E</span>
                <span className="text-brand-primary font-bold">100% CARGO TRANSIT COVERAGE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EXECUTIVE BOTTOM CTA CARD */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#121315] text-white p-8 sm:p-14 rounded-sm border border-[#25282C] shadow-elevated relative overflow-hidden">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex flex-col gap-3 max-w-2xl">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                  <span>DIRECT COMMERCIAL INTAKE ACTIVE</span>
                </div>
                <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl uppercase font-extrabold tracking-tight text-white leading-tight">
                  Ready to Accelerate Your Visibility or Secure Power Hardware?
                </h2>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                  Connect with an operations lead immediately. Confirm project specifications,
                  verify product availability, or receive a formal contract quotation within 15 minutes.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 min-w-[260px] shrink-0">
                <a
                  href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20want%20to%20discuss%20an%20engagement."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-6 bg-emerald-600 hover:bg-emerald-500 text-white font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 rounded-sm transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Direct (08066726631)</span>
                </a>

                <Link
                  href="/contact"
                  className="py-3.5 px-6 bg-white hover:bg-zinc-100 text-brand-text font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 rounded-sm transition-colors"
                >
                  <span>Submit Project Brief</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-500 uppercase">
              <span>RC VERIFIED NIGERIAN OPERATIONS</span>
              <span>•</span>
              <span>OFFICIAL CONTRACT INVOICING PROVIDED</span>
              <span>•</span>
              <span>MIN. VISIBILITY ENGAGEMENT: ₦120,000</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
