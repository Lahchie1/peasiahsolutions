"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG, VISIBILITY_SERVICES } from "@/lib/data";
import { ArrowRight, ArrowUp, MessageSquare } from "lucide-react";

const TYPEWRITER_WORDS = ["VISIBILITY", "POWER"];

export default function Footer() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("VISIBILITY");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = TYPEWRITER_WORDS[wordIndex];

    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && displayedText === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedText === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % TYPEWRITER_WORDS.length);
      }, 280);
    } else {
      const speed = isDeleting ? 65 : 105;
      timeout = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? currentWord.slice(0, prev.length - 1)
            : currentWord.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, wordIndex]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full relative">
      {/* 1. OVERLAPPING DARK SHOWCASE CARD (Visibility & Power Typewriter) */}
      <div className="absolute top-0 left-0 right-0 -translate-y-1/2 z-20">
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl bg-[#1F4EAA] border border-white/15 p-8 sm:p-12 shadow-2xl overflow-hidden">
            {/* Subtle Royal Blue Atmospheric Glow */}
            <div
              className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full opacity-40"
              style={{
                background:
                  "radial-gradient(circle, rgba(31, 78, 170, 0.55) 0%, transparent 70%)",
                filter: "blur(50px)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <h3 className="font-headline text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Be Seen. Stay Powered.
                </h3>
                <p className="mt-2.5 text-sm text-blue-100 max-w-md leading-relaxed">
                  Precision digital presence paired with quality assurance checked energy systems engineered for
                  Nigerian commercial resilience.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="group w-full sm:w-auto justify-center px-5 py-2.5 bg-white hover:bg-zinc-100 text-[#0F172A] font-headline text-xs font-bold uppercase tracking-wider rounded-lg transition-all inline-flex items-center gap-2"
                  >
                    <span>Start a Conversation</span>
                    <span className="inline-flex overflow-hidden">
                      <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                    </span>
                  </Link>
                  <a
                    href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions%2C%20I%20would%20like%20to%20make%20a%20direct%20inquiry%20about%20your%20Visibility%20or%20Power%20solutions."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full sm:w-auto justify-center px-5 py-2.5 bg-transparent hover:bg-white/10 text-white border border-white/30 font-headline text-xs font-semibold uppercase tracking-wider rounded-lg transition-all inline-flex items-center gap-2"
                  >
                    <span className="inline-flex overflow-hidden">
                      <MessageSquare className="w-3.5 h-3.5 icon-fly" />
                    </span>
                    <span>Direct Inquiry</span>
                  </a>
                </div>
              </div>

              {/* Right: VISIBILITY / POWER Typewriter Animation */}
              <div className="lg:col-span-6 flex items-center lg:justify-end select-none">
                <div
                  aria-label="Visibility and Power"
                  className="font-headline font-black uppercase tracking-tight text-white text-5xl sm:text-6xl md:text-7xl leading-none flex items-center min-h-[1.1em]"
                >
                  <span>{displayedText}</span>
                  <span className="inline-block w-[4px] h-[0.85em] bg-white/85 ml-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. BOTTOM DARK FOOTER INFO (Matching Reference Layout) */}
      <div className="w-full bg-[#050608] text-zinc-400 pt-[260px] sm:pt-60 pb-12 -mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Left Brand Info (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <Link href="/" className="inline-block mb-4" title="Peasiah Solutions - Home">
                  <Image
                    src="/logo/logo-w.png"
                    alt="Peasiah Solutions"
                    width={160}
                    height={38}
                    className="h-7 w-auto object-contain"
                  />
                </Link>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
                  Lagos Hub
                  <br />
                  Delivering across all 36 Nigerian states &amp; FCT.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block text-zinc-500 mb-1">Phone number</span>
                  <a
                    href={`tel:${SITE_CONFIG.whatsappNumber}`}
                    className="text-zinc-200 font-medium hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.whatsappNumber}
                  </a>
                </div>
                <div>
                  <span className="block text-zinc-500 mb-1">Email</span>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-zinc-200 font-medium hover:text-white transition-colors break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links, Visibility & Legal — 3 Columns on Mobile, lg:contents on Desktop */}
            <div className="grid grid-cols-3 gap-4 lg:contents">
              {/* Quick Links (2 cols) */}
              <div className="lg:col-span-2">
                <h4 className="text-xs font-semibold text-white mb-4">Quick links</h4>
                <ul className="space-y-2.5 text-xs">
                  {[
                    { href: "/", label: "Home" },
                    { href: "/about", label: "About" },
                    { href: "/visibility", label: "Visibility" },
                    { href: "/power", label: "Power" },
                    { href: "/power#solar-calculator", label: "Solar Packages" },
                    { href: "/work", label: "Works" },
                    { href: "/contact", label: "Contact" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="hover:text-white transition-colors">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visibility Divisions (3 cols) */}
              <div className="lg:col-span-3">
                <h4 className="text-xs font-semibold text-white mb-4">Visibility</h4>
                <ul className="space-y-2.5 text-xs">
                  {VISIBILITY_SERVICES.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        href={`/visibility/${svc.slug}`}
                        className="hover:text-white transition-colors"
                      >
                        {svc.shortTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Legal & Actions (2 cols) */}
              <div className="lg:col-span-2">
                <h4 className="text-xs font-semibold text-white mb-4">Legal</h4>
                <ul className="space-y-2.5 text-xs">
                  <li>
                    <Link href="/privacy-notice" className="hover:text-white transition-colors">
                      Privacy notice
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions%2C%20I%20would%20like%20to%20make%20a%20direct%20inquiry."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      WhatsApp desk
                    </a>
                  </li>
                  <li className="pt-2">
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className="group inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
                    >
                      <span>Back to top</span>
                      <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 text-center text-xs text-zinc-500">
            © {new Date().getFullYear()} Peasiah Solutions. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
