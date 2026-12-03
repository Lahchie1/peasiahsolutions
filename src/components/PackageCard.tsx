"use client";

import React from "react";
import Link from "next/link";
import { VisibilityPackage } from "@/lib/types";
import { Check, X, ArrowRight, Clock, MessageSquare } from "lucide-react";

interface PackageCardProps {
  pkg: VisibilityPackage;
  onSelect?: (pkgId: string) => void;
}

const BUDGET_TIER_MAP: Record<string, string> = {
  core: "core-visibility",
  growth: "growth-visibility",
  enterprise: "custom-enterprise",
};

export default function PackageCard({ pkg, onSelect }: PackageCardProps) {
  const isFeatured = pkg.id === "growth";
  const isEnterprise = pkg.id === "enterprise";
  const isDarkCard = isFeatured || isEnterprise;
  const budgetTier = BUDGET_TIER_MAP[pkg.id] ?? "core-visibility";
  const badgeLabel =
    pkg.id === "growth" ? "Popular" : pkg.id === "enterprise" ? "Enterprise" : "Baseline";

  return (
    <div
      className={`relative flex flex-col justify-between rounded-3xl p-2 transition-all duration-300 ${
        isFeatured
          ? "bg-[#0B0F19] text-white border border-[#1F4EAA]/60 shadow-2xl lg:-translate-y-2"
          : isEnterprise
          ? "bg-[#1F4EAA] text-white border border-[#3A6BC4]/60 shadow-xl hover:shadow-2xl"
          : "bg-[#F8FAFC] text-[#0F172A] border border-[#E2E8F0] shadow-sm hover:shadow-xl hover:border-[#1F4EAA]/40"
      }`}
    >
      {/* Top Status Strip */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <span
          className={`text-[11px] font-mono uppercase tracking-widest font-bold ${
            isFeatured
              ? "text-[#3A6BC4]"
              : isEnterprise
              ? "text-blue-100"
              : "text-[#64748B]"
          }`}
        >
          {pkg.id === "core" ? "Tier 01" : pkg.id === "growth" ? "Tier 02" : "Tier 03"}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-mono font-bold ${
            isFeatured
              ? "bg-[#1F4EAA] text-white"
              : isEnterprise
              ? "bg-white text-[#1F4EAA]"
              : "bg-white text-[#0F172A] border border-[#E2E8F0]"
          }`}
        >
          <span>{badgeLabel}</span>
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isFeatured
                ? "bg-emerald-400"
                : isEnterprise
                ? "bg-[#1F4EAA]"
                : "bg-[#1F4EAA]"
            }`}
          />
        </span>
      </div>

      {/* Inner Card Body */}
      <div
        className={`flex-1 flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
          isFeatured
            ? "bg-[#111827] border border-white/10"
            : isEnterprise
            ? "bg-[#183D88] border border-white/15"
            : "bg-white border border-[#E2E8F0]"
        }`}
      >
        <div>
          {/* Title & Price */}
          <h3
            className={`font-headline text-xl sm:text-2xl font-bold tracking-tight ${
              isDarkCard ? "text-white" : "text-[#0F172A]"
            }`}
          >
            {pkg.name}
          </h3>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span
              className={`font-headline text-3xl sm:text-4xl font-extrabold tracking-tight ${
                isDarkCard ? "text-white" : "text-[#0F172A]"
              }`}
            >
              {pkg.priceFormatted}
            </span>
            <span
              className={`text-xs font-mono ${
                isFeatured
                  ? "text-zinc-400"
                  : isEnterprise
                  ? "text-blue-200"
                  : "text-[#64748B]"
              }`}
            >
              {pkg.priceSubtext}
            </span>
          </div>

          <div
            className={`mt-2 inline-flex items-center gap-1.5 text-xs font-mono ${
              isFeatured
                ? "text-[#3A6BC4]"
                : isEnterprise
                ? "text-blue-100"
                : "text-[#1F4EAA]"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{pkg.turnaround}</span>
          </div>

          <p
            className={`mt-4 text-xs sm:text-sm leading-relaxed ${
              isFeatured
                ? "text-zinc-300"
                : isEnterprise
                ? "text-blue-100/90"
                : "text-[#475569]"
            }`}
          >
            {pkg.description}
          </p>

          {/* Dashed Divider */}
          <div
            className={`my-6 border-t border-dashed ${
              isDarkCard ? "border-white/15" : "border-[#E2E8F0]"
            }`}
          />

          {/* Inclusions List with Circular Check Badges */}
          <ul className="space-y-3">
            {pkg.inclusions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                <span
                  className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    isFeatured
                      ? "bg-[#1F4EAA] text-white"
                      : isEnterprise
                      ? "bg-white text-[#1F4EAA]"
                      : "bg-[#1F4EAA]/10 text-[#1F4EAA]"
                  }`}
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
                <span
                  className={`leading-snug ${
                    isDarkCard ? "text-zinc-100" : "text-[#334155]"
                  }`}
                >
                  {item}
                </span>
              </li>
            ))}

            {/* Exclusions (Dimmed X items) */}
            {pkg.exclusions.map((ex, idx) => (
              <li
                key={`ex-${idx}`}
                className={`flex items-start gap-2.5 text-xs ${
                  isEnterprise ? "text-blue-200/60" : isFeatured ? "text-zinc-500" : "text-zinc-400"
                }`}
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    isDarkCard ? "bg-white/10 text-white/60" : "bg-zinc-100 text-zinc-400"
                  }`}
                >
                  <X className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span className="leading-snug">{ex}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom CTA Buttons (Equal Height + Uniform rounded-lg) */}
        <div className="mt-8 pt-5 border-t border-dashed border-current/15 flex flex-col gap-2.5">
          <Link
            href={{
              pathname: "/contact",
              query: { division: "visibility", budgetTier },
            }}
            onClick={() => onSelect?.(pkg.id)}
            className={`group w-full h-11 px-5 rounded-lg text-xs font-headline font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm ${
              isDarkCard
                ? "bg-white hover:bg-blue-50 text-[#0F172A]"
                : "bg-[#1F4EAA] hover:bg-[#183D88] text-white"
            }`}
          >
            <span>Select {pkg.name}</span>
            <span className="inline-flex overflow-hidden">
              <ArrowRight className="w-3.5 h-3.5 icon-fly" />
            </span>
          </Link>

          <a
            href={`https://wa.me/2348066726631?text=${encodeURIComponent(
              pkg.whatsappMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`group w-full h-11 px-5 rounded-lg text-xs font-headline font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              isDarkCard
                ? "bg-transparent hover:bg-white/10 text-white border border-white/30"
                : "bg-transparent hover:bg-zinc-100 text-[#0F172A] border border-[#E2E8F0]"
            }`}
          >
            <span className="inline-flex overflow-hidden">
              <MessageSquare className="w-3.5 h-3.5 icon-fly" />
            </span>
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
