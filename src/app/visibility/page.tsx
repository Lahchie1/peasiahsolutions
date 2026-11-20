import React from "react";
import Link from "next/link";
import { VISIBILITY_PACKAGES } from "@/lib/data";
import PackageCard from "@/components/PackageCard";
import VisibilityEnquiryForm from "@/components/VisibilityEnquiryForm";
import {
  ShieldCheck,
  Check,
  Clock,
  ArrowRight,
  Sparkles,
  Layers,
  Smartphone,
  Zap,
  TrendingUp,
} from "lucide-react";

export const metadata = {
  title: "Visibility Solutions — Packages & Pricing",
  description:
    "Brand Identity, Strategy & High-Conversion Web Presence for Nigerian businesses. Core Package ₦120,000, Growth Package ₦180,000–₦220,000.",
};

export default function VisibilityPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Top Specification Beacon */}
      <section className="w-full bg-[#16181B] text-zinc-300 py-2.5 px-4 sm:px-6 lg:px-8 border-b border-[#25282C] text-xs font-mono">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
            <span className="text-white font-bold uppercase tracking-wider">
              PRIMARY DIVISION: BRAND ARCHITECTURE &amp; VISIBILITY
            </span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">SPEC REV: 2025.04</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>
              MIN. ENGAGEMENT FLOOR:{" "}
              <strong className="text-white">₦120,000 FLAT</strong>
            </span>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <span className="hidden sm:inline">NATIONWIDE ACCELERATION</span>
          </div>
        </div>
      </section>

      {/* Hero Header Area */}
      <section className="w-full bg-white border-b border-brand-border py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="px-2.5 py-1 bg-zinc-100 text-zinc-800 font-mono text-xs uppercase tracking-wider font-semibold border border-zinc-200">
              COMMERCIAL SPECIFICATION
            </span>
            <span className="px-2.5 py-1 bg-brand-primary text-white font-mono text-xs uppercase tracking-wider font-bold">
              PRIMARY SERVICE OFFER
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <h1 className="font-headline text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-brand-text leading-[1.05]">
                Visibility Solutions
              </h1>
              <p className="text-base sm:text-xl text-zinc-600 max-w-2xl leading-relaxed">
                Turn your business into an authoritative brand that commands
                institutional trust and wins high-value corporate contracts across
                Nigeria. Engineered with zero bloat, native WhatsApp routing, and
                contract-locked scope.
              </p>
            </div>

            <div className="lg:col-span-4 bg-zinc-50 border border-brand-border p-6 rounded-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase font-bold text-zinc-500">
                  FIXED CONTRACT BASELINE
                </span>
                <span className="px-2 py-0.5 bg-brand-primary text-white font-mono text-[10px] font-bold uppercase rounded">
                  VERIFIED
                </span>
              </div>
              <div>
                <div className="font-headline text-3xl font-bold text-brand-primary">
                  ₦120,000
                </div>
                <span className="text-xs font-mono text-zinc-500 uppercase">
                  FLAT ONBOARDING RATE
                </span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Zero ambiguity milestone delivery. Every project is governed by strict
                scope definitions and clear completion SLAs.
              </p>
              <a
                href="#packages"
                className="w-full py-3 px-4 bg-brand-primary hover:bg-brand-primary-dark text-white font-headline text-xs font-semibold uppercase tracking-wider text-center rounded-sm transition-colors shadow-sm"
              >
                Review Package Specifications
              </a>
            </div>
          </div>

          {/* Metric Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-zinc-50 border border-zinc-200/80 rounded-sm">
              <div className="flex items-center justify-between mb-2">
                <Smartphone className="w-5 h-5 text-brand-primary" />
                <span className="font-mono text-[10px] text-zinc-400 uppercase font-bold">
                  01 / MOBILE
                </span>
              </div>
              <div className="font-headline text-lg font-bold text-brand-text">
                100% Mobile Optimized
              </div>
              <p className="text-xs text-zinc-600 mt-1">
                Built specifically for 3G/4G bandwidth constraints across Nigerian carriers.
              </p>
            </div>

            <div className="p-5 bg-zinc-50 border border-zinc-200/80 rounded-sm">
              <div className="flex items-center justify-between mb-2">
                <Zap className="w-5 h-5 text-brand-primary" />
                <span className="font-mono text-[10px] text-zinc-400 uppercase font-bold">
                  02 / VELOCITY
                </span>
              </div>
              <div className="font-headline text-lg font-bold text-brand-text">
                &lt; 1.8s Fast Load Time
              </div>
              <p className="text-xs text-zinc-600 mt-1">
                Zero-bloat architecture guaranteeing instant mobile rendering in Lagos, Abuja & PH.
              </p>
            </div>

            <div className="p-5 bg-zinc-50 border border-zinc-200/80 rounded-sm">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <span className="font-mono text-[10px] text-zinc-400 uppercase font-bold">
                  03 / CONVERSION
                </span>
              </div>
              <div className="font-headline text-lg font-bold text-brand-text">
                Direct WhatsApp Engine
              </div>
              <p className="text-xs text-zinc-600 mt-1">
                Zero-friction buyer conversion hooks eliminating drop-off and booking friction.
              </p>
            </div>

            <div className="p-5 bg-zinc-50 border border-zinc-200/80 rounded-sm">
              <div className="flex items-center justify-between mb-2">
                <ShieldCheck className="w-5 h-5 text-brand-primary" />
                <span className="font-mono text-[10px] text-zinc-400 uppercase font-bold">
                  04 / TRANSPARENCY
                </span>
              </div>
              <div className="font-headline text-lg font-bold text-brand-text">
                ₦120,000+ Fixed Floor
              </div>
              <p className="text-xs text-zinc-600 mt-1">
                Detailed scope containment shielding your operational budget from arbitrary revisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Locked Package Comparison Cards */}
      <section
        id="packages"
        className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-primary font-bold mb-2">
                <span className="w-2 h-2 bg-brand-primary rounded-full"></span>
                <span>STANDARDIZED ENGAGEMENT LEDGER</span>
              </div>
              <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-brand-text">
                Locked Package Comparison
              </h2>
            </div>
            <p className="text-sm text-zinc-600 max-w-md leading-relaxed">
              Standardized corporate visibility systems designed for serious Nigerian
              business owners. Every single milestone is contract-locked.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {VISIBILITY_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Technical Feature Matrix Ledger */}
      <section className="w-full bg-white py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="font-mono text-xs uppercase tracking-wider text-brand-primary font-bold block mb-1">
              TECHNICAL DISSECTION
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl uppercase font-bold tracking-tight text-brand-text">
              Detailed Feature Comparison Matrix
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Direct structural ledger comparing system deliverables, architectural capabilities, and service levels.
            </p>
          </div>

          <div className="w-full overflow-x-auto border border-brand-border rounded-sm">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="bg-zinc-100 text-zinc-800 uppercase tracking-wider border-b border-zinc-200">
                  <th className="p-4 w-2/5 font-bold">Capability / Specification</th>
                  <th className="p-4 w-3/10 font-bold bg-zinc-200/60">
                    Visibility Core (₦120,000)
                  </th>
                  <th className="p-4 w-3/10 font-bold bg-brand-primary text-white">
                    Visibility Growth (₦180,000–₦220,000)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-zinc-700">
                <tr className="hover:bg-zinc-50">
                  <td className="p-4 font-bold text-zinc-900 uppercase">
                    Web Asset Architecture
                  </td>
                  <td className="p-4 bg-zinc-50/50">1 Unified Conversion Landing Page</td>
                  <td className="p-4 bg-brand-primary-pale/40 font-semibold text-brand-primary">
                    Multi-Section Platform (Up to 6 Distinct Pages)
                  </td>
                </tr>
                <tr className="hover:bg-zinc-50">
                  <td className="p-4 font-bold text-zinc-900 uppercase">
                    Telemetry &amp; Conversion Analytics
                  </td>
                  <td className="p-4 bg-zinc-50/50">Basic Google Tag Verification</td>
                  <td className="p-4 bg-brand-primary-pale/40 font-semibold text-brand-primary">
                    Meta Pixel + GA4 Custom Event Funnel Tracking
                  </td>
                </tr>
                <tr className="hover:bg-zinc-50">
                  <td className="p-4 font-bold text-zinc-900 uppercase">
                    WhatsApp Lead Engine
                  </td>
                  <td className="p-4 bg-zinc-50/50">Single Universal WhatsApp Link</td>
                  <td className="p-4 bg-brand-primary-pale/40 font-semibold text-brand-primary">
                    Multi-Department Smart Routing Engine
                  </td>
                </tr>
                <tr className="hover:bg-zinc-50">
                  <td className="p-4 font-bold text-zinc-900 uppercase">
                    Brand Stationery Kit
                  </td>
                  <td className="p-4 bg-zinc-50/50">Digital Logo Marks + Color Tokens</td>
                  <td className="p-4 bg-brand-primary-pale/40 font-semibold text-brand-primary">
                    Print Letterhead PDF, Invoice Layout, Pitch Deck
                  </td>
                </tr>
                <tr className="hover:bg-zinc-50">
                  <td className="p-4 font-bold text-zinc-900 uppercase">
                    Engineering Turnaround Time
                  </td>
                  <td className="p-4 bg-zinc-50/50 font-bold text-zinc-900">
                    7 to 10 Working Days
                  </td>
                  <td className="p-4 bg-brand-primary-pale/40 font-bold text-brand-primary">
                    14 to 21 Working Days
                  </td>
                </tr>
                <tr className="hover:bg-zinc-50">
                  <td className="p-4 font-bold text-zinc-900 uppercase">
                    Domain &amp; SSL Implementation
                  </td>
                  <td className="p-4 bg-zinc-50/50">Peasiah Deployment Assistance</td>
                  <td className="p-4 bg-brand-primary-pale/40 font-semibold text-brand-primary">
                    Full DNS Configuration, Cloudflare &amp; SSL Lock
                  </td>
                </tr>
                <tr className="hover:bg-zinc-50">
                  <td className="p-4 font-bold text-zinc-900 uppercase">
                    Post-Deployment SLA Window
                  </td>
                  <td className="p-4 bg-zinc-50/50">7-Day Critical Bug Fixes</td>
                  <td className="p-4 bg-brand-primary-pale/40 font-semibold text-brand-primary">
                    30-Day Comprehensive Maintenance &amp; Tuning
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* The 4-Step Engineering Protocol */}
      <section className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-wider text-brand-primary font-bold block mb-1">
              ARCHITECTURAL ROADMAP
            </span>
            <h2 className="font-headline text-3xl uppercase font-bold tracking-tight text-brand-text">
              The 4-Step Engineering Protocol
            </h2>
            <p className="text-sm text-zinc-600 mt-1 max-w-xl">
              No ambiguous revisions or open-ended development loops. We execute visibility
              deployments using a phased construction framework with signed milestone approvals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-white border border-brand-border rounded-sm flex flex-col justify-between shadow-subtle">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-headline text-3xl font-bold text-brand-primary">
                    01
                  </span>
                  <span className="px-2 py-0.5 bg-zinc-100 text-zinc-600 font-mono text-[10px] font-bold uppercase rounded">
                    STAGE 1
                  </span>
                </div>
                <h3 className="font-headline text-base uppercase font-bold text-brand-text mb-2">
                  Discovery &amp; Positioning Audit
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  In-depth extraction of your service differentiation, target commercial buyer
                  persona, competitor gaps, and core value proposition.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-zinc-100 text-[10px] font-mono text-brand-primary font-bold uppercase">
                DELIVERABLE: STRATEGIC BRIEF
              </div>
            </div>

            <div className="p-6 bg-white border border-brand-border rounded-sm flex flex-col justify-between shadow-subtle">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-headline text-3xl font-bold text-brand-primary">
                    02
                  </span>
                  <span className="px-2 py-0.5 bg-zinc-100 text-zinc-600 font-mono text-[10px] font-bold uppercase rounded">
                    STAGE 2
                  </span>
                </div>
                <h3 className="font-headline text-base uppercase font-bold text-brand-text mb-2">
                  Identity &amp; Architecture Design
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Drafting high-contrast visual tokens, authoritative corporate logo marks,
                  interface wireframes, and mobile typographic hierarchies.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-zinc-100 text-[10px] font-mono text-brand-primary font-bold uppercase">
                DELIVERABLE: BRAND TOKENS &amp; MOCKS
              </div>
            </div>

            <div className="p-6 bg-white border border-brand-border rounded-sm flex flex-col justify-between shadow-subtle">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-headline text-3xl font-bold text-brand-primary">
                    03
                  </span>
                  <span className="px-2 py-0.5 bg-zinc-100 text-zinc-600 font-mono text-[10px] font-bold uppercase rounded">
                    STAGE 3
                  </span>
                </div>
                <h3 className="font-headline text-base uppercase font-bold text-brand-text mb-2">
                  Development &amp; Integration
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  High-speed, zero-bloat web compilation, WhatsApp router scripting, analytics
                  event triggering, and mobile CDN deployment.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-zinc-100 text-[10px] font-mono text-brand-primary font-bold uppercase">
                DELIVERABLE: PRIVATE STAGING PREVIEW
              </div>
            </div>

            <div className="p-6 bg-white border border-brand-border rounded-sm flex flex-col justify-between shadow-subtle">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-headline text-3xl font-bold text-brand-primary">
                    04
                  </span>
                  <span className="px-2 py-0.5 bg-zinc-100 text-zinc-600 font-mono text-[10px] font-bold uppercase rounded">
                    STAGE 4
                  </span>
                </div>
                <h3 className="font-headline text-base uppercase font-bold text-brand-text mb-2">
                  Handover &amp; Lead Tracking
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Live DNS switch, verification of Meta Pixel &amp; Google Tag ingestion, client staff
                  walk-through, and final vector asset transmission.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-zinc-100 text-[10px] font-mono text-brand-primary font-bold uppercase">
                DELIVERABLE: DNS LOCK &amp; MASTER ASSETS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Onboarding Intake Desk */}
      <section id="intake-desk" className="w-full bg-white py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <VisibilityEnquiryForm />
        </div>
      </section>
    </div>
  );
}
