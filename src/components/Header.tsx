"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/lib/data";
import {
  Menu,
  X,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
} from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  {
    href: "/visibility",
    label: "Visibility",
    badge: "Primary",
    badgeColor: "bg-brand-primary-pale text-brand-primary border-brand-primary/20",
  },
  {
    href: "/power",
    label: "Power",
    badge: "Supply Only",
    badgeColor: "bg-brand-secondary-pale text-brand-secondary-dark border-brand-secondary/20",
  },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white transition-all duration-200">
      {/* Top Institutional Operational Telemetry Ribbon */}
      <div className="bg-[#121315] text-[#E0E2E5] text-[11px] font-mono tracking-wider py-1.5 px-4 border-b border-[#25282C]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap scrollbar-none py-0.5">
            <span className="inline-flex items-center gap-1.5 text-white font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              NIGERIA-WIDE DELIVERY
            </span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-300">
              MIN. VISIBILITY ENGAGEMENT:{" "}
              <strong className="text-white font-semibold">₦120,000</strong>
            </span>
            <span className="text-zinc-600 hidden sm:inline">/</span>
            <span className="text-zinc-300 hidden sm:inline">
              POWER: <span className="text-amber-400 font-medium">SUPPLY ONLY</span> (NO INSTALLATION)
            </span>
            <span className="text-zinc-600 hidden md:inline">/</span>
            <span className="text-zinc-400 hidden md:inline">RC VERIFIED ENTERPRISE</span>
          </div>
          <div className="hidden lg:flex items-center gap-4 text-zinc-400 whitespace-nowrap text-[10px]">
            <span>HQ: LAGOS STATE</span>
            <span className="text-zinc-600">•</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              DIRECT DESK ACTIVE
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full border-b transition-colors ${
          scrolled ? "border-brand-border bg-white/95 backdrop-blur-md shadow-subtle" : "border-brand-border bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo / Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          >
            <div className="w-10 h-10 rounded-sm bg-brand-primary flex items-center justify-center text-white font-headline font-bold text-lg shadow-sm transition-transform group-hover:scale-105">
              <span className="tracking-tighter">P</span>
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full -ml-0.5 mt-2"></span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-lg tracking-tight text-brand-text leading-none uppercase">
                Peasiah
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-brand-secondary font-medium uppercase mt-0.5">
                Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-sm flex items-center gap-1.5 ${
                    isActive
                      ? "text-brand-primary font-semibold bg-brand-primary-pale/60"
                      : "text-zinc-600 hover:text-brand-text hover:bg-zinc-100/70"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span
                      className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border leading-none font-semibold ${link.badgeColor}`}
                    >
                      {link.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-primary rounded-full"></span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Area: WhatsApp CTA + Get in Touch */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20am%20enquiring%20from%20your%20website.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300 transition-colors"
              title="Chat directly on WhatsApp: 08066726631"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp Direct</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-headline font-semibold uppercase tracking-wider text-white bg-brand-primary hover:bg-brand-primary-dark transition-colors rounded-sm shadow-sm"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={`https://wa.me/2348066726631`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200"
              aria-label="WhatsApp Direct"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded text-zinc-700 hover:bg-zinc-100 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-brand-border bg-white px-4 pt-3 pb-6 shadow-xl animate-fade-in">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-3 rounded-md text-base font-medium flex items-center justify-between ${
                    isActive
                      ? "bg-brand-primary text-white font-semibold"
                      : "text-zinc-800 hover:bg-zinc-100"
                  }`}
                >
                  <span className="font-headline">{link.label}</span>
                  {link.badge && (
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                        isActive
                          ? "bg-white/20 text-white border-white/30"
                          : link.badgeColor
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-brand-border space-y-2.5">
            <a
              href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20am%20enquiring%20from%20your%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded bg-emerald-600 text-white font-semibold text-sm shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Direct (08066726631)</span>
            </a>
            <Link
              href="/contact"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded bg-brand-primary text-white font-headline font-semibold text-sm uppercase tracking-wider shadow-sm"
            >
              <span>Submit Project Specification</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-mono text-zinc-500 flex flex-col gap-1">
            <span>Email: info@peasiahsolutions.com.ng</span>
            <span>Tel: 08066726631 / +234 806 672 6631</span>
            <span>HQ: Lagos State, Nigeria • Dispatching Nationwide</span>
          </div>
        </div>
      )}
    </header>
  );
}
