import React from "react";
import Image from "next/image";
import { CaseStudy } from "@/lib/types";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Check,
  TrendingUp,
  ShieldCheck,
  AlertOctagon,
} from "lucide-react";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

export default function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  const isPower = caseStudy.category === "power";

  return (
    <article className="w-full bg-white rounded-2xl border border-[#E2E8F0] shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
      {/* Top Header Ribbon */}
      <div className="bg-[#F8FAFC] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#E2E8F0]">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 flex-wrap">
            <span
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold uppercase tracking-wider ${
                isPower ? "bg-zinc-900 text-white" : "bg-[#EBF2FF] text-[#1F4EAA]"
              }`}
            >
              {caseStudy.packageUsed}
            </span>
            {caseStudy.isIllustrative && (
              <span className="text-[11px] font-mono uppercase text-amber-800">
                (Sample Case Study)
              </span>
            )}
          </div>
          <h2 className="font-headline text-2xl font-bold uppercase tracking-tight text-[#0F172A] mt-1">
            {caseStudy.title}
          </h2>
          <div className="flex items-center gap-2 text-xs font-mono text-[#475569]">
            <MapPin className="w-3.5 h-3.5 text-[#1F4EAA]" />
            <span>{caseStudy.location}</span>
            <span>•</span>
            <span>{caseStudy.clientSubtitle}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto text-left md:text-right bg-white px-4 py-2.5 rounded-xl border border-[#E2E8F0]">
          <Clock className="w-4 h-4 text-[#1F4EAA]" />
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">
              Delivery Time
            </span>
            <span className="font-headline text-sm font-bold text-[#0F172A]">
              {caseStudy.turnaroundOrDuration}
            </span>
          </div>
        </div>
      </div>

      {/* Supply-only Note if Power Case Study */}
      {isPower && (
        <div className="bg-amber-50/80 border-b border-amber-200 p-3 px-6 flex items-center gap-2 text-xs text-amber-950 font-mono">
          <AlertOctagon className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            <strong>Supply &amp; Delivery Only:</strong> We built, tested, and delivered the
            battery banks to the site; the client&apos;s own electrician handled final connection.
          </span>
        </div>
      )}

      {/* Hero Visual & Outcome Card Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#0B0F19] text-white">
        <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-96 overflow-hidden">
          <Image
            src={caseStudy.heroImage}
            alt={caseStudy.heroImageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-md p-3.5 rounded-xl border border-white/15 text-xs">
            <span className="text-emerald-400 uppercase font-mono font-bold block text-[10px] mb-0.5">
              What We Built
            </span>
            <span className="text-zinc-200">{caseStudy.platformHighlight}</span>
          </div>
        </div>

        {/* Measured Results Card */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#111622] border-t lg:border-t-0 lg:border-l border-white/10">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block mb-1">
              Key Outcome
            </span>
            <h3 className="font-headline text-lg uppercase font-bold text-white mb-2">
              Measured Business Result
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              Real-world results tracked after launch under everyday Nigerian business conditions.
            </p>

            {/* Metric Callout Card */}
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#1F4EAA]/25 text-[#3A6BC4] flex items-center justify-center shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-3xl font-bold text-white tracking-tight">
                  {caseStudy.keyMetricHighlight.value}
                </span>
                <span className="text-xs font-mono text-zinc-400 uppercase">
                  {caseStudy.keyMetricHighlight.label}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span>VERIFIED RESULT</span>
            <span className="text-emerald-400 font-semibold">DELIVERED ON SCOPE</span>
          </div>
        </div>
      </div>

      {/* 3-Step Layman Breakdown: The Problem -> What We Did -> The Result */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] border-t border-[#E2E8F0]">
        {/* Step 1 */}
        <div className="p-6 bg-[#F8FAFC] flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-500 font-bold mb-2">
              01 / The Problem
            </div>
            <h4 className="font-headline text-base uppercase font-bold text-[#0F172A] mb-2">
              {caseStudy.challenge.headline}
            </h4>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              {caseStudy.challenge.details}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-[11px] font-mono text-red-700 font-semibold">
            {caseStudy.challenge.systemicIssue}
          </div>
        </div>

        {/* Step 2 */}
        <div className="p-6 bg-white flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[#1F4EAA] font-bold mb-2">
              02 / What We Did
            </div>
            <h4 className="font-headline text-base uppercase font-bold text-[#0F172A] mb-2">
              {caseStudy.scopeDelivered.headline}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#334155]">
              {caseStudy.scopeDelivered.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#1F4EAA] shrink-0 mt-1 stroke-[3]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-[11px] font-mono text-[#1F4EAA] uppercase font-bold">
            {caseStudy.scopeDelivered.statusBadge}
          </div>
        </div>

        {/* Step 3 */}
        <div className="p-6 bg-[#F8FAFC] flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-emerald-700 font-bold mb-2">
              03 / The Result
            </div>
            <div className="font-headline text-2xl font-bold text-emerald-700 mb-1">
              {caseStudy.outcomeAndEvidence.metricValue}
            </div>
            <h4 className="font-headline text-sm uppercase font-bold text-[#0F172A] mb-2">
              {caseStudy.outcomeAndEvidence.headline}
            </h4>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              {caseStudy.outcomeAndEvidence.details}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-[11px] font-mono text-emerald-800 font-semibold">
            {caseStudy.outcomeAndEvidence.proofSummary}
          </div>
        </div>
      </div>
    </article>
  );
}
