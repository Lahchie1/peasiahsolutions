import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PROTOCOL_STEPS } from "@/lib/data";
import {
  ShieldCheck,
  Check,
  MapPin,
  Clock,
  ArrowRight,
  Layers,
  Zap,
  Lock,
  MessageSquare,
  AlertOctagon,
  FileText,
} from "lucide-react";

export const metadata = {
  title: "About Us — Corporate Doctrine & Engineering Grounding",
  description:
    "Peasiah Solutions eliminates informal freelancing and gray-market hardware supply, providing structured brand presence and certified power hardware across Nigeria.",
};

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Top Ledger Status Bar */}
      <section className="w-full bg-[#16181B] text-zinc-300 py-2.5 px-4 sm:px-6 lg:px-8 border-b border-[#25282C] text-xs font-mono">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
            <span className="text-white font-bold uppercase tracking-wider">
              INSTITUTIONAL DOSSIER // REF: PEAS-CORP-2025
            </span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">OPERATING JURISDICTION: NIGERIA</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>DISPATCH CORRIDORS: IKEJA / LEKKI, LAGOS</span>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <span className="text-emerald-400 font-semibold">RC VERIFIED</span>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="w-full bg-white border-b border-brand-border py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-primary font-bold">
                <span className="w-2 h-2 bg-brand-primary rounded-full"></span>
                <span>OPERATIONAL DOCTRINE &amp; INSTITUTIONAL OVERVIEW</span>
              </div>
              <h1 className="font-headline text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-brand-text leading-[1.05]">
                Built on Precision.
                <br />
                <span className="text-brand-primary">Grounded in Integrity.</span>
              </h1>
              <p className="text-base sm:text-xl text-zinc-600 max-w-2xl leading-relaxed">
                We eliminate the chaos of unreliable freelancing and vague hardware supply,
                delivering unambiguous outcomes for ambitious Nigerian enterprises.
              </p>
            </div>

            {/* Metrics Sidebar */}
            <div className="lg:col-span-4 bg-zinc-50 border border-brand-border p-6 rounded-sm flex flex-col gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-bold block mb-1">
                INSTITUTIONAL METRICS
              </span>
              <div className="space-y-2 text-xs font-mono">
                <div className="p-3 bg-white rounded border border-zinc-200 flex items-center justify-between">
                  <span className="text-zinc-500">Nationwide Reach:</span>
                  <span className="font-bold text-zinc-900 text-sm">36 States + FCT</span>
                </div>
                <div className="p-3 bg-white rounded border border-zinc-200 flex items-center justify-between">
                  <span className="text-zinc-500">Visibility Baseline:</span>
                  <span className="font-bold text-brand-primary text-sm">₦120,000 Flat</span>
                </div>
                <div className="p-3 bg-white rounded border border-zinc-200 flex items-center justify-between">
                  <span className="text-zinc-500">Legal Corporate Entity:</span>
                  <span className="font-bold text-zinc-900">RC Registered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Tech Headquarters & Facility Showcase */}
      <section className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-brand-border bg-white rounded-sm overflow-hidden shadow-subtle">
            <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] bg-zinc-900">
              <Image
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
                alt="Peasiah Solutions modern headquarters and engineering workstation in Lagos"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-sm p-3.5 rounded text-xs font-mono text-white flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>LAGOS CENTRAL COMMAND &amp; DISPATCH CONTROL</span>
                </span>
                <span className="text-zinc-400 hidden sm:inline">
                  LAT: 6.5244° N / LON: 3.3792° E
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-zinc-50 border-t lg:border-t-0 lg:border-l border-zinc-200">
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-zinc-200 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 font-bold">
                    FACILITY LEDGER
                  </span>
                  <span className="font-mono text-[10px] uppercase font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    STATUS: ACTIVE
                  </span>
                </div>
                <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-brand-text mb-3">
                  Institutional Grounding
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                  Peasiah operates with structured institutional discipline. We reject the
                  fragmented informality prevalent in local web agencies and unverified
                  gray-market power trading. Every engagement operates under standard
                  corporate governance.
                </p>

                <div className="space-y-2 text-xs font-mono divide-y divide-zinc-200/80">
                  <div className="flex justify-between py-1.5">
                    <span className="text-zinc-500">Corporate Structure:</span>
                    <span className="font-semibold text-zinc-900">RC Registered Enterprise</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-zinc-500">QA Testing Protocol:</span>
                    <span className="font-semibold text-zinc-900">Dual Bench-Check on Staging</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-zinc-500">Freight Integrity:</span>
                    <span className="font-semibold text-zinc-900">Insured Waybill Registry</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-zinc-500">Client Transparency:</span>
                    <span className="font-semibold text-zinc-900">Itemized Commercial SLA</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-200">
                <a
                  href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20am%20requesting%20institutional%20verification."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-brand-text hover:bg-black text-white font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-between rounded-sm transition-colors"
                >
                  <span>Connect with Verification Desk</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Focus: The Two Pillars */}
      <section className="w-full bg-white py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-wider text-brand-primary font-bold block mb-1">
              STRATEGIC ARCHITECTURE
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-brand-text">
              Our Two Distinct Pillars
            </h2>
            <p className="text-sm text-zinc-600 mt-1 max-w-xl">
              By specializing strictly in digital visibility systems and pure hardware
              procurement, we eliminate cross-discipline dilution and maintain institutional
              precision.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Pillar 01: Digital Visibility */}
            <div className="p-8 bg-zinc-50 border border-brand-border rounded-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-200 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-brand-primary font-bold">
                    PILLAR 01 // DIGITAL SYSTEMS (PRIMARY)
                  </span>
                  <span className="font-headline text-2xl font-bold text-zinc-400">01</span>
                </div>
                <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-brand-text mb-3">
                  Visibility Architecture
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                  Nigerian businesses consistently lose high-value mandates by looking informal
                  online. We engineer corporate-grade digital dignity and deterministic lead
                  pipelines starting at a flat ₦120,000 baseline.
                </p>

                <div className="space-y-3 bg-white p-5 rounded border border-zinc-200 text-xs text-zinc-700">
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5 stroke-[3]" />
                    <span>
                      <strong>Zero Freelance Creep:</strong> Fixed schedules, bound scope,
                      guaranteed delivery dates.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5 stroke-[3]" />
                    <span>
                      <strong>Native Conversion Mechanics:</strong> Integrated Direct WhatsApp
                      pipelines for Nigerian buyer habits.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5 stroke-[3]" />
                    <span>
                      <strong>Nigerian Bandwidth Speed:</strong> Sub-1.8s load times engineered
                      for 3G/4G local conditions.
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-200">
                <Link
                  href="/visibility"
                  className="w-full py-3 px-4 bg-brand-primary hover:bg-brand-primary-dark text-white font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-between rounded-sm transition-colors shadow-sm"
                >
                  <span>Explore Visibility Packages</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Pillar 02: Hardware Power Supply */}
            <div className="p-8 bg-zinc-50 border border-brand-border rounded-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-200 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-600 font-bold">
                    PILLAR 02 // PHYSICAL GRID (SECONDARY)
                  </span>
                  <span className="font-headline text-2xl font-bold text-zinc-400">02</span>
                </div>
                <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-brand-text mb-3">
                  Disciplined Power Supply
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                  Unaccredited technicians routinely overpromise on erratic installation jobs.
                  Peasiah takes the honest, disciplined route: we source, bench-test, and freight
                  certified hardware with zero false promises.
                </p>

                {/* Boundary Alert Box */}
                <div className="bg-red-50/80 border-l-4 border-red-700 p-4 rounded text-xs text-red-950 mb-6">
                  <div className="flex items-center gap-1.5 font-mono uppercase font-bold text-red-900 mb-1">
                    <AlertOctagon className="w-3.5 h-3.5 text-red-700" />
                    <span>SACRED BOUNDARY: SUPPLY ONLY</span>
                  </div>
                  <p className="leading-snug">
                    We do NOT do on-site installation or impromptu roof solar mounting. We
                    deliver pure sine wave inverters, Tier-1 lithium cells, and solar units in
                    factory crating with verified test logs.
                  </p>
                </div>

                <div className="space-y-2 text-xs font-mono text-zinc-700">
                  <div className="flex justify-between py-1 border-b border-zinc-200">
                    <span className="text-zinc-500">Core Inventory:</span>
                    <span className="font-semibold">Grade-A LiFePO4 &amp; Pure Sine Wave</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-zinc-500">Logistics Route:</span>
                    <span className="font-semibold">Bench-Tested Dispatch to 36 States + FCT</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-200">
                <Link
                  href="/power"
                  className="w-full py-3 px-4 bg-zinc-800 hover:bg-black text-white font-headline text-xs font-semibold uppercase tracking-wider flex items-center justify-between rounded-sm transition-colors"
                >
                  <span>Review Power Logistics</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Peasiah Protocol (3-Step Progression) */}
      <section className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-brand-primary font-bold block mb-1">
                STANDARD OPERATING PROCEDURE
              </span>
              <h2 className="font-headline text-3xl uppercase font-bold tracking-tight text-brand-text">
                The Peasiah Protocol
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-500 uppercase bg-white px-3 py-1.5 rounded border border-zinc-200">
              GOVERNANCE SPECIFICATION: V3.4
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROTOCOL_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="p-8 bg-white border border-brand-border rounded-sm flex flex-col justify-between shadow-subtle"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold uppercase text-brand-primary bg-brand-primary-pale px-2.5 py-1 rounded">
                      PHASE {step.step}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">SOP</span>
                  </div>
                  <h3 className="font-headline text-xl uppercase font-bold text-brand-text mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-100 text-xs font-mono text-zinc-500 font-semibold">
                  {step.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Block */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 border-2 border-brand-primary rounded-sm flex flex-col lg:flex-row items-center justify-between gap-8 bg-brand-primary-pale/30">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-wider text-brand-primary font-bold">
                READY TO ENGAGE?
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl uppercase font-bold tracking-tight text-brand-text">
                Work with us today.
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Choose unambiguous deliverables over uncertainty. Join Nigerian institutional
                directors, consultants, and commercial operators who rely on Peasiah Solutions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
              <Link
                href="/contact"
                className="py-3.5 px-6 bg-brand-primary hover:bg-brand-primary-dark text-white font-headline text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors shadow-sm text-center"
              >
                Start An Engagement
              </Link>
              <a
                href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20would%20like%20to%20connect%20regarding%20an%20engagement."
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-headline text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors shadow-sm text-center"
              >
                WhatsApp Direct (08066726631)
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
