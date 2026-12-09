"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PowerProduct } from "@/lib/types";
import { ArrowRight, MessageSquare } from "lucide-react";

const BUILD_TYPE_PARAM_MAP: Record<string, string> = {
  "solar-generators": "Solar Generator (Built to Order)",
  "battery-builds": "Custom Battery Build (Built to Order)",
  "power-banks": "Mobile Power Bank (Built to Order)",
  "bicycle-conversion": "Bicycle-to-E-Bike Full Conversion",
  "e-bike-battery-packs": "Battery Pack Only - E-Bike",
  "fan-ups-battery-packs": "Battery Pack Only - Rechargeable Fan & UPS",
};

interface PowerProductCardProps {
  product: PowerProduct;
  onSelectQuote?: (productTitle: string) => void;
}

export default function PowerProductCard({
  product,
  onSelectQuote,
}: PowerProductCardProps) {
  const buildType = BUILD_TYPE_PARAM_MAP[product.id] ?? product.title;
  const prefillMessage =
    product.section === "battery-packs"
      ? `Hello Peasiah Solutions, I need a custom replacement/upgraded battery pack built for my: ${product.title}. Here are my device/voltage details: `
      : `Hello Peasiah Solutions, I would like to request a custom build quote for: ${product.title}. Here are my power/size requirements: `;

  const whatsappUrl = `https://wa.me/2348066726631?text=${encodeURIComponent(
    prefillMessage
  )}`;

  return (
    <div className="group relative flex flex-col justify-between bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#1F4EAA]/50 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 overflow-hidden">
      {/* Product Visual Header */}
      <div className="relative w-full h-52 bg-zinc-900 overflow-hidden">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-3 group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

        {/* Category Pill & Distinction Badge */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white font-semibold">
            {product.categoryNumber} / {product.categoryLabel}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-bold shadow shrink-0 ${
              product.badgeVariant === "amber"
                ? "bg-amber-400 text-slate-950"
                : "bg-[#1F4EAA] text-white"
            }`}
          >
            {product.badge}
          </span>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-headline text-lg sm:text-xl font-bold text-white leading-snug">
            {product.title}
          </h3>
          <p className="text-xs text-zinc-300 mt-0.5 line-clamp-1">{product.tagline}</p>
        </div>
      </div>

      {/* Product Body & Specs */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {product.description}
          </p>

          {/* Spec Ledger */}
          <div className="mt-5 p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0] text-xs">
            {product.specs.map((spec, idx) => (
              <div
                key={idx}
                className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
              >
                <span className="text-[#64748B] font-medium shrink-0">{spec.label}</span>
                <span className="font-semibold text-[#0F172A] text-right">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dual Action Triggers (Equal Height) */}
        <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center gap-2.5">
          <Link
            href={{
              pathname: "/contact",
              query: { division: "power", buildType },
            }}
            onClick={() => onSelectQuote?.(product.title)}
            className="group flex-1 h-10 px-4 text-xs font-headline font-semibold uppercase tracking-wider bg-[#1F4EAA] hover:bg-[#183D88] text-white rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <span>Request Quote</span>
            <span className="inline-flex overflow-hidden">
              <ArrowRight className="w-3.5 h-3.5 icon-fly" />
            </span>
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`Inquire about ${product.title} on WhatsApp`}
            className="group h-10 w-10 rounded-lg bg-transparent hover:bg-emerald-50 text-emerald-700 border border-emerald-600/50 flex items-center justify-center transition-colors shrink-0"
            aria-label={`Direct Inquiry for ${product.title}`}
          >
            <span className="inline-flex overflow-hidden">
              <MessageSquare className="w-4 h-4 icon-fly" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
