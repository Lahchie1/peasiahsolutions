"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { WORK_CASE_STUDIES } from "@/lib/data";
import { ArrowRight, TrendingUp } from "lucide-react";

const WORK_FILTERS = [
  { id: "all", label: "All" },
  { id: "branding", label: "Branding" },
  { id: "web-mobile", label: "Web/Mobile" },
  { id: "media-kits", label: "Media Kits" },
  { id: "motion", label: "Motion" },
] as const;

type WorkFilterId = (typeof WORK_FILTERS)[number]["id"];

export default function WorkPage() {
  const [filter, setFilter] = useState<WorkFilterId>("all");

  const filteredStudies = WORK_CASE_STUDIES.filter((cs) => {
    if (filter === "all") return true;
    const haystack = `${cs.discipline} ${cs.tags.join(" ")}`.toLowerCase();
    if (filter === "branding") {
      return (
        haystack.includes("brand") ||
        haystack.includes("identity") ||
        haystack.includes("logo") ||
        haystack.includes("guideline")
      );
    }
    if (filter === "web-mobile") {
      return haystack.includes("web") || haystack.includes("mobile") || haystack.includes("app");
    }
    if (filter === "media-kits") {
      return haystack.includes("media") || haystack.includes("social") || haystack.includes("kit");
    }
    if (filter === "motion") {
      return haystack.includes("motion") || haystack.includes("film") || haystack.includes("video");
    }
    return true;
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
            Selected <span className="text-[#3A6BC4]">Case Studies</span>
          </h1>
          <p className="mt-6 text-base sm:text-xl text-zinc-200 font-light max-w-2xl leading-relaxed">
            Explore how we help forward-thinking businesses stand out with clear, distinctive brand
            identities and guidelines built for real-world growth.
          </p>
        </div>
      </div>

      {/* Sticky Filter Pills + Case Studies Scope */}
      <div className="w-full bg-[#F8FAFC] pb-[220px]">
        <div className="relative w-full">
          {/* Interactive Filter Pills (Sticks at base of navbar until last case study) */}
          <div className="sticky top-[64px] md:top-[58px] z-30 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] py-4 sm:py-5 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-sm">
                {WORK_FILTERS.map((item) => {
                  const isActive = filter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFilter(item.id)}
                      className={`px-4 py-2 text-xs font-headline font-semibold uppercase tracking-wider rounded-xl transition-all duration-200 ${
                        isActive
                          ? "bg-[#1F4EAA] text-white shadow-sm"
                          : "text-[#475569] hover:text-[#0F172A] hover:bg-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Portfolio / Work Grid (6 Case Studies) */}
          <div className="w-full pt-12 sm:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredStudies.map((cs) => (
              <Link
                key={cs.slug}
                href={`/work/${cs.slug}`}
                className="group flex flex-col justify-between bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#1F4EAA] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  {/* Cover Shot from PDF */}
                  <div className="relative w-full h-56 bg-zinc-900 overflow-hidden border-b border-[#E2E8F0]">
                    <Image
                      src={cs.coverImage}
                      alt={`${cs.title} case study`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white font-semibold">
                      {cs.industry}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#1F4EAA] font-bold block">
                      {cs.discipline}
                    </span>
                    <h2 className="mt-1 font-headline text-xl font-bold text-[#0F172A] group-hover:text-[#1F4EAA] transition-colors">
                      {cs.title}
                    </h2>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {cs.shortDescription}
                    </p>

                    {cs.resultHighlight && (
                      <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs font-semibold text-emerald-800">
                        <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{cs.resultHighlight}</span>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-mono text-[#475569]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Link */}
                <div className="px-6 py-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-headline font-semibold uppercase tracking-wider text-[#1F4EAA]">
                  <span>View Case Study</span>
                  <span className="inline-flex overflow-hidden">
                    <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {filteredStudies.length === 0 && (
            <div className="mt-4 p-10 rounded-2xl bg-white border border-[#E2E8F0] text-center max-w-lg mx-auto shadow-sm">
              <p className="font-headline text-base font-bold text-[#0F172A]">
                New {WORK_FILTERS.find((f) => f.id === filter)?.label} case studies are being curated.
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#475569]">
                Reach out for private portfolio walkthroughs or view all published works.
              </p>
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="mt-5 w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider transition-colors"
              >
                View All Works
              </button>
            </div>
          )}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
