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
    <article className="w-full bg-white border border-brand-border shadow-subtle overflow-hidden">
      {/* Top Ledger Header Ribbon */}
      <div className="bg-zinc-100 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-200">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded ${
                isPower
                  ? "bg-zinc-800 text-white"
                  : "bg-brand-primary text-white"
              }`}
            >
              {caseStudy.packageUsed}
            </span>
            <span className="text-xs font-mono text-zinc-500">
              REF: {caseStudy.engagementRef}
            </span>
            {caseStudy.isIllustrative && (
              <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded">
                Illustrative Case Example
              </span>
            )}
          </div>
          <h2 className="font-headline text-2xl font-bold uppercase tracking-tight text-brand-text">
            {caseStudy.title}
          </h2>
          <div className="flex items-center gap-2 text-xs font-mono text-brand-secondary">
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            <span>{caseStudy.location}</span>
            <span>•</span>
            <span>{caseStudy.clientSubtitle}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 self-start md:self-auto bg-white p-2.5 rounded border border-zinc-200">
          <div className="flex flex-col text-left md:text-right">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">
              Turnaround / Bench Time
            </span>
            <span className="font-headline text-sm font-bold text-brand-primary">
              {caseStudy.turnaroundOrDuration}
            </span>
          </div>
          <Clock className="w-4 h-4 text-brand-secondary" />
        </div>
      </div>

      {/* Mandatory Power Boundary Ribbon if Power Case Study */}
      {isPower && (
        <div className="bg-red-50/70 border-b border-red-200 p-3 px-6 flex items-center gap-2 text-xs text-red-900 font-mono">
          <AlertOctagon className="w-4 h-4 text-red-700 shrink-0" />
          <span>
            <strong>MANDATORY DIVISIONAL SERVICE BOUNDARY:</strong> Sourced &
            bench-tested supply only. On-site physical installation & AC high-voltage
            cabling was managed exclusively by the client&apos;s registered facility engineer.
          </span>
        </div>
      )}

      {/* Hero Visual & Telemetry Visualizer Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-zinc-950 text-white">
        <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-96 overflow-hidden">
          <Image
            src={caseStudy.heroImage}
            alt={caseStudy.heroImageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-sm p-3 rounded-sm border border-zinc-800 text-xs font-mono">
            <span className="text-emerald-400 uppercase font-bold block text-[10px]">
              Platform Architecture
            </span>
            <span className="text-zinc-200">{caseStudy.platformHighlight}</span>
          </div>
        </div>

        {/* Telemetry Visualizer Card */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#16181B] border-t lg:border-t-0 lg:border-l border-zinc-800">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block mb-1">
              Telemetry & Proof Metrics
            </span>
            <h3 className="font-headline text-lg uppercase font-bold text-white mb-2">
              Verified Operational Delta
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              Empirical metric verified during post-deployment audits under Nigerian commercial conditions.
            </p>

            {/* Metric Callout Card */}
            <div className="p-4 rounded-sm bg-zinc-900 border border-zinc-800 flex items-center gap-4">
              <div className="w-12 h-12 rounded bg-brand-primary/20 text-brand-primary-light flex items-center justify-center shrink-0">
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

          <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span>AUDIT VERIFIED: OK</span>
            <span className="text-emerald-400 font-semibold">100% SPEC IMPLEMENTED</span>
          </div>
        </div>
      </div>

      {/* The 3-Step Architectural Ledger Breakdown: Challenge -> Scope -> Outcome */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200 border-t border-zinc-200">
        {/* Step 1: Challenge */}
        <div className="p-6 bg-zinc-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-zinc-500 font-bold mb-2">
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></span>
              <span>01 / Operational Challenge</span>
            </div>
            <h4 className="font-headline text-base uppercase font-bold text-brand-text mb-2">
              {caseStudy.challenge.headline}
            </h4>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {caseStudy.challenge.details}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-200 text-[10px] font-mono text-red-700 uppercase font-semibold">
            {caseStudy.challenge.systemicIssue}
          </div>
        </div>

        {/* Step 2: Scope Delivered */}
        <div className="p-6 bg-white flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-brand-primary font-bold mb-2">
              <span className="w-1.5 h-1.5 bg-brand-primary rounded-full"></span>
              <span>02 / Scope Delivered by Peasiah</span>
            </div>
            <h4 className="font-headline text-base uppercase font-bold text-brand-text mb-2">
              {caseStudy.scopeDelivered.headline}
            </h4>
            <ul className="space-y-2 text-xs text-zinc-700">
              {caseStudy.scopeDelivered.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-brand-primary shrink-0 mt-0.5 stroke-[3]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-200 text-[10px] font-mono text-brand-primary uppercase font-bold">
            {caseStudy.scopeDelivered.statusBadge}
          </div>
        </div>

        {/* Step 3: Verified Outcome & Evidence */}
        <div className="p-6 bg-zinc-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-emerald-700 font-bold mb-2">
              <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
              <span>03 / Verified Outcome & Evidence</span>
            </div>
            <div className="font-headline text-2xl font-bold text-emerald-700 mb-1">
              {caseStudy.outcomeAndEvidence.metricValue}
            </div>
            <h4 className="font-headline text-sm uppercase font-bold text-brand-text mb-2">
              {caseStudy.outcomeAndEvidence.headline}
            </h4>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {caseStudy.outcomeAndEvidence.details}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-200 text-[10px] font-mono text-emerald-800 uppercase font-semibold">
            {caseStudy.outcomeAndEvidence.proofSummary}
          </div>
        </div>
      </div>
    </article>
  );
}
