"use client";

import React from "react";
import Image from "next/image";

interface TrustedBrand {
  id: string;
  name: string;
  greyLogo: string;
  colorLogo?: string;
}

const TRUSTED_BRANDS: TrustedBrand[] = [
  {
    id: "xcglobal",
    name: "XC Global",
    greyLogo: "/brands/xcglobal-g.svg",
    colorLogo: "/brands/xcglobal-c.svg",
  },
  {
    id: "altisure",
    name: "Altisure Insurance Brokers",
    greyLogo: "/brands/altisure-g.svg",
    colorLogo: "/brands/altisure-c.svg",
  },
  {
    id: "dealrs",
    name: "Dealrs",
    greyLogo: "/brands/dealrs-g.svg",
    colorLogo: "/brands/dealrs-c.svg",
  },
  {
    id: "emax",
    name: "Emax",
    greyLogo: "/brands/emax-g.svg",
    colorLogo: "/brands/emax-c.svg",
  },
  {
    id: "gonow",
    name: "GoNow",
    greyLogo: "/brands/gonow-g.svg",
    colorLogo: "/brands/gonow-c.svg",
  },
  {
    id: "livesmart",
    name: "LiveSmart",
    greyLogo: "/brands/livesmart-g.svg",
    colorLogo: "/brands/livesmart-c.svg",
  },
  {
    id: "novotech",
    name: "Novotech",
    greyLogo: "/brands/novotech-g.svg",
    colorLogo: "/brands/novotech-c.png",
  },
  {
    id: "omes",
    name: "Omes",
    greyLogo: "/brands/omes-g.svg",
    colorLogo: "/brands/omes-c.svg",
  },
  {
    id: "orilifestyle",
    name: "Ori Lifestyle",
    greyLogo: "/brands/orilifestyle-g.svg",
    colorLogo: "/brands/orilifestyle-c.svg",
  },
  {
    id: "superagent",
    name: "SuperAgent",
    greyLogo: "/brands/superagent-g.svg",
    colorLogo: "/brands/superagent-c.svg",
  },
];

export default function BrandTrustSection() {
  const row1 = TRUSTED_BRANDS.slice(0, 5);
  const row2 = TRUSTED_BRANDS.slice(5, 10);

  const renderBrand = (brand: TrustedBrand) => (
    <div
      key={brand.id}
      title={brand.name}
      className="group relative flex items-center justify-center py-6 px-4 cursor-default"
    >
      <div className="relative h-9 sm:h-10 w-28 sm:w-32 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <Image
          src={brand.greyLogo}
          alt={`${brand.name} logo`}
          fill
          sizes="128px"
          className={`object-contain opacity-100 transition-all duration-300 ${
            brand.colorLogo
              ? "group-hover:opacity-0"
              : "group-hover:brightness-50 group-hover:contrast-125"
          }`}
        />
        {brand.colorLogo && (
          <Image
            src={brand.colorLogo}
            alt={`${brand.name} logo`}
            fill
            sizes="128px"
            className="object-contain opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        )}
      </div>
    </div>
  );

  return (
    <section
      id="brands-trust"
      className="relative z-10 w-full bg-[#FFFFFF] pt-4 sm:pt-6 pb-14 sm:pb-20 -mt-10 sm:-mt-16 border-b border-[#E2E8F0]"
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

          {/* Right Logo Grid */}
          <div className="flex-1 w-full lg:pl-10">
            {/* Mobile: 2 vertical columns (top group left, bottom group right) with vertical center divider */}
            <div className="grid grid-cols-2 divide-x divide-[#E2E8F0] sm:hidden">
              <div className="flex flex-col">{row1.map(renderBrand)}</div>
              <div className="flex flex-col">{row2.map(renderBrand)}</div>
            </div>

            {/* Desktop / Tablet: 2 horizontal rows of 5 with horizontal divider */}
            <div className="hidden sm:block">
              <div className="grid grid-cols-5 border-b border-[#E2E8F0]">
                {row1.map(renderBrand)}
              </div>
              <div className="grid grid-cols-5">
                {row2.map(renderBrand)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
