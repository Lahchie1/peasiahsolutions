"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  MessageSquare,
  ArrowRight,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { VISIBILITY_SERVICES } from "@/lib/data";

// Navigation tabs directly route to their dedicated pages (Contact handled by Start A Conversation)
const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/visibility", label: "Visibility", hasDropdown: true },
  { href: "/power", label: "Power" },
  { href: "/work", label: "Works" },
];

export default function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileVisibilityOpen, setMobileVisibilityOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(false);
  const [isOpaque, setIsOpaque] = useState(false);

  // Animate nav bar into view:
  // "The nav bar animating into the view should begin when the homepage is fully revealed before the scroll animation begins."
  useEffect(() => {
    if (!isHomePage) {
      const timer = setTimeout(() => setNavVisible(true), 300);
      return () => clearTimeout(timer);
    }

    // On homepage: wait for SplitScreenIntro to complete and dispatch 'homepage-revealed'
    const handleReveal = () => {
      setNavVisible(true);
    };

    window.addEventListener("homepage-revealed", handleReveal);

    // Fallback safety timeout if event already fired
    const safetyTimer = setTimeout(() => {
      setNavVisible(true);
    }, 3500);

    return () => {
      window.removeEventListener("homepage-revealed", handleReveal);
      clearTimeout(safetyTimer);
    };
  }, [isHomePage]);

  // Scroll detection:
  // On homepage: recalculate scroll progress directly from cinematic-showcase element.
  // isOpaque = true when progress >= 0.88 (hero resize begins), false when scrolled back up.
  // On other pages: opaque after 20px scroll.
  useEffect(() => {
    if (!isHomePage) {
      const handleScroll = () => setIsOpaque(window.scrollY > 20);
      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();
      return () => window.removeEventListener("scroll", handleScroll);
    }

    const handleScroll = () => {
      const el = document.getElementById("cinematic-showcase");
      if (!el) {
        setIsOpaque(window.scrollY > 20);
        return;
      }
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const scrolledFromTop = -rect.top;
      const progress = Math.min(1, Math.max(0, scrolledFromTop / totalScrollable));
      // White bg starts exactly when hero resize begins (88%), reverts when scrolled back
      setIsOpaque(progress >= 0.88);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        navVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      } ${
        isOpaque
          ? "bg-white/95 border-b border-[#E0E2E5] shadow-sm backdrop-blur-md py-3 text-[#1A1A1A]"
          : "bg-transparent border-b border-transparent py-4 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex md:grid md:grid-cols-3 items-center justify-between">
        {/* Left on Desktop: Minimal Desktop Nav Links | Left on Mobile: Brand Logo */}
        <div className="flex items-center md:justify-self-start">
          <Link
            href="/"
            className="flex md:hidden items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4EAA] rounded-[8px]"
            title="Peasiah Solutions - Home"
          >
            <Image
              src={isOpaque ? "/logo/logo-c.png" : "/logo/logo-w.png"}
              alt="Peasiah Solutions"
              width={160}
              height={40}
              className="h-7 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.hasDropdown && pathname.startsWith("/visibility"));

            if (link.hasDropdown) {
              return (
                <div key={link.label} className="relative group">
                  <Link
                    href={link.href}
                    className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest transition-all rounded-[8px] flex items-center gap-1.5 ${
                      isActive
                        ? isOpaque
                          ? "text-[#1F4EAA] font-bold bg-[#1F4EAA]/10"
                          : "text-[#3A6BC4] font-bold bg-white/10"
                        : isOpaque
                        ? "text-[#6B6D70] hover:text-[#1A1A1A] hover:bg-zinc-100"
                        : "text-zinc-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                  </Link>

                  {/* Dropdown Menu */}
                  <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 w-64 z-50">
                    <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xl p-2 text-[#0F172A]">
                      <Link
                        href="/visibility"
                        className="flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-headline font-bold uppercase tracking-wider text-[#1F4EAA] hover:bg-[#EBF2FF] transition-colors"
                      >
                        <span>Overview &amp; Packages</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <div className="my-1.5 border-t border-[#E2E8F0]" />
                      {VISIBILITY_SERVICES.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/visibility/${svc.slug}`}
                          className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                            pathname === `/visibility/${svc.slug}`
                              ? "bg-[#1F4EAA]/10 text-[#1F4EAA] font-semibold"
                              : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#1F4EAA]"
                          }`}
                        >
                          <span>{svc.shortTitle}</span>
                          <span className="text-[10px] font-mono text-zinc-400">
                            {svc.number}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest transition-all rounded-[8px] flex items-center ${
                  isActive
                    ? isOpaque
                      ? "text-[#1F4EAA] font-bold bg-[#1F4EAA]/10"
                      : "text-[#3A6BC4] font-bold bg-white/10"
                    : isOpaque
                    ? "text-[#6B6D70] hover:text-[#1A1A1A] hover:bg-zinc-100"
                    : "text-zinc-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>{link.label}</span>
              </Link>
            );
          })}
          </nav>
        </div>

        {/* Center on Desktop: Brand Logo */}
        <div className="hidden md:flex items-center justify-self-center">
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4EAA] rounded-[8px]"
            title="Peasiah Solutions - Home"
          >
            <Image
              src={isOpaque ? "/logo/logo-c.png" : "/logo/logo-w.png"}
              alt="Peasiah Solutions"
              width={160}
              height={40}
              className="h-7 sm:h-8 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
          </Link>
        </div>

        {/* Right: Action Area: Direct Inquiry + Start a Conversation */}
        <div className="hidden sm:flex items-center gap-3 md:justify-self-end">
          <a
            href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions%2C%20I%20would%20like%20to%20make%20a%20direct%20inquiry%20about%20your%20Visibility%20or%20Power%20solutions."
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono uppercase tracking-wider rounded-[8px] transition-all bg-transparent ${
              isOpaque
                ? "text-emerald-700 border border-emerald-600/40 hover:bg-emerald-50"
                : "text-emerald-400 border border-emerald-400/40 hover:bg-white/10"
            }`}
            title="Direct Inquiry on WhatsApp"
          >
            <span className="inline-flex overflow-hidden">
              <MessageSquare className="w-3.5 h-3.5 icon-fly" />
            </span>
            <span>Direct Inquiry</span>
          </a>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 px-4 py-2 text-xs font-headline font-semibold uppercase tracking-wider text-white bg-[#1F4EAA] hover:bg-[#183D88] transition-all rounded-[8px] shadow-sm hover:shadow-[0_0_20px_rgba(31,78,170,0.4)]"
          >
            <span>Start A Conversation</span>
            <span className="inline-flex overflow-hidden">
              <ArrowRight className="w-3.5 h-3.5 icon-fly" />
            </span>
          </Link>
        </div>

        {/* Mobile Menu Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions%2C%20I%20would%20like%20to%20make%20a%20direct%20inquiry%20about%20your%20Visibility%20or%20Power%20solutions."
            target="_blank"
            rel="noopener noreferrer"
            className={`min-h-[40px] min-w-[40px] flex items-center justify-center p-2 rounded-[8px] border ${
              isOpaque
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-emerald-950/40 text-emerald-400 border-emerald-500/30"
            }`}
            aria-label="Direct Inquiry"
          >
            <MessageSquare className="w-4 h-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`min-h-[40px] min-w-[40px] flex items-center justify-center p-2 rounded-[8px] border ${
              isOpaque
                ? "text-[#1A1A1A] bg-zinc-100 border-[#E0E2E5]"
                : "text-zinc-300 hover:text-white bg-white/5 border-white/10"
            }`}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E0E2E5] bg-white px-5 pt-4 pb-8 shadow-xl animate-fade-in text-[#1A1A1A]">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.hasDropdown && pathname.startsWith("/visibility"));

              if (link.hasDropdown) {
                return (
                  <div key={link.label}>
                    <button
                      type="button"
                      onClick={() => setMobileVisibilityOpen(!mobileVisibilityOpen)}
                      aria-expanded={mobileVisibilityOpen}
                      className={`w-full px-3 py-3 rounded-[8px] text-sm font-mono uppercase tracking-wider flex items-center justify-between ${
                        isActive
                          ? "bg-[#1F4EAA]/10 text-[#1F4EAA] font-bold border border-[#1F4EAA]/20"
                          : "text-[#6B6D70] hover:bg-zinc-100 hover:text-[#1A1A1A]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileVisibilityOpen ? "rotate-180 text-[#1F4EAA]" : "text-zinc-400"
                        }`}
                      />
                    </button>
                    {mobileVisibilityOpen && (
                      <div className="pl-4 mt-1 mb-2 space-y-1 border-l-2 border-[#1F4EAA]/30 ml-3">
                        <Link
                          href="/visibility"
                          className="block px-3 py-2 text-xs font-semibold text-[#1F4EAA] hover:bg-[#EBF2FF] rounded-lg"
                        >
                          Overview &amp; Packages
                        </Link>
                        {VISIBILITY_SERVICES.map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/visibility/${svc.slug}`}
                            className="block px-3 py-1.5 text-xs text-[#475569] hover:text-[#1F4EAA] rounded-lg"
                          >
                            {svc.shortTitle}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div key={link.label}>
                  <Link
                    href={link.href}
                    className={`px-3 py-3 rounded-[8px] text-sm font-mono uppercase tracking-wider flex items-center justify-between ${
                      isActive
                        ? "bg-[#1F4EAA]/10 text-[#1F4EAA] font-bold border border-[#1F4EAA]/20"
                        : "text-[#6B6D70] hover:bg-zinc-100 hover:text-[#1A1A1A]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-[#E0E2E5] space-y-3">
            <a
              href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions%2C%20I%20would%20like%20to%20make%20a%20direct%20inquiry%20about%20your%20Visibility%20or%20Power%20solutions."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-[8px] bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-xs uppercase font-semibold"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>Direct Inquiry</span>
            </a>
            <Link
              href="/contact"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-[8px] bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline font-bold text-xs uppercase tracking-wider shadow-md"
            >
              <span>Submit Project Specification</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E0E2E5] text-[11px] font-mono text-[#6B6D70] flex flex-col gap-1">
            <span>Email: info@peasiahsolutions.com.ng</span>
            <span>Tel: 08066726631 / +234 806 672 6631</span>
            <span>HQ: Lagos State, Nigeria • Dispatching Nationwide</span>
          </div>
        </div>
      )}
    </header>
  );
}
