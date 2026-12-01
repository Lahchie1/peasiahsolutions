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
      

      {/* Hero Header (Aligned with Landing Page Hero) */}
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
            Proven Results <span className="text-[#3A6BC4]">Across Nigeria</span>
          </h1>
          <p className="mt-6 text-base sm:text-xl text-zinc-200 font-light max-w-2xl leading-relaxed">
            Review how Nigerian enterprises transform their market presence and inbound qualified
            deal flow with Peasiah’s uncompromising technical architecture and verifiable power
            supply.
          </p>
        </div>
      </div>

      {/* Interactive Filter Pills & Topline Proof Metrics */}
      <div className="w-full bg-white border-b border-brand-border py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
      </div>

      {/* Case Study Registry List */}
      <div className="w-full bg-[#F7F8FA] py-16 sm:py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {filteredCases.map((cs) => (
            <CaseStudyCard key={cs.id} caseStudy={cs} />
          ))}
        </div>
      </div>

      {/* Bottom Conversion Prompt */}
      <div className="w-full bg-white py-16 sm:py-20 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4">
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
              Review Visibility Packages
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
      </div>
    </div>
  );
}
