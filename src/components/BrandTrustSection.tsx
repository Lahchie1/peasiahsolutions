"use client";

import React from "react";
import Image from "next/image";

interface TrustedBrand {
  id: number;
  name: string;
  logo?: string;
}

const TRUSTED_BRANDS: TrustedBrand[] = [
  { id: 1, name: "Vertex Energies", logo: "/images/brands/vertex.svg" },
  { id: 2, name: "Kreston Advisory", logo: "/images/brands/kreston.svg" },
  { id: 3, name: "Aura Logistics", logo: "/images/brands/aura.svg" },
  { id: 4, name: "NovaPay", logo: "/images/brands/novapay.svg" },
  { id: 5, name: "Zircon Retail", logo: "/images/brands/zircon.svg" },
  { id: 6, name: "Nexora Health", logo: "/images/brands/nexora.svg" },
  { id: 7, name: "Helios Power", logo: "/images/brands/helios.svg" },
  { id: 8, name: "Krestel Group" },
];

export default function BrandTrustSection() {
  const row1 = TRUSTED_BRANDS.slice(0, 4);
  const row2 = TRUSTED_BRANDS.slice(4, 8);

  const renderBrand = (brand: TrustedBrand) => (
    <div
      key={brand.id}
      title={brand.name}
      className="group flex items-center justify-center py-6 px-4 grayscale opacity-55 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
    >
      {brand.logo ? (
        <Image
          src={brand.logo}
          alt={brand.name}
          width={120}
          height={48}
          className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex items-center gap-2 transition-transform duration-300 group-hover:scale-105">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-7 h-7 shrink-0"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="28" height="28" rx="7" fill="#1F4EAA" />
            <path d="M10 9V23M10 16L20 9M14 13.5L21 23" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-headline text-sm font-extrabold tracking-tight text-[#1A1A1A]">
            KRESTEL
          </span>
        </div>
      )}
    </div>
  );

  return (
    <section
      id="brands-trust"
      className="relative z-10 w-full bg-[#FFFFFF] py-16 sm:py-24 border-b border-[#E2E8F0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-0">
          {/* Left Title Column with Vertical Divider */}
          <div className="lg:w-[270px] shrink-0 lg:pr-10 lg:border-r lg:border-[#E2E8F0] text-center lg:text-left">
            <h2 className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] leading-snug">
              Brands That
              <br className="hidden lg:inline" /> Trust Us
            </h2>
          </div>

          {/* Right Logo Grid (2 rows of 4 with subtle horizontal divider) */}
          <div className="flex-1 w-full lg:pl-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#E2E8F0]">
              {row1.map(renderBrand)}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4">
              {row2.map(renderBrand)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
