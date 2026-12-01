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
            See how Nigerian businesses get more customers online and keep their operations running
            smoothly with reliable backup power.
          </p>
        </div>
      </div>

      {/* Interactive Filter Pills & Topline Proof Metrics */}
      <div className="w-full bg-white border-b border-[#E2E8F0] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 text-xs font-headline font-semibold uppercase tracking-wider rounded-lg transition-colors ${
                  filter === "all"
                    ? "bg-[#1F4EAA] text-white"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                }`}
              >
                All Projects ({CASE_STUDIES.length})
              </button>
              <button
                onClick={() => setFilter("visibility")}
                className={`px-4 py-2 text-xs font-headline font-semibold uppercase tracking-wider rounded-lg transition-colors ${
                  filter === "visibility"
                    ? "bg-[#1F4EAA] text-white"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                }`}
              >
                Brand &amp; Web (2)
              </button>
              <button
                onClick={() => setFilter("power")}
                className={`px-4 py-2 text-xs font-headline font-semibold uppercase tracking-wider rounded-lg transition-colors ${
                  filter === "power"
                    ? "bg-[#1F4EAA] text-white"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                }`}
              >
                Power Systems (1)
              </button>
            </div>

            {/* Topline Proof Metrics */}
            <div className="flex items-center gap-6 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="font-headline text-2xl font-bold text-[#1F4EAA]">
                  +240%
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase text-zinc-500">
                    More Enquiries
                  </span>
                  <span className="font-semibold text-zinc-800">After Launch</span>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2">
                <span className="font-headline text-2xl font-bold text-emerald-700">
                  100%
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase text-zinc-500">
                    Tested in Lagos
                  </span>
                  <span className="font-semibold text-zinc-800">Before Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Registry List */}
      <div className="w-full bg-[#F8FAFC] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {filteredCases.map((cs) => (
            <CaseStudyCard key={cs.id} caseStudy={cs} />
          ))}
        </div>
      </div>
    </div>
  );
}
