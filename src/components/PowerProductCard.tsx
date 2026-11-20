"use client";

import React from "react";
import Image from "next/image";
import { PowerProduct } from "@/lib/types";
import { Zap, ArrowRight, ShieldCheck, Check } from "lucide-react";

interface PowerProductCardProps {
  product: PowerProduct;
  onSelectQuote?: (productTitle: string) => void;
}

export default function PowerProductCard({
  product,
  onSelectQuote,
}: PowerProductCardProps) {
  const isSpan = product.spanColumns;

  return (
    <div
      className={`group relative flex flex-col justify-between bg-white border border-brand-border hover:border-brand-primary transition-all duration-200 shadow-subtle hover:shadow-card ${
        isSpan ? "lg:col-span-3" : ""
      }`}
    >
      {/* Top Category Ribbon */}
      <div className="bg-zinc-100 px-5 py-2.5 flex items-center justify-between border-b border-zinc-200">
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-700 font-bold">
          CAT. {product.categoryNumber}: {product.categoryLabel}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-brand-primary font-bold bg-white px-2 py-0.5 rounded-sm border border-zinc-200">
          BUILD-ON-REQUEST
        </span>
      </div>

      <div className={`p-5 sm:p-6 flex-1 flex flex-col ${isSpan ? "lg:flex-row lg:gap-8" : ""}`}>
        {/* Product Visual Container */}
        <div
          className={`relative overflow-hidden bg-zinc-900 mb-4 rounded-sm ${
            isSpan ? "lg:w-1/3 lg:mb-0 h-52 sm:h-60" : "w-full h-48"
          }`}
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

          {product.highlightBadge && (
            <div className="absolute top-2.5 right-2.5 bg-brand-primary text-white text-[10px] font-mono uppercase px-2 py-0.5 font-bold tracking-wider rounded-sm shadow-sm">
              {product.highlightBadge}
            </div>
          )}

          <div className="absolute bottom-2.5 left-2.5 text-[10px] font-mono text-zinc-300 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
            DISPATCH: CRATED FREIGHT
          </div>
        </div>

        {/* Product Content & Specs */}
        <div className={`flex-1 flex flex-col justify-between ${isSpan ? "lg:w-2/3" : ""}`}>
          <div>
            <h3 className="font-headline text-lg sm:text-xl font-bold uppercase tracking-tight text-brand-text group-hover:text-brand-primary transition-colors">
              {product.title}
            </h3>
            <p className="text-xs font-mono text-brand-secondary mt-0.5">
              {product.tagline}
            </p>
            <p className="text-xs sm:text-sm text-zinc-600 mt-2.5 leading-relaxed">
              {product.description}
            </p>

            {/* Spec Ledger Box */}
            <div className="mt-4 p-3 bg-zinc-50 border border-zinc-200/80 rounded-sm divide-y divide-zinc-200/60 font-mono text-xs">
              {product.specs.map((spec, idx) => (
                <div
                  key={idx}
                  className="py-1.5 first:pt-0 last:pb-0 flex items-center justify-between"
                >
                  <span className="text-zinc-500">{spec.label}:</span>
                  <span className="font-semibold text-zinc-800 text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Trigger */}
          <div className="mt-5 pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
            <a
              href="#hardware-requisition-form"
              onClick={() => onSelectQuote?.(product.title)}
              className="w-full py-2.5 px-4 text-xs font-headline font-semibold uppercase tracking-wider bg-brand-primary hover:bg-brand-primary-dark text-white rounded-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <span>Request Spec Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
