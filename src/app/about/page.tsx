import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { PROTOCOL_STEPS, POWER_PRODUCTS, VISIBILITY_SERVICES } from "@/lib/data";
import AboutStarShowcase from "@/components/AboutStarShowcase";
import {
  Check,
  ArrowRight,
  Layers,
  Zap,
  AlertOctagon,
  MessageSquare,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Peasiah Solutions | Branding & Energy Engineering in Lagos, Nigeria",
  description:
    "Learn how Peasiah Solutions unites corporate brand visibility (₦120,000 Core to Custom Enterprise) with quality-assurance-checked custom lithium battery packs, e-bike conversions, and solar power systems delivered nationwide across Nigeria.",
  alternates: {
    canonical: "https://peasiahsolutions.com.ng/about",
  },
  openGraph: {
    title: "About Peasiah Solutions | Branding & Energy Engineering in Lagos, Nigeria",
    description:
      "Lagos-based corporate visibility studio and custom lithium energy engineering team serving businesses across all 36 Nigerian states & FCT.",
    url: "https://peasiahsolutions.com.ng/about",
  },
};

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. HERO SECTION */}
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
            Built on Precision.
            <br />
            <span className="text-[#3A6BC4]">Grounded in Integrity.</span>
          </h1>
          <p className="mt-6 text-base sm:text-xl text-zinc-200 font-light max-w-2xl leading-relaxed">
            We eliminate the chaos of unreliable freelancing and vague hardware trading, delivering
            structured digital visibility and build-on-request power solutions across Nigeria.
          </p>
        </div>
      </div>

      {/* 2. 3D BRAND MARK & INSTITUTIONAL GROUNDING */}
      <div className="w-full bg-[#1F4EAA] bg-subtle-texture-dark text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <h2 className="font-headline text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.05]">
                We Turn Ideas{" "}
                <span className="text-blue-200">Into Lasting Impact.</span>
              </h2>
              <p className="text-base sm:text-lg text-blue-100 font-light leading-relaxed">
                Peasiah Solutions operates from our Lagos dispatch and engineering hub with strict
                institutional discipline. We reject fragmented informality in brand design and
                unverified gray-market power hardware.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs font-mono">
                <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                  <span className="text-blue-200 block mb-1">CORPORATE STRUCTURE</span>
                  <span className="font-bold text-white">RC Registered Enterprise</span>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                  <span className="text-blue-200 block mb-1">QA BENCHMARKING</span>
                  <span className="font-bold text-white">Quality Assurance Checked Before Dispatch</span>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                  <span className="text-blue-200 block mb-1">NATIONWIDE LOGISTICS</span>
                  <span className="font-bold text-white">All 36 Nigerian States &amp; FCT</span>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                  <span className="text-blue-200 block mb-1">CLIENT GOVERNANCE</span>
                  <span className="font-bold text-white">Contract-Locked Milestones</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20would%20like%20to%20learn%20more%20about%20your%20Visibility%20and%20Power%20solutions."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto h-11 px-6 bg-white hover:bg-blue-50 text-[#1F4EAA] font-headline text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 rounded-lg transition-all shadow-md"
                >
                  <span className="inline-flex overflow-hidden">
                    <MessageSquare className="w-3.5 h-3.5 icon-fly" />
                  </span>
                  <span>Direct WhatsApp Desk</span>
                </a>
                <Link
                  href="/work"
                  className="group h-11 px-6 bg-transparent hover:bg-white/10 text-white border border-white/35 font-headline text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 rounded-lg transition-all"
                >
                  <span>Explore Case Studies</span>
                  <span className="inline-flex overflow-hidden">
                    <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Interactive 3D Element for Brand Clarity */}
            <div className="lg:col-span-6 rounded-2xl bg-black/20 border border-white/15 p-4 sm:p-6">
              <AboutStarShowcase />
            </div>
          </div>
        </div>
      </div>

      {/* 3. OUR TWO DISTINCT PILLARS (Updated with Visibility & Power Page Offerings) */}
      <div className="w-full bg-[#F8FAFC] bg-subtle-texture py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 text-center sm:text-left mx-auto sm:mx-0">
            <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-[#0F172A]">
              Our Two Distinct Pillars
            </h2>
            <p className="text-sm sm:text-base text-[#475569] mt-2 leading-relaxed">
              Specializing strictly in digital visibility systems and build-on-request power
              solutions so every client receives focused engineering precision.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Pillar 01: Visibility Solutions */}
            <div className="p-8 bg-white border border-[#E2E8F0] rounded-2xl shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] mb-5">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-[#1F4EAA] text-white flex items-center justify-center">
                      <Layers className="w-5 h-5" />
                    </span>
                    <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-[#0F172A]">
                      Visibility Solutions
                    </h3>
                  </div>
                  <span className="font-headline text-xl font-bold text-[#1F4EAA]">01</span>
                </div>

                <p className="text-sm text-[#475569] leading-relaxed mb-6">
                  We help Nigerian and global businesses command institutional trust across{" "}
                  <strong>{VISIBILITY_SERVICES.length} specialized disciplines</strong>: Brand
                  Identity, Social Media Kits, Motion Graphics, Web/App Development, and Digital
                  Marketing.
                </p>

                <div className="space-y-3 bg-[#F8FAFC] p-5 rounded-xl border border-[#E2E8F0] text-xs text-[#334155]">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1F4EAA] shrink-0 mt-0.5 stroke-[3]" />
                    <span>
                      <strong>Structured Pricing Tiers:</strong> Core Visibility (₦120,000 flat),
                      Growth Visibility (₦180,000–₦220,000), Custom Enterprise (₦250,000+), and
                      Custom Single-Service Scopes under ₦120,000.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1F4EAA] shrink-0 mt-0.5 stroke-[3]" />
                    <span>
                      <strong>Native Conversion Architecture:</strong> Direct WhatsApp routing,
                      sub-1.8s Nigerian mobile speed, and analytics telemetry.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1F4EAA] shrink-0 mt-0.5 stroke-[3]" />
                    <span>
                      <strong>Contract-Locked Schedules:</strong> 7–10 business days (Core) and
                      14–21 business days (Growth) with zero surprise scope creep.
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E2E8F0]">
                <Link
                  href="/visibility"
                  className="group w-full h-11 px-5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider flex items-center justify-between rounded-lg transition-colors shadow-sm"
                >
                  <span>Explore Visibility Packages</span>
                  <span className="inline-flex overflow-hidden">
                    <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Pillar 02: Build-on-Request Power Solutions */}
            <div className="p-8 bg-white border border-[#E2E8F0] rounded-2xl shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] mb-5">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-[#0F172A] text-white flex items-center justify-center">
                      <Zap className="w-5 h-5" />
                    </span>
                    <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-[#0F172A]">
                      Power Solutions
                    </h3>
                  </div>
                  <span className="font-headline text-xl font-bold text-[#0F172A]">02</span>
                </div>

                <p className="text-sm text-[#475569] leading-relaxed mb-5">
                  Every system is <strong>built on request</strong> and quality assurance checked for Nigerian
                  grid conditions across <strong>{POWER_PRODUCTS.length} offerings</strong>: modular
                  Solar Generators (&lt;1kVA to 10kVA+), Custom Battery Builds (12V–48V+), Mobile
                  Power Banks, and full Bicycle-to-E-Bike Conversions.
                </p>

                <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs text-amber-950 mb-5">
                  <div className="flex items-center gap-1.5 font-mono uppercase font-bold text-amber-900 mb-1">
                    <AlertOctagon className="w-3.5 h-3.5 text-amber-700" />
                    <span>Clear Supply Scope</span>
                  </div>
                  <p className="leading-relaxed">
                    For existing e-bikes, rechargeable fans, and UPS units, we engineer and supply{" "}
                    <strong>custom lithium battery packs only</strong>—standalone bicycles, fans,
                    and UPS units are not sold. We ship nationwide (hardware supply only, excluding
                    on-site installation).
                  </p>
                </div>

                <div className="space-y-2 text-xs font-mono text-[#334155] bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
                  <div className="flex justify-between py-1 border-b border-[#E2E8F0]">
                    <span className="text-[#64748B]">Cell Chemistry:</span>
                    <span className="font-semibold text-[#0F172A]">Grade-A LiFePO4 &amp; Lithium-ion</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#64748B]">Dispatch Coverage:</span>
                    <span className="font-semibold text-[#0F172A]">All 36 States + FCT</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E2E8F0]">
                <Link
                  href="/power"
                  className="group w-full h-11 px-5 bg-[#0F172A] hover:bg-black text-white font-headline text-xs font-bold uppercase tracking-wider flex items-center justify-between rounded-lg transition-colors shadow-sm"
                >
                  <span>Explore Power Solutions</span>
                  <span className="inline-flex overflow-hidden">
                    <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. THE PEASIAH PROTOCOL */}
      <div className="w-full bg-white py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 max-w-2xl mb-12 text-center sm:text-left items-center sm:items-start mx-auto sm:mx-0">
            <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-[#0F172A]">
              The Peasiah Protocol
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Three structured stages from initial scope audit to verified handover and nationwide
              freight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROTOCOL_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="p-8 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold uppercase text-[#1F4EAA] bg-[#EBF2FF] px-2.5 py-1 rounded-lg">
                      PHASE {step.step}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">SOP</span>
                  </div>
                  <h3 className="font-headline text-xl uppercase font-bold text-[#0F172A] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E2E8F0] text-xs font-mono text-[#64748B] font-semibold">
                  {step.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. VISIBILITY TOOLS & APPLICATIONS */}
      <div className="w-full bg-[#F8FAFC] bg-subtle-texture pt-16 sm:pt-24 pb-[220px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 text-center sm:text-left mx-auto sm:mx-0">
            <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-[#0F172A]">
              Visibility Tools &amp; Applications
            </h2>
            <p className="text-sm sm:text-base text-[#475569] mt-2 leading-relaxed">
              The industry-standard creative, motion, and web engineering stack we use to craft
              high-trust brand systems and fast digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: "Adobe Illustrator",
                role: "Vector Identity & Brand Systems",
                desc: "Master logo suites, custom typography marks, packaging dielines, and print-ready brand guidelines.",
              },
              {
                name: "Figma",
                role: "UI/UX & Design Systems",
                desc: "Interactive web prototypes, component libraries, responsive layouts, and editable social templates.",
              },
              {
                name: "Adobe After Effects",
                role: "Motion Graphics & 3D Reels",
                desc: "Logo stings, kinetic typography, launch teasers, and animated product explainers.",
              },
              {
                name: "Adobe Photoshop",
                role: "Art Direction & Mockups",
                desc: "Photorealistic brand mockups, campaign key visuals, and high-resolution asset retouching.",
              },
              {
                name: "Adobe Premiere Pro",
                role: "Video Editing & Brand Reels",
                desc: "Commercial cuts, social video storytelling, color grading, and audio-synced promos.",
              },
              {
                name: "Next.js & React",
                role: "Web & App Engineering",
                desc: "Sub-1.8s SEO-ready corporate sites, interactive calculators, and custom web applications.",
              },
              {
                name: "Tailwind CSS",
                role: "Design Token Architecture",
                desc: "Consistent responsive grids, crisp typography scales, and accessible UI states across devices.",
              },
              {
                name: "Canva Pro",
                role: "Client Handover Kits",
                desc: "Editable everyday social media templates so internal teams can publish on-brand fast.",
              },
            ].map((tool) => (
              <div
                key={tool.name}
                className="p-6 bg-white border border-[#E2E8F0] hover:border-[#1F4EAA]/50 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-headline text-lg font-bold text-[#0F172A]">{tool.name}</h3>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#1F4EAA] font-semibold block mt-1 mb-3">
                    {tool.role}
                  </span>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
