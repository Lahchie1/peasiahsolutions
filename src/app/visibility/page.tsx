import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { VISIBILITY_PACKAGES, VISIBILITY_SERVICES } from "@/lib/data";
import PackageCard from "@/components/PackageCard";
import {
  ShieldCheck,
  Check,
  Clock,
  ArrowRight,
  Layers,
  Smartphone,
  Zap,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Corporate Brand Identity, Web Development & Digital Marketing Agency in Lagos",
  description:
    "High-conversion brand identity, Next.js web & mobile app development, social media kits, motion graphics, and digital marketing in Lagos, Nigeria. Brand packages from ₦120,000.",
  alternates: {
    canonical: "https://peasiahsolutions.com.ng/visibility",
  },
  openGraph: {
    title:
      "Corporate Brand Identity, Web Development & Digital Marketing Agency in Lagos | Peasiah Solutions",
    description:
      "Structured brand identity, web & app development, and digital marketing packages built for ambitious Nigerian businesses.",
    url: "https://peasiahsolutions.com.ng/visibility",
  },
};

export default function VisibilityPage() {
  return (
    <div className="w-full flex flex-col">
      

      {/* Hero Header Area (Aligned with Landing Page Hero) */}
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
            Visibility <span className="text-[#3A6BC4]">Solutions</span>
          </h1>
          <p className="mt-6 text-base sm:text-xl text-zinc-200 font-light max-w-2xl leading-relaxed">
            Turn your business into an authoritative brand that commands institutional trust and
            wins high-value corporate contracts across Nigeria. Engineered with zero bloat, native
            WhatsApp routing, and contract-locked scope.
          </p>
          <div className="mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#packages"
              className="group w-full sm:w-auto justify-center px-6 py-3.5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all shadow-lg flex items-center gap-2"
            >
              <span>Review Package Specifications</span>
              <span className="inline-flex overflow-hidden">
                <ArrowRight className="w-3.5 h-3.5 icon-fly" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Visibility Service Divisions (5 Core Services from Landing Page) */}
      <div className="w-full bg-white py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 max-w-2xl mb-12 text-center sm:text-left items-center sm:items-start">
            <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-[#0F172A]">
              Visibility Service Divisions
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Five specialized disciplines engineered to position your enterprise with authority
              and measurable commercial reach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VISIBILITY_SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/visibility/${svc.slug}`}
                className="group flex flex-col justify-between bg-[#F8FAFC] hover:bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#1F4EAA] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="relative w-full h-44 bg-zinc-900 overflow-hidden">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      unoptimized={svc.image.endsWith(".gif")}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white font-bold">
                      {svc.number}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-headline text-lg font-bold uppercase text-[#0F172A] group-hover:text-[#1F4EAA] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {svc.summary}
                    </p>
                    <p className="mt-3 text-xs text-[#64748B] font-medium">
                      {svc.deliverables.join(" | ")}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-headline font-semibold uppercase tracking-wider text-[#1F4EAA]">
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Locked Package Comparison Cards */}
      <div
        id="packages"
        className="w-full bg-[#F8FAFC] py-16 sm:py-24 border-b border-[#E2E8F0] scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 max-w-2xl mb-12 text-center sm:text-left items-center sm:items-start">
            <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-[#0F172A]">
              Locked Package Comparison
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Standardized corporate visibility systems designed for serious Nigerian
              business owners. Every single milestone is contract-locked.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {VISIBILITY_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          {/* 4th Contact Visibility Option: Under ₦120,000 (Custom Scope) */}
          <div className="mt-8 bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#1F4EAA] text-[11px] font-mono font-bold uppercase tracking-wider">
                  Under ₦120,000
                </span>
                <span className="text-xs font-mono text-[#64748B] uppercase">
                  Custom Single-Service Scope
                </span>
              </div>
              <h3 className="font-headline text-xl font-bold text-[#0F172A]">
                Need an Individual Visibility Service?
              </h3>
              <p className="text-sm text-[#475569] mt-1 max-w-2xl">
                Request a focused standalone engagement—such as a standalone Logo &amp; Brand
                Identity, Social Media Asset Kit, or Motion Graphics sprint—tailored to budgets
                under ₦120,000.
              </p>
            </div>
            <Link
              href={{
                pathname: "/contact",
                query: { division: "visibility", budgetTier: "under-120k" },
              }}
              className="group shrink-0 h-11 px-6 rounded-lg bg-[#0F172A] hover:bg-black text-white font-headline text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <span>Request Custom Scope</span>
              <span className="inline-flex overflow-hidden">
                <ArrowRight className="w-3.5 h-3.5 icon-fly" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Detailed Feature Comparison Matrix (Elevated Dark Architecture) */}
      <div className="w-full bg-white py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-headline text-2xl sm:text-3xl uppercase font-bold tracking-tight text-[#0F172A]">
              Detailed Feature Comparison Matrix
            </h2>
            <p className="text-sm text-[#475569] mt-1.5">
              Side-by-side breakdown of deliverables and the practical business impact of each tier.
            </p>
          </div>

          {/* Mobile Comparison Cards (Zero Horizontal Drag) */}
          <div className="md:hidden space-y-4">
            {[
              {
                deliverable: "Brand Identity & Assets",
                core: "Primary Logo & Color Palette",
                growth: "Full Brand Kit, Style Guide & Social Templates",
                diffLead1: "Core",
                diffRest1: " gives you a clean mark to start; ",
                diffLead2: "Growth",
                diffRest2: " ensures every flyer, pitch, and post looks unified.",
              },
              {
                deliverable: "Website Architecture",
                core: "High-Converting Landing Page",
                growth: "Multi-Page Authority Website (Up to 5 Pages)",
                diffLead1: "Core",
                diffRest1: " puts your offer on one sharp page; ",
                diffLead2: "Growth",
                diffRest2: " gives each service its own dedicated SEO-ready page.",
              },
              {
                deliverable: "Lead Routing & Capture",
                core: "Direct WhatsApp Inquiry Button",
                growth: "WhatsApp + Structured Brief Form + Email Alerts",
                diffLead1: "Core",
                diffRest1: " sends chats straight to your phone; ",
                diffLead2: "Growth",
                diffRest2: " filters serious buyers with budget & scope fields before you reply.",
              },
              {
                deliverable: "Analytics & Retargeting",
                core: "Basic Page Indexing",
                growth: "Google Analytics 4 + Meta Pixel Tracking",
                diffLead1: "Core",
                diffRest1: " makes you searchable; ",
                diffLead2: "Growth",
                diffRest2: " lets you measure traffic and run retargeting ads to visitors.",
              },
              {
                deliverable: "Corporate Collateral",
                core: "Digital Business Card",
                growth: "Company Profile PDF, Letterhead & Invoice Template",
                diffLead1: "Core",
                diffRest1: " covers quick introductions; ",
                diffLead2: "Growth",
                diffRest2: " equips you with ready-to-send corporate documents to close B2B deals and invoices.",
              },
              {
                deliverable: "Domain & Security",
                core: "Peasiah Guided Deployment",
                growth: "Full DNS Setup, Cloudflare CDN & SSL Lock",
                diffLead1: "Core",
                diffRest1: " gives you step-by-step guidance to connect your domain; ",
                diffLead2: "Growth",
                diffRest2: " is 100% done-for-you with enterprise speed and security protection.",
              },
              {
                deliverable: "Delivery Timeline",
                core: "7–10 Working Days",
                growth: "14–21 Working Days",
                diffLead1: "Core",
                diffRest1: " gets your business online in under two weeks; ",
                diffLead2: "Growth",
                diffRest2: " takes an extra week or two for multi-page design, routing logic, and custom tracking.",
              },
              {
                deliverable: "Post-Launch Support",
                core: "7-Day Critical Bug Fixes",
                growth: "30-Day Maintenance & Performance Tuning",
                diffLead1: "Core",
                diffRest1: " covers emergency fixes during your first week live; ",
                diffLead2: "Growth",
                diffRest2: " gives you a full month of active speed, tracking, and conversion fine-tuning.",
              },
            ].map((row) => (
              <div
                key={row.deliverable}
                className="bg-[#0B0F19] text-zinc-200 rounded-2xl border border-white/10 p-5 shadow-lg space-y-3"
              >
                <div className="font-headline text-sm font-bold uppercase tracking-wide text-white border-b border-white/10 pb-2.5">
                  {row.deliverable}
                </div>
                <div className="grid grid-cols-1 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block mb-1">
                      Visibility Core (₦120,000 Flat)
                    </span>
                    <span className="text-zinc-200 font-medium">{row.core}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1F4EAA]/20 border border-[#1F4EAA]/40">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-blue-300 block mb-1">
                      Visibility Growth (₦350,000+)
                    </span>
                    <span className="text-white font-semibold flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#6CA0FF] shrink-0 mt-0.5" />
                      <span>{row.growth}</span>
                    </span>
                  </div>
                </div>
                <div className="pl-3 border-l-2 border-[#1F4EAA]/60 text-xs text-zinc-300 leading-relaxed">
                  <strong className="text-white font-semibold">{row.diffLead1}</strong>
                  {row.diffRest1}
                  <strong className="text-blue-300 font-semibold">{row.diffLead2}</strong>
                  {row.diffRest2}
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block w-full overflow-x-auto bg-[#0B0F19] text-zinc-200 rounded-2xl border border-white/10 shadow-2xl">
            <table className="w-full text-left text-sm min-w-[780px] border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="py-5 px-6 font-headline text-xs uppercase tracking-wider text-zinc-400 w-[18%] align-middle">
                    Deliverable
                  </th>
                  <th className="py-5 px-6 font-headline w-[20%] align-middle">
                    <span className="text-white text-sm font-bold block">Visibility Core</span>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-md bg-white/10 text-zinc-300 text-[11px] font-mono">
                      ₦120,000 Flat
                    </span>
                  </th>
                  <th className="py-5 px-6 font-headline w-[22%] align-middle bg-[#1F4EAA]/20 border-x border-[#1F4EAA]/30">
                    <span className="text-white text-sm font-bold block">Visibility Growth</span>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-md bg-[#1F4EAA] text-white text-[11px] font-mono">
                      ₦180,000–₦220,000
                    </span>
                  </th>
                  <th className="py-5 px-6 font-headline text-xs uppercase tracking-wider text-zinc-300 w-[40%] align-middle">
                    Practical Difference (What This Means for You)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {[
                  {
                    deliverable: "Web Architecture",
                    core: "1 High-Converting Landing Page",
                    growth: "Multi-Page Website (Up to 6 Custom Pages)",
                    diffLead1: "Core",
                    diffRest1: " puts everything on one scroll page for a single offer; ",
                    diffLead2: "Growth",
                    diffRest2:
                      " gives dedicated pages (Home, Services, About, Contact) to build deeper trust and rank on Google.",
                  },
                  {
                    deliverable: "Conversion Tracking",
                    core: "Basic Google Tag Setup",
                    growth: "Meta Pixel + GA4 Custom Funnel Tracking",
                    diffLead1: "Core",
                    diffRest1: " only confirms your site is live; ",
                    diffLead2: "Growth",
                    diffRest2:
                      " tracks which ads and buttons generate real leads so you don't waste money on Meta or Google Ads.",
                  },
                  {
                    deliverable: "WhatsApp Lead Engine",
                    core: "Single Universal WhatsApp Link",
                    growth: "Multi-Department Smart Routing Engine",
                    diffLead1: "Core",
                    diffRest1: " sends every inquiry to one general inbox; ",
                    diffLead2: "Growth",
                    diffRest2:
                      " automatically routes buyers to the right team (e.g., Sales, Support, or Dispatch).",
                  },
                  {
                    deliverable: "Brand Stationery Kit",
                    core: "Digital Logo Suite + Color Tokens",
                    growth: "Print Letterhead, Invoice Template & Pitch Deck",
                    diffLead1: "Core",
                    diffRest1: " covers your social media and web identity; ",
                    diffLead2: "Growth",
                    diffRest2:
                      " equips you with ready-to-send corporate documents to close B2B deals and invoices.",
                  },
                  {
                    deliverable: "Domain & Security",
                    core: "Peasiah Guided Deployment",
                    growth: "Full DNS Setup, Cloudflare CDN & SSL Lock",
                    diffLead1: "Core",
                    diffRest1: " gives you step-by-step guidance to connect your domain; ",
                    diffLead2: "Growth",
                    diffRest2:
                      " is 100% done-for-you with enterprise speed and security protection.",
                  },
                  {
                    deliverable: "Delivery Timeline",
                    core: "7–10 Working Days",
                    growth: "14–21 Working Days",
                    diffLead1: "Core",
                    diffRest1: " gets your business online in under two weeks; ",
                    diffLead2: "Growth",
                    diffRest2:
                      " takes an extra week or two for multi-page design, routing logic, and custom tracking.",
                  },
                  {
                    deliverable: "Post-Launch Support",
                    core: "7-Day Critical Bug Fixes",
                    growth: "30-Day Maintenance & Performance Tuning",
                    diffLead1: "Core",
                    diffRest1: " covers emergency fixes during your first week live; ",
                    diffLead2: "Growth",
                    diffRest2:
                      " gives you a full month of active speed, tracking, and conversion fine-tuning.",
                  },
                ].map((row, idx) => (
                  <tr
                    key={row.deliverable}
                    className={`transition-colors hover:bg-white/[0.04] ${
                      idx % 2 === 1 ? "bg-white/[0.015]" : ""
                    }`}
                  >
                    <td className="py-5 px-6 font-semibold text-white align-top">
                      {row.deliverable}
                    </td>
                    <td className="py-5 px-6 text-zinc-300 align-top leading-relaxed">
                      {row.core}
                    </td>
                    <td className="py-5 px-6 text-white font-medium align-top leading-relaxed bg-[#1F4EAA]/10 border-x border-[#1F4EAA]/20">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#3A6BC4] shrink-0 mt-0.5" />
                        <span>{row.growth}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-zinc-300 align-top leading-relaxed">
                      <div className="pl-3 border-l-2 border-[#1F4EAA]/50">
                        <strong className="text-white font-semibold">{row.diffLead1}</strong>
                        {row.diffRest1}
                        <strong className="text-blue-300 font-semibold">{row.diffLead2}</strong>
                        {row.diffRest2}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* The 4-Step Engineering Protocol */}
      <div className="w-full bg-[#F7F8FA] pt-16 sm:pt-24 pb-[220px] border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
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
                  <span className="font-mono text-3xl font-bold text-brand-primary">
                    01
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase">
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
      </div>
    </div>
  );
}
