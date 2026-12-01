"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG, VISIBILITY_SERVICES } from "@/lib/data";
import { ArrowRight, ArrowUp, ArrowUpRight, MessageSquare } from "lucide-react";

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
    <footer className="w-full overflow-hidden">
      {/* Dark Typewriter Architectural Band */}
      <div className="w-full bg-[#0B0B0C] pt-16 sm:pt-20 overflow-hidden flex items-end justify-center select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-center">
          <div
            aria-label="Visibility and Power"
            className="font-headline font-black uppercase tracking-tight text-[#F5F4F0] text-[15vw] sm:text-[13vw] lg:text-[138px] leading-[0.78] -mb-1 sm:-mb-2 whitespace-nowrap min-h-[0.82em] flex items-end"
          >
            <span>{displayedText}</span>
            <span className="inline-block w-[0.06em] h-[0.75em] bg-[#1F4EAA] ml-2 mb-[0.04em] animate-pulse" />
          </div>
        </div>
      </div>

      {/* Warm Light Editorial Footer Grid */}
      <div className="w-full bg-[#F5F4F0] text-[#475569]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-[#E2E0DA]">
            {/* Left Brand Statement & Direct Action (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <Link href="/" className="inline-block mb-5" title="Peasiah Solutions - Home">
                  <Image
                    src="/logo/logo-c.png"
                    alt="Peasiah Solutions"
                    width={165}
                    height={38}
                    className="h-7 w-auto object-contain"
                  />
                </Link>
                <h3 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-[#0F172A]">
                  Engineered for authority.
                  <br />
                  <span className="text-[#1F4EAA]">Built to stay powered.</span>
                </h3>
                <p className="mt-3 text-sm text-[#475569] max-w-sm leading-relaxed">
                  Precision corporate brand visibility starting at ₦120,000, paired with
                  bench-tested build-on-request power hardware delivered anywhere within Nigeria.
                </p>
              </div>

              {/* Direct Inquiry Trigger */}
              <div className="max-w-sm">
                <a
                  href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions%2C%20I%20would%20like%20to%20make%20a%20direct%20inquiry%20about%20your%20Visibility%20or%20Power%20solutions."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-2.5 border-b border-[#0F172A]/25 hover:border-[#1F4EAA] text-sm font-medium text-[#0F172A] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#1F4EAA] transition-transform duration-300 group-hover:scale-110" />
                    <span>Start a direct WhatsApp inquiry</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#0F172A] group-hover:text-[#1F4EAA] transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <div className="mt-5 flex flex-wrap items-center gap-5 text-[11px] font-mono uppercase tracking-wider font-bold text-[#0F172A]">
                  <Link href="/visibility" className="hover:text-[#1F4EAA] transition-colors">
                    Visibility
                  </Link>
                  <Link href="/power" className="hover:text-[#1F4EAA] transition-colors">
                    Power
                  </Link>
                  <Link href="/work" className="hover:text-[#1F4EAA] transition-colors">
                    Works
                  </Link>
                  <Link href="/contact" className="hover:text-[#1F4EAA] transition-colors">
                    Contact
                  </Link>
                </div>
              </div>
            </div>

            {/* Navigation Column (2 cols) */}
            <div className="lg:col-span-2 flex flex-col gap-3">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#0F172A] font-bold mb-1">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm text-[#475569]">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About" },
                  { href: "/visibility", label: "Visibility" },
                  { href: "/power", label: "Power" },
                  { href: "/work", label: "Works" },
                  { href: "/contact", label: "Contact" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-[#1F4EAA] transition-colors inline-flex items-center gap-1 group"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#0F172A] font-bold mb-1">
                Visibility &amp; Power
              </h4>
              <ul className="space-y-2.5 text-sm text-[#475569]">
                {VISIBILITY_SERVICES.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/visibility/${svc.slug}`}
                      className="hover:text-[#1F4EAA] transition-colors inline-flex items-center gap-1 group"
                    >
                      <span>{svc.shortTitle}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/power"
                    className="hover:text-[#1F4EAA] transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>Power Hardware</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Lagos Hub & Inquiries Column (2 cols) */}
            <div className="lg:col-span-2 flex flex-col justify-between gap-6">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#0F172A] font-bold mb-3">
                  Lagos Hub
                </h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Delivering across all 36 Nigerian states &amp; FCT.
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-3 block text-xs font-semibold text-[#0F172A] hover:text-[#1F4EAA] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={`tel:${SITE_CONFIG.whatsappNumber}`}
                  className="mt-1.5 block text-xs font-mono font-bold text-[#1F4EAA] hover:underline"
                >
                  {SITE_CONFIG.whatsappNumber}
                </a>
              </div>

              {/* Clean Circular Stamp */}
              <div className="w-12 h-12 rounded-full border border-[#0F172A]/20 bg-white flex items-center justify-center shadow-sm">
                <Image
                  src="/logo/logomark-c.png"
                  alt="Peasiah Mark"
                  width={26}
                  height={26}
                  className="w-6 h-6 object-contain"
                />
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
              <span>© {new Date().getFullYear()} Peasiah Solutions. Engineered for Nigerian Enterprise.</span>
              <Link href="/privacy-notice" className="hover:text-[#0F172A] transition-colors">
                Privacy Notice
              </Link>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-bold text-[#0F172A] hover:text-[#1F4EAA] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
