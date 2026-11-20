"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CASE_STUDIES } from "@/lib/data";
import CaseStudyCard from "@/components/CaseStudyCard";
import {
  ShieldCheck,
  TrendingUp,
  Layers,
  ArrowRight,
  Filter,
  CheckCircle2,
  FileCheck2,
} from "lucide-react";

export default function WorkPage() {
  const [filter, setFilter] = useState<"all" | "visibility" | "power">("all");

  const filteredCases = CASE_STUDIES.filter((c) => {
    if (filter === "all") return true;
    return c.category === filter;
  });

  return (
    <div className="w-full flex flex-col">
      {/* Top Telemetry Beacon Bar */}
      <section className="w-full bg-[#16181B] text-zinc-300 py-2.5 px-4 sm:px-6 lg:px-8 border-b border-[#25282C] text-xs font-mono">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
            <span className="text-white font-bold uppercase tracking-wider">
              FIELD OPERATIONS RECORD &amp; EVIDENCE
            </span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">VERIFIED CASE REGISTRY</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>
              ALL DELIVERABLES BENCH-TESTED
            </span>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <span className="text-white font-semibold">MIN. ENGAGEMENT ₦120,000</span>
          </div>
        </div>
      </section>

      {/* Header & Strategic Intent Section */}
      <section className="w-full bg-white border-b border-brand-border py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-primary font-bold">
                <span className="w-2 h-2 bg-brand-primary rounded-full"></span>
                <span>CASE LEDGER &amp; VERIFIED OUTCOMES</span>
              </div>
              <h1 className="font-headline text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-brand-text leading-[1.05]">
                Proven Results Across Nigerian Sectors
              </h1>
              <p className="text-base sm:text-xl text-zinc-600 max-w-2xl leading-relaxed">
                Explore how Nigerian enterprises transform their market presence and
                inbound qualified deal flow with Peasiah’s uncompromising technical
                architecture and verifiable power supply.
              </p>
            </div>

            {/* Illustrative Case Studies Formal Notice Card */}
            <div className="lg:col-span-4 bg-zinc-50 border border-brand-border p-6 rounded-sm flex flex-col gap-3">
              <div className="flex items-center gap-2 text-brand-primary">
                <FileCheck2 className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-wider font-bold">
                  Standard Operating Protocol
                </span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                <strong>Illustrative Case Studies:</strong> Exemplary project representations
                demonstrating our exact delivery, scope boundary, and measurement framework
                across Nigerian commercial sectors.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-200 text-xs font-mono">
                <div className="bg-white p-2 rounded border border-zinc-200">
                  <span className="text-zinc-500 block text-[10px] uppercase">
                    Average Sprint
                  </span>
                  <span className="font-bold text-zinc-900">10 – 14 Days</span>
                </div>
                <div className="bg-white p-2 rounded border border-zinc-200">
                  <span className="text-zinc-500 block text-[10px] uppercase">
                    Jurisdiction
                  </span>
                  <span className="font-bold text-zinc-900">Pan-Nigeria</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Filter Pills & Topline Proof Metrics */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-200">
            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 text-xs font-headline font-semibold uppercase tracking-wider rounded-sm transition-colors ${
                  filter === "all"
                    ? "bg-brand-primary text-white"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                }`}
              >
                All Projects ({CASE_STUDIES.length})
              </button>
              <button
                onClick={() => setFilter("visibility")}
                className={`px-4 py-2 text-xs font-headline font-semibold uppercase tracking-wider rounded-sm transition-colors ${
                  filter === "visibility"
                    ? "bg-brand-primary text-white"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                }`}
              >
                Visibility Solutions (2)
              </button>
              <button
                onClick={() => setFilter("power")}
                className={`px-4 py-2 text-xs font-headline font-semibold uppercase tracking-wider rounded-sm transition-colors ${
                  filter === "power"
                    ? "bg-brand-primary text-white"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                }`}
              >
                Power Hardware (1)
              </button>
            </div>

            {/* Topline Proof Metrics */}
            <div className="flex items-center gap-6 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="font-headline text-2xl font-bold text-brand-primary">
                  +240%
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase text-zinc-500">
                    Average Inbound Lift
                  </span>
                  <span className="font-semibold text-zinc-800">Post-Relaunch</span>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2">
                <span className="font-headline text-2xl font-bold text-emerald-700">
                  100%
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase text-zinc-500">
                    Lab Bench Testing
                  </span>
                  <span className="font-semibold text-zinc-800">Discharge Yield</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Registry List */}
      <section className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {filteredCases.map((cs) => (
            <CaseStudyCard key={cs.id} caseStudy={cs} />
          ))}
        </div>
      </section>

      {/* Bottom Conversion Prompt */}
      <section className="w-full bg-white py-16 sm:py-20 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4">
          <span className="font-mono text-xs uppercase tracking-wider text-brand-primary font-bold">
            READY TO REPLICATE THESE RESULTS?
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl uppercase font-extrabold tracking-tight text-brand-text">
            Start Your Engagement with Guaranteed Milestones
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Eliminate freelance unpredictability. Lock in your brand visibility sprint or
            hardware supply schedule with clear SLAs and transparent pricing.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <Link
              href="/visibility#packages"
              className="w-full sm:w-auto px-6 py-3.5 bg-brand-primary hover:bg-brand-primary-dark text-white font-headline text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors shadow-sm"
            >
              Explore Visibility Packages
            </Link>
            <a
              href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20reviewed%20your%20case%20studies%20and%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-headline text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors shadow-sm"
            >
              Chat on WhatsApp Direct
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
