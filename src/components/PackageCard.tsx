"use client";

import React from "react";
import { VisibilityPackage } from "@/lib/types";
import { Check, X, ArrowRight, Clock, ShieldCheck, Sparkles } from "lucide-react";

interface PackageCardProps {
  pkg: VisibilityPackage;
  onSelect?: (pkgId: string) => void;
}

export default function PackageCard({ pkg, onSelect }: PackageCardProps) {
  const isGrowth = pkg.id === "growth";

  return (
    <div
      className={`relative flex flex-col justify-between bg-white rounded-sm border transition-all duration-200 ${
        isGrowth
          ? "border-brand-primary shadow-elevated ring-1 ring-brand-primary"
          : "border-brand-border shadow-subtle hover:border-zinc-400"
      }`}
    >
      {/* Top Banner Tag */}
      <div
        className={`px-6 py-2.5 flex items-center justify-between text-xs font-mono uppercase tracking-wider font-semibold border-b ${
          isGrowth
            ? "bg-brand-primary text-white border-brand-primary"
            : "bg-zinc-100 text-zinc-700 border-zinc-200"
        }`}
      >
        <span>
          {isGrowth ? "TIER 02 // GROWTH PLATFORM" : "TIER 01 // CORE SPECIFICATION"}
        </span>
        {isGrowth ? (
          <span className="flex items-center gap-1 bg-white text-brand-primary px-2 py-0.5 rounded text-[10px] font-bold">
            <Sparkles className="w-3 h-3" />
            RECOMMENDED
          </span>
        ) : (
          <span className="text-[10px] text-zinc-500 font-normal">ESSENTIAL MARKET ENTRY</span>
        )}
      </div>

      <div className="p-6 sm:p-8 flex-1 flex flex-col">
        {/* Title and Tagline */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <h3
              className={`font-headline text-2xl uppercase font-bold tracking-tight ${
                isGrowth ? "text-brand-primary" : "text-brand-text"
              }`}
            >
              {pkg.name}
            </h3>
            <span className="font-mono text-xs text-zinc-400">
              {isGrowth ? "FULL SUITE" : "BASELINE"}
            </span>
          </div>
          <p className="text-xs font-mono text-brand-secondary mt-1">
            {pkg.tagline}
          </p>
          <p className="text-sm text-zinc-600 mt-2.5 leading-relaxed">
            {pkg.description}
          </p>
        </div>

        {/* Pricing Block */}
        <div className="my-4 p-4 rounded-sm bg-zinc-50 border border-zinc-200/80 flex items-baseline justify-between flex-wrap gap-2">
          <div>
            <div className="font-headline text-3xl font-bold tracking-tight text-brand-text">
              {pkg.priceFormatted}
            </div>
            <span className="text-[11px] font-mono text-brand-secondary uppercase">
              {pkg.priceSubtext}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-700 bg-white px-2.5 py-1 rounded border border-zinc-200">
            <Clock className="w-3.5 h-3.5 text-brand-primary" />
            <span>{pkg.turnaround}</span>
          </div>
        </div>

        {/* Inclusions / Deliverables */}
        <div className="mt-4 flex-1">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 font-bold block mb-3">
            System Inclusions & Deliverables
          </span>

          <div className="space-y-3">
            {pkg.deliverables.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-sm">
                <div className="w-4 h-4 rounded bg-brand-primary-pale text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <div>
                  <span className="font-semibold text-brand-text block text-xs uppercase font-headline">
                    {item.title}
                  </span>
                  <span className="text-xs text-zinc-600 leading-snug">
                    {item.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Exclusions Box */}
          <div className="mt-6 pt-4 border-t border-zinc-200/70">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 font-bold block mb-2">
              Scope Boundaries (Excluded)
            </span>
            <ul className="space-y-1.5 text-xs text-zinc-500">
              {pkg.exclusions.map((ex, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <X className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="mt-8 pt-4 border-t border-zinc-100 flex flex-col gap-2.5">
          <a
            href={`https://wa.me/2348066726631?text=${encodeURIComponent(
              pkg.whatsappMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-3.5 px-4 text-xs font-headline font-semibold uppercase tracking-wider flex items-center justify-center gap-2 rounded-sm transition-colors ${
              isGrowth
                ? "bg-brand-primary hover:bg-brand-primary-dark text-white shadow-sm"
                : "bg-zinc-800 hover:bg-black text-white"
            }`}
          >
            <span>Enquire on WhatsApp ({pkg.priceFormatted})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <a
            href="#intake-desk"
            className="w-full py-2.5 px-4 text-xs font-mono uppercase tracking-wider text-center text-zinc-600 hover:text-brand-primary border border-zinc-200 hover:border-zinc-300 rounded-sm transition-colors bg-white"
          >
            Or Submit Project Specification
          </a>
        </div>
      </div>
    </div>
  );
}
