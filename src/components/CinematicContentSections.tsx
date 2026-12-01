"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { POWER_PRODUCTS, SITE_CONFIG } from "@/lib/data";
import {
  ArrowRight,
  ArrowUpRight,
  MessageSquare,
  Sparkles,
  Scale,
  ShieldCheck,
  TrendingUp,
  Palette,
  Share2,
  Film,
  Code2,
  Megaphone,
  Zap,
  Battery,
  Gauge,
  Bike,
  Fan,
  HardDrive,
  Wrench,
} from "lucide-react";

const PeasiahStar3D = dynamic(() => import("./PeasiahStar3D"), { ssr: false });

/* ─────────────────────────────────────────────────────────────
   CARD DATA
   ───────────────────────────────────────────────────────────── */
const visibilityCards = [
  {
    id: "brand-identity",
    title: "Brand Identity",
    icon: Palette,
    image: "/images/scenes/scene-02-brand.jpg",
    bullets: [
      "Logo design",
      "Brand identity guideline",
      "Mockups / Brand Asset designs",
    ],
  },
  {
    id: "social-media",
    title: "SOCIAL MEDIA KIT",
    icon: Share2,
    image: "/images/scenes/scene-03-corporate.jpg",
    bullets: [
      "Still graphics",
      "Carousels",
      "Reels / video graphics / edits",
    ],
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    icon: Film,
    image: "/images/scenes/scene-01-intro.jpg",
    bullets: [
      "Explainer videos",
      "Logo / Title reveal",
      "UI & App animation",
    ],
  },
  {
    id: "web-app",
    title: "Web/App Development",
    icon: Code2,
    image: "/images/scenes/scene-04-mobile.jpg",
    bullets: [
      "Static Websites",
      "Dynamic & Multi-Page Applications (MPAs) / CMS & E-Commerce Platforms",
      "Native / Cross-Platform App development",
      "Hybrid / Desktop App development",
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: Megaphone,
    image: "/images/scenes/scene-05-platforms.jpg",
    bullets: [
      "Campaign Strategy & Paid Media",
      "Conversion Funnel & Telemetry",
      "Targeted Commercial Lead Generation",
    ],
  },
];

const powerIcons = [Zap, Battery, Gauge, Bike, Fan, HardDrive, Wrench];

const powerCategories = POWER_PRODUCTS.map((prod, idx) => ({
  id: prod.id,
  title: prod.title,
  icon: powerIcons[idx % powerIcons.length],
  image: prod.image,
  imageAlt: prod.imageAlt,
  specsLine: prod.specs.slice(0, 3).map((s) => s.value).join(" | "),
}));

const clientTestimonials = [
  {
    company: "Krestel Logistics",
    initials: "KL",
    name: "Tunde Adeyemi",
    role: "Managing Director, Ikeja",
    quote:
      "Peasiah overhauled our entire brand identity and dispatch portal in four weeks. Enterprise clients now treat us like a Tier-1 carrier before we even walk into the room.",
  },
  {
    company: "Vanguard Clinics",
    initials: "VC",
    name: "Dr. Ngozi Okafor",
    role: "Medical Director, Abuja",
    quote:
      "Our diagnostic lab runs 14 hours daily without diesel noise. The 10kVA LiFePO4 bank arrived crated, bench-tested, and ready for our facility engineer.",
  },
  {
    company: "ZaraPay Micro",
    initials: "ZP",
    name: "Chinedu Eze",
    role: "Head of Growth, Victoria Island",
    quote:
      "Zero fluff, zero missed milestones. Their visibility team shipped our web application and social kit on the exact date written into our contract.",
  },
  {
    company: "AgroCore Farms",
    initials: "AF",
    name: "Ibrahim Musa",
    role: "Operations Lead, Kano",
    quote:
      "Waybill tracking from Lagos to Kano was transparent from dispatch to delivery. Our cold-room inverter setup has handled grid fluctuations effortlessly.",
  },
  {
    company: "Dune Retail",
    initials: "DR",
    name: "Amaka Nwosu",
    role: "Founder, Lekki Phase 1",
    quote:
      "Direct WhatsApp access to the actual engineer building our e-commerce platform saved us weeks of back-and-forth. Enquiries doubled in the first month.",
  },
  {
    company: "Apex Legal",
    initials: "AL",
    name: "Barr. Femi Adesina",
    role: "Senior Partner, Ikoyi",
    quote:
      "Our corporate profile and website finally match the calibre of transactions we close. Clean typography, fast load times, and complete clarity in scope.",
  },
  {
    company: "Nile Foods",
    initials: "NF",
    name: "Sadiq Bello",
    role: "Plant Manager, Kaduna",
    quote:
      "They told us upfront what power capacity our packaging line needed and what it wouldn't carry. That honesty in scope is rare in the Nigerian hardware market.",
  },
  {
    company: "Crestline Media",
    initials: "CM",
    name: "Kemi Balogun",
    role: "Creative Lead, Surulere",
    quote:
      "From motion graphics to our studio backup power station, Peasiah gave us both the client-facing polish and the uptime to deliver on tight broadcast deadlines.",
  },
];

/* ─────────────────────────────────────────────────────────────
   INDICATOR SYSTEM (Shared between Visibility & Power)
   ───────────────────────────────────────────────────────────── */
function CardIndicator({
  total,
  activeIndex,
  color,
  trackColor = "#E0E2E5",
  exitProgress,
  entryProgress = 1,
  showExitPath = false,
  onSelectCard,
}: {
  total: number;
  activeIndex: number;
  progress?: number;
  color: string;
  trackColor?: string;
  exitProgress: number;
  entryProgress?: number;
  showExitPath?: boolean;
  onSelectCard?: (index: number) => void;
}) {
  const segW = 48;
  const barH = 6;
  const gap = 4;
  const totalW = total * segW + (total - 1) * gap;
  const circleSize = 10;
  const circleR = circleSize / 2;
  const circleGap = 10;

  const getDotTarget = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(total - 1, idx));
      const isLast = clamped === total - 1;
      const segLeft = clamped * (segW + gap);
      return {
        x: isLast ? totalW + circleGap : segLeft + segW / 2 - circleR,
        y: isLast ? (barH - circleSize) / 2 : barH + circleGap,
      };
    },
    [total, segW, gap, totalW, circleGap, circleR, barH, circleSize]
  );

  const dotRef = useRef<HTMLDivElement>(null);
  const currentPosRef = useRef(getDotTarget(activeIndex));
  const prevIndexRef = useRef(activeIndex);
  const animRafRef = useRef(0);

  useEffect(() => {
    const el = dotRef.current;
    if (!el) return;

    if (prevIndexRef.current === activeIndex) {
      const target = getDotTarget(activeIndex);
      currentPosRef.current = target;
      el.style.left = `${target.x}px`;
      el.style.top = `${target.y}px`;
      return;
    }

    const from = { ...currentPosRef.current };
    const to = getDotTarget(activeIndex);
    prevIndexRef.current = activeIndex;

    const duration = 260;
    const startTime = performance.now();
    const arcRadius = Math.max(18, Math.abs(to.x - from.x) * 0.5);

    cancelAnimationFrame(animRafRef.current);
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const x = from.x + (to.x - from.x) * eased;
      /* Downward semi-circular arc (+Y) between indicators */
      const y = from.y + (to.y - from.y) * eased + Math.sin(eased * Math.PI) * arcRadius;

      currentPosRef.current = { x, y };
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;

      if (t < 1) {
        animRafRef.current = requestAnimationFrame(tick);
      }
    };
    animRafRef.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animRafRef.current);
  }, [activeIndex, getDotTarget]);

  /* Invisible exit trajectory from Visibility fullstop down toward Power section (half speed) */
  const p0x = totalW + circleGap + circleR;
  const p0y = barH / 2;
  const p1x = totalW + circleGap + 42;
  const p1y = p0y + 95;
  const p2x = totalW * 0.5;
  const p2y = p0y + 190;

  const t = Math.max(0, Math.min(1, exitProgress));
  const inv = 1 - t;
  const curveX = inv * inv * p0x + 2 * inv * t * p1x + t * t * p2x;
  const curveY = inv * inv * p0y + 2 * inv * t * p1y + t * t * p2y;

  const exitTranslateX = showExitPath && t > 0 ? curveX - p0x : 0;
  const exitTranslateY = showExitPath && t > 0 ? curveY - p0y : t * 140;

  /* Entry drop into Power section starting point under the first indicator */
  const entryClamped = Math.max(0, Math.min(1, entryProgress));
  const entryOffsetY = (1 - entryClamped) * -520;
  const entryOffsetX = Math.sin(entryClamped * Math.PI) * -32;

  return (
    <div className="flex flex-col items-center mt-8" style={{ width: totalW }}>
      <div className="relative overflow-visible" style={{ width: totalW, height: barH + circleGap + circleSize }}>
        {/* Rectangular indicator bar — 4px gap, clickable to scroll to slide */}
        <div className="relative flex" style={{ gap, height: barH }}>
          {Array.from({ length: total }).map((_, i) => {
            const isFilled = i <= activeIndex;
            return (
              <button
                key={i}
                type="button"
                onClick={() => onSelectCard?.(i)}
                aria-label={`Scroll to slide ${i + 1}`}
                className="relative overflow-hidden rounded-[2px] cursor-pointer focus:outline-none"
                style={{
                  width: segW,
                  height: barH,
                  backgroundColor: trackColor,
                }}
              >
                <div
                  className="absolute inset-y-0 left-0 rounded-[2px] transition-[width] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    width: isFilled ? "100%" : "0%",
                    backgroundColor: color,
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* 10px circle: no visible path, arcs between indicators, fullstop on last slide, enters/exits cleanly */}
        <div
          ref={dotRef}
          className="absolute z-20 rounded-full pointer-events-none"
          style={{
            width: circleSize,
            height: circleSize,
            backgroundColor: color,
            top: currentPosRef.current.y,
            left: currentPosRef.current.x,
            transform: `translate3d(${exitTranslateX + entryOffsetX}px, ${exitTranslateY + entryOffsetY}px, 0)`,
            opacity: t > 0.92 ? Math.max(0, 1 - (t - 0.92) / 0.08) : 1,
          }}
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   PINNED CARD CAROUSEL (Centered Peek Carousel)
   ───────────────────────────────────────────────────────────── */
function PinnedCardCarousel<
  T extends { id: string; title: string; icon: React.ComponentType<{ className?: string }> },
>({
  cards,
  color,
  trackColor,
  inView,
  renderCard,
  headerContent,
  scrollProgress,
  exitProgress,
  entryProgress = 1,
  showExitPath = false,
  onSelectCard,
}: {
  cards: T[];
  color: string;
  trackColor?: string;
  inView: boolean;
  renderCard: (card: T, isActive: boolean) => React.ReactNode;
  headerContent: React.ReactNode;
  scrollProgress: number;
  exitProgress: number;
  entryProgress?: number;
  showExitPath?: boolean;
  onSelectCard?: (index: number) => void;
}) {
  const count = cards.length;
  const activeIndex = Math.min(count - 1, Math.floor(scrollProgress * count));
  const cardGap = 24;

  return (
    <div className="relative z-10 w-full flex flex-col items-center">
      <div
        className={`max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {headerContent}
      </div>

      {/* Centered Peek Carousel Viewport */}
      <div
        className={`w-full overflow-hidden mt-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div
          className="flex items-stretch transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            gap: cardGap,
            transform: `translateX(calc(50% - ${activeIndex} * (min(520px, 76vw) + ${cardGap}px) - min(520px, 76vw) / 2))`,
          }}
        >
          {cards.map((card, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={card.id}
                onClick={() => onSelectCard?.(idx)}
                style={{ width: "min(520px, 76vw)" }}
                className={`shrink-0 cursor-pointer transition-all duration-300 ease-out ${
                  isActive ? "opacity-100 scale-100" : "opacity-50 scale-[0.95] hover:opacity-75"
                }`}
              >
                {renderCard(card, isActive)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Shared Indicator */}
      <CardIndicator
        total={count}
        activeIndex={activeIndex}
        progress={scrollProgress}
        color={color}
        trackColor={trackColor}
        exitProgress={exitProgress}
        entryProgress={entryProgress}
        showExitPath={showExitPath}
        onSelectCard={onSelectCard}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────────────────────────────── */
export default function CinematicContentSections() {
  const [aboutInView, setAboutInView] = useState(false);
  const [arrowDrop, setArrowDrop] = useState(0);
  const [visInView, setVisInView] = useState(false);
  const [visProgress, setVisProgress] = useState(0);
  const [visExit, setVisExit] = useState(0);
  const [powerInView, setPowerInView] = useState(false);
  const [powerProgress, setPowerProgress] = useState(0);
  const [powerExit, setPowerExit] = useState(0);
  const [powerEntry, setPowerEntry] = useState(0);
  const [whyInView, setWhyInView] = useState(false);
  const [testiInView, setTestiInView] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [ctaInView, setCtaInView] = useState(false);

  const aboutRef = useRef<HTMLDivElement>(null);
  const visRef = useRef<HTMLDivElement>(null);
  const powerRef = useRef<HTMLDivElement>(null);
  const whyRef = useRef<HTMLDivElement>(null);
  const testiRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const aboutDropRef = useRef(0);

  useEffect(() => {
    const handleArrowDrop = (e: Event) => {
      const progress = (e as CustomEvent<{ progress: number }>).detail?.progress ?? 0;
      setArrowDrop(progress);
      if (progress > 0.08) setAboutInView(true);
    };
    window.addEventListener("brand-arrow-drop", handleArrowDrop);

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const wH = window.innerHeight;

        /* About Us pinned progress */
        const aboutEl = aboutRef.current;
        if (aboutEl) {
          const r = aboutEl.getBoundingClientRect();
          const scrollable = Math.max(1, aboutEl.offsetHeight - wH);
          if (r.top <= wH * 0.85 && r.bottom > 80) setAboutInView(true);
          else if (r.top > wH * 0.98) setAboutInView(false);

          const scrolled = Math.max(0, -r.top);
          const drop = Math.min(1, scrolled / scrollable);
          aboutDropRef.current = drop;
        }

        /* Visibility pinned card progress */
        const visEl = visRef.current;
        if (visEl) {
          const r = visEl.getBoundingClientRect();
          if (r.top <= wH * 0.9 && r.bottom > 80) setVisInView(true);
          const scrollable = Math.max(1, visEl.offsetHeight - wH);
          const scrolled = Math.max(0, -r.top);
          const raw = Math.min(1, scrolled / scrollable);
          /* 78% of scroll = card reveal, last 22% = half-speed exit circle travel along path */
          if (raw <= 0.78) {
            setVisProgress(Math.min(1, raw / 0.78));
            setVisExit(0);
          } else {
            setVisProgress(1);
            setVisExit(Math.min(1, (raw - 0.78) / 0.22));
          }
        }

        /* Power Solutions pinned card progress + entry dot drop */
        const powerEl = powerRef.current;
        if (powerEl) {
          const r = powerEl.getBoundingClientRect();
          if (r.top <= wH * 0.9 && r.bottom > 80) setPowerInView(true);

          const scrollable = Math.max(1, powerEl.offsetHeight - wH);
          const scrolled = Math.max(0, -r.top);
          const raw = Math.min(1, scrolled / scrollable);

          /* Dot enters Power section and visibly travels down to its starting point under the indicator */
          const entryT =
            r.top > 0
              ? Math.max(0, Math.min(0.45, ((wH * 0.45 - r.top) / (wH * 0.45)) * 0.45))
              : Math.min(1, 0.45 + (raw / 0.14) * 0.55);
          setPowerEntry(entryT);

          if (raw <= 0.14) {
            setPowerProgress(0);
            setPowerExit(0);
          } else if (raw <= 0.9) {
            setPowerProgress(Math.min(1, (raw - 0.14) / (0.9 - 0.14)));
            setPowerExit(0);
          } else {
            setPowerProgress(1);
            setPowerExit(Math.min(1, (raw - 0.9) / 0.1));
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    /* IntersectionObserver for sections */
    const targets: Array<[React.RefObject<HTMLDivElement | null>, React.Dispatch<React.SetStateAction<boolean>>]> = [
      [visRef, setVisInView],
      [powerRef, setPowerInView],
      [whyRef, setWhyInView],
      [testiRef, setTestiInView],
      [ctaRef, setCtaInView],
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const match = targets.find(([ref]) => ref.current === entry.target);
          if (match && entry.isIntersecting) match[1](true);
        });
      },
      { threshold: 0.1 }
    );
    targets.forEach(([ref]) => { if (ref.current) observer.observe(ref.current); });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("brand-arrow-drop", handleArrowDrop);
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToCard = useCallback(
    (
      sectionEl: HTMLDivElement | null,
      index: number,
      total: number,
      cardFraction: number,
      startFraction = 0
    ) => {
      if (!sectionEl) return;
      const wH = window.innerHeight;
      const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, sectionEl.offsetHeight - wH);
      const targetProgress = (index + 0.35) / total;
      const targetRaw = Math.min(
        cardFraction,
        startFraction + targetProgress * (cardFraction - startFraction)
      );
      window.scrollTo({
        top: sectionTop + targetRaw * scrollable,
        behavior: "smooth",
      });
    },
    []
  );

  return (
    <div className="w-full bg-[#FFFFFF] text-[#1A1A1A]">
      {/* ═══════════════════════════════════════════════════════
          SECTION A — ABOUT THE BRAND (Pinned)
          ═══════════════════════════════════════════════════════ */}
      <div
        id="about-section"
        ref={aboutRef}
        className="relative z-20 w-full bg-[#1F4EAA] text-white"
        style={{ height: "118vh" }}
      >
        <div className="sticky top-0 min-h-screen w-full flex items-center overflow-hidden py-20 sm:py-24">
          <div
            className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-300"
            style={{
              transform: `scaleX(${0.2 + arrowDrop * 0.8})`,
              opacity: arrowDrop > 0.02 ? Math.min(1, arrowDrop * 1.2) : 0,
            }}
          />
          <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col gap-6">
                <h2
                  className={`font-headline text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.05] text-white transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    aboutInView ? "translate-y-0" : "translate-y-12"
                  }`}
                >
                  <span className="block">We Turn Ideas</span>
                  <span
                    className={`block text-blue-200 transition-transform duration-700 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      aboutInView ? "translate-y-0" : "translate-y-8"
                    }`}
                  >
                    Into Impact.
                  </span>
                </h2>

                <p
                  className={`text-lg sm:text-xl font-light leading-relaxed text-blue-100 transition-transform duration-700 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    aboutInView ? "translate-y-0" : "translate-y-10"
                  }`}
                >
                  Peasiah Solutions is Nigeria&apos;s dedicated dual-pathway growth partner. We bridge
                  the critical gap between digital visibility and physical operational resilience for
                  ambitious commercial enterprises.
                </p>

                <p
                  className={`text-sm sm:text-base leading-relaxed font-light text-blue-100/90 transition-transform duration-700 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    aboutInView ? "translate-y-0" : "translate-y-10"
                  }`}
                >
                  We believe that modern businesses should not be constrained by fragmented freelance
                  agencies or erratic power outages. By uniting precision digital branding with
                  robust, bench-tested power hardware, we provide institutional stability from our
                  Lagos dispatch hub to commercial operators across all 36 Nigerian states.
                </p>

                <div
                  className={`pt-4 flex flex-wrap items-center gap-4 transition-transform duration-700 delay-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    aboutInView ? "translate-y-0" : "translate-y-8"
                  }`}
                >
                  <Link
                    href="/about"
                    className="group px-6 py-3.5 font-headline text-xs font-semibold uppercase tracking-wider rounded-[8px] transition-all flex items-center gap-2 shadow-md bg-white hover:bg-blue-50 text-[#1F4EAA]"
                  >
                    <span>Read Corporate Doctrine</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div
                className={`relative lg:col-span-6 flex items-center justify-center transition-transform duration-1000 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  aboutInView ? "scale-100 translate-y-0" : "scale-95 translate-y-12"
                }`}
              >
                <PeasiahStar3D isBlue={true} dropProgressRef={aboutDropRef} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION B — VISIBILITY SOLUTIONS (Pinned card carousel)
          ═══════════════════════════════════════════════════════ */}
      <div
        id="solutions"
        ref={visRef}
        className="relative z-10 w-full bg-[#F7F8FA]"
        style={{ height: `${100 + visibilityCards.length * 16}vh` }}
      >
        <div className="sticky top-0 min-h-screen w-full flex flex-col justify-center py-20 sm:py-24 overflow-hidden">
          <PinnedCardCarousel
            cards={visibilityCards}
            color="#1F4EAA"
            trackColor="#E0E2E5"
            inView={visInView}
            scrollProgress={visProgress}
            exitProgress={visExit}
            showExitPath={true}
            onSelectCard={(i) => scrollToCard(visRef.current, i, visibilityCards.length, 0.78)}
            headerContent={
              <div className="text-center flex flex-col items-center max-w-3xl mx-auto mb-4">
                <h2 className="font-headline text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#1A1A1A]">
                  Visibility Solutions
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#6B6D70] leading-relaxed font-light">
                  Clear divisions of service. Distinct operational scopes engineered to position
                  your enterprise with authority and measurable commercial reach.
                </p>
              </div>
            }
            renderCard={(card) => {
              const Icon = card.icon;
              return (
                <div className="flex flex-col rounded-[8px] border border-[#E0E2E5] bg-white overflow-hidden h-[410px] sm:h-[440px] lg:h-[450px] shadow-sm">
                  {/* Image on top */}
                  <div className="relative w-full h-[200px] sm:h-[225px] shrink-0 overflow-hidden bg-zinc-100 border-b border-[#E0E2E5]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 1024px) 80vw, 520px"
                      className="object-cover"
                    />
                  </div>
                  {/* Info below */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2.5">
                        <div className="p-2 w-fit rounded-[8px] bg-[#1F4EAA]/10 text-[#1F4EAA]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="font-headline text-lg sm:text-xl font-bold uppercase tracking-tight text-[#1A1A1A] leading-snug">
                          {card.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#6B6D70] font-light leading-relaxed">
                        {card.bullets.join(" | ")}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#E0E2E5]">
                      <Link
                        href="/visibility"
                        className="inline-flex items-center gap-2 text-xs font-headline font-semibold uppercase tracking-wider text-[#1F4EAA] hover:text-[#183D88] transition-colors"
                      >
                        <span>Explore Service</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION C — POWER SOLUTIONS (Primary Color #1F4EAA, same system)
          ═══════════════════════════════════════════════════════ */}
      <div
        id="power-solutions"
        ref={powerRef}
        className="relative z-10 w-full bg-[#1F4EAA] text-white"
        style={{ height: `${100 + powerCategories.length * 14}vh` }}
      >
        <div className="sticky top-0 min-h-screen w-full flex flex-col justify-center py-20 sm:py-24 overflow-hidden">
          <PinnedCardCarousel
            cards={powerCategories}
            color="#FFFFFF"
            trackColor="rgba(255,255,255,0.28)"
            inView={powerInView}
            scrollProgress={powerProgress}
            exitProgress={powerExit}
            entryProgress={powerEntry}
            onSelectCard={(i) => scrollToCard(powerRef.current, i, powerCategories.length, 0.9, 0.14)}
            headerContent={
              <div className="text-center flex flex-col items-center max-w-3xl mx-auto mb-4">
                <h2 className="font-headline text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
                  Power Solutions
                </h2>
                <p className="mt-4 text-sm sm:text-base text-blue-100 leading-relaxed font-light">
                  Bench-tested in Lagos. Engineered to withstand high-amplitude voltage fluctuations
                  and environmental demands across Nigeria.
                </p>
              </div>
            }
            renderCard={(card) => {
              const Icon = card.icon;
              return (
                <div className="flex flex-col rounded-[8px] border border-[#E0E2E5] bg-white text-[#1A1A1A] overflow-hidden h-[410px] sm:h-[440px] lg:h-[450px] shadow-lg">
                  {/* Image on top */}
                  <div className="relative w-full h-[200px] sm:h-[225px] shrink-0 overflow-hidden bg-blue-950/30 border-b border-[#E0E2E5]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt || card.title}
                      fill
                      sizes="(max-width: 1024px) 80vw, 520px"
                      className="object-cover"
                    />
                  </div>
                  {/* Info below */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2.5">
                        <div className="p-2 w-fit rounded-[8px] bg-[#1F4EAA]/10 text-[#1F4EAA]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="font-headline text-lg sm:text-xl font-bold uppercase tracking-tight text-[#1A1A1A] leading-snug">
                          {card.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#6B6D70] font-light leading-relaxed">
                        {card.specsLine}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#E0E2E5]">
                      <Link
                        href="/power"
                        className="inline-flex items-center gap-2 text-xs font-headline font-semibold uppercase tracking-wider text-[#1F4EAA] hover:text-[#183D88] transition-colors"
                      >
                        <span>View Spec Sheet</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION D — WHY CHOOSE US (Bento Grid)
          ═══════════════════════════════════════════════════════ */}
      <div id="why-choose-us" ref={whyRef} className="relative w-full py-20 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Header */}
          <div
            className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              Why Choose Our Engineering Standard
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Eliminating freelance unpredictability and vague hardware trading across Nigeria.
            </p>
          </div>

          {/* Bento Grid — Sketch Layout with Vibrant Readable Card Colors */}
          <div className="grid grid-cols-12 lg:grid-rows-3 gap-4">
            {/* Card 1 — Left Tall (Full Height) */}
            <div
              style={{ transitionDelay: "120ms" }}
              className={`col-span-12 lg:col-span-4 lg:row-span-3 relative bg-[#1F4EAA] rounded-2xl border border-[#183D88] p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div>
                <div className="p-3 rounded-xl bg-white/15 text-white w-fit mb-6">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Clarity Over Complexity</h3>
                <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                  We believe businesses grow faster when their brand and message are clear. No
                  fluff, no confusion — just precise visibility that works.
                </p>
              </div>
            </div>

            {/* Card 2 — Top-Right Wide */}
            <div
              style={{ transitionDelay: "200ms" }}
              className={`col-span-12 lg:col-span-8 lg:row-span-1 relative bg-[#0F172A] rounded-2xl border border-[#1E293B] p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-xl font-bold text-white">Quality That Matches Reality</h3>
                <div className="p-2.5 rounded-xl bg-white/10 text-white shrink-0">
                  <Scale className="w-5 h-5" />
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                We deliver work that respects Nigerian economic realities while still raising the
                standard. Premium results without unnecessary cost.
              </p>
            </div>

            {/* Card 3 — Bottom-Middle Tall */}
            <div
              style={{ transitionDelay: "280ms" }}
              className={`col-span-12 md:col-span-6 lg:col-span-4 lg:row-span-2 relative bg-[#0F766E] rounded-2xl border border-[#0D9488] p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div>
                <div className="p-2.5 rounded-xl bg-white/15 text-white w-fit mb-5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Honesty in Scope</h3>
                <p className="text-sm text-teal-50 leading-relaxed">
                  We say exactly what we will do and what we will not do. Transparent boundaries
                  build lasting trust.
                </p>
              </div>
            </div>

            {/* Card 4 — Bottom-Right Top */}
            <div
              style={{ transitionDelay: "360ms" }}
              className={`col-span-12 md:col-span-6 lg:col-span-4 lg:row-span-1 relative bg-[#047857] rounded-2xl border border-[#059669] p-7 flex flex-col justify-between hover:shadow-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-2.5">
                <h3 className="text-lg font-bold text-white">Results You Can Measure</h3>
                <div className="p-2 rounded-xl bg-white/15 text-white shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <p className="text-sm text-emerald-50 leading-relaxed">
                We focus on outcomes that matter — better perception, more enquiries, and systems
                that actually perform under local conditions.
              </p>
            </div>

            {/* Card 5 — Bottom-Right Bottom */}
            <div
              style={{ transitionDelay: "440ms" }}
              className={`col-span-12 lg:col-span-4 lg:row-span-1 relative bg-[#4338CA] rounded-2xl border border-[#4F46E5] p-7 flex flex-col justify-between hover:shadow-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-2.5">
                <h3 className="text-lg font-bold text-white">Direct Human Support</h3>
                <div className="p-2 rounded-xl bg-white/15 text-white shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
              </div>
              <p className="text-sm text-indigo-100 leading-relaxed">
                Real people, real conversations. No bots, no ticket queues — just clear communication
                when you need it.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION D2 — TESTIMONIALS (8 Selectors Around Container)
          ═══════════════════════════════════════════════════════ */}
      <div id="testimonials" ref={testiRef} className="relative w-full py-24 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div
            className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              testiInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              What Are Our Clients Saying?
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Verified feedback from Nigerian enterprises operating on Peasiah digital and power
              infrastructure.
            </p>
          </div>

          {/* Review Container with 8 Selectors All Around */}
          <div
            className={`bg-[#111111] rounded-2xl overflow-hidden border border-white/10 shadow-xl transition-all duration-700 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              testiInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Top 2 Selectors */}
            <div className="grid grid-cols-2 border-b border-white/10">
              {[0, 1].map((idx) => {
                const item = clientTestimonials[idx];
                const isActive = activeTestimonial === idx;
                return (
                  <button
                    key={item.company}
                    type="button"
                    onClick={() => setActiveTestimonial(idx)}
                    className={`relative py-5 px-4 text-center transition-colors duration-200 ${
                      idx === 0 ? "border-r border-white/10" : ""
                    } ${isActive ? "bg-[#1A1A1A] text-white" : "bg-[#121212] text-zinc-500 hover:text-zinc-300"}`}
                  >
                    {isActive && (
                      <span className="absolute top-0 inset-x-0 h-[2px] bg-[#D6A83F]" />
                    )}
                    <span className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider">
                      {item.company}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Middle Row: Left 2 Selectors + Central Review + Right 2 Selectors */}
            <div className="flex flex-col lg:flex-row items-stretch">
              {/* Left 2 Selectors (desktop vertical stack, mobile 2-col row) */}
              <div className="grid grid-cols-2 lg:grid-cols-1 lg:w-48 shrink-0 border-b lg:border-b-0 lg:border-r border-white/10">
                {[6, 7].map((idx, pos) => {
                  const item = clientTestimonials[idx];
                  const isActive = activeTestimonial === idx;
                  return (
                    <button
                      key={item.company}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      className={`relative py-5 px-4 text-center flex items-center justify-center transition-colors duration-200 ${
                        pos === 0 ? "border-r lg:border-r-0 lg:border-b border-white/10" : ""
                      } ${isActive ? "bg-[#1A1A1A] text-white" : "bg-[#121212] text-zinc-500 hover:text-zinc-300"}`}
                    >
                      {isActive && (
                        <span className="absolute top-0 inset-x-0 lg:inset-x-auto lg:left-0 lg:inset-y-0 h-[2px] lg:h-auto lg:w-[2px] bg-[#D6A83F]" />
                      )}
                      <span className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider">
                        {item.company}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Central Quote Showcase */}
              <div className="flex-1 px-6 sm:px-12 py-14 sm:py-16 flex flex-col items-center justify-center text-center min-h-[300px]">
                <div className="w-14 h-14 rounded-full bg-[#1F4EAA] border-2 border-white/20 flex items-center justify-center text-white font-headline font-bold text-sm mb-7 shadow-md">
                  {clientTestimonials[activeTestimonial].initials}
                </div>

                <blockquote className="text-lg sm:text-xl md:text-2xl italic font-light text-white leading-relaxed max-w-2xl">
                  &ldquo;{clientTestimonials[activeTestimonial].quote}&rdquo;
                </blockquote>

                <div className="mt-7">
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    {clientTestimonials[activeTestimonial].name}{" "}
                    <span className="text-zinc-400 font-normal">
                      // {clientTestimonials[activeTestimonial].company}
                    </span>
                  </p>
                  <p className="text-xs text-zinc-400 mt-1">
                    {clientTestimonials[activeTestimonial].role}
                  </p>
                </div>
              </div>

              {/* Right 2 Selectors (desktop vertical stack, mobile 2-col row) */}
              <div className="grid grid-cols-2 lg:grid-cols-1 lg:w-48 shrink-0 border-t lg:border-t-0 lg:border-l border-white/10">
                {[2, 3].map((idx, pos) => {
                  const item = clientTestimonials[idx];
                  const isActive = activeTestimonial === idx;
                  return (
                    <button
                      key={item.company}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      className={`relative py-5 px-4 text-center flex items-center justify-center transition-colors duration-200 ${
                        pos === 0 ? "border-r lg:border-r-0 lg:border-b border-white/10" : ""
                      } ${isActive ? "bg-[#1A1A1A] text-white" : "bg-[#121212] text-zinc-500 hover:text-zinc-300"}`}
                    >
                      {isActive && (
                        <span className="absolute bottom-0 lg:bottom-auto lg:top-0 inset-x-0 lg:inset-x-auto lg:right-0 lg:inset-y-0 h-[2px] lg:h-auto lg:w-[2px] bg-[#D6A83F]" />
                      )}
                      <span className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider">
                        {item.company}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom 2 Selectors */}
            <div className="grid grid-cols-2 border-t border-white/10">
              {[5, 4].map((idx, pos) => {
                const item = clientTestimonials[idx];
                const isActive = activeTestimonial === idx;
                return (
                  <button
                    key={item.company}
                    type="button"
                    onClick={() => setActiveTestimonial(idx)}
                    className={`relative py-5 px-4 text-center transition-colors duration-200 ${
                      pos === 0 ? "border-r border-white/10" : ""
                    } ${isActive ? "bg-[#1A1A1A] text-white" : "bg-[#121212] text-zinc-500 hover:text-zinc-300"}`}
                  >
                    {isActive && (
                      <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#D6A83F]" />
                    )}
                    <span className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider">
                      {item.company}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION E — FINAL CALL TO ACTION
          ═══════════════════════════════════════════════════════ */}
      <div id="contact-cta" ref={ctaRef} className="relative w-full py-28 sm:py-36 bg-[#FFFFFF] overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center flex flex-col items-center">
          <div
            className={`mb-6 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              ctaInView ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-90 translate-y-6"
            }`}
          >
            <Image
              src="/logo/logomark-c.png"
              alt="Peasiah Solutions"
              width={54}
              height={54}
              className="w-14 h-14 object-contain"
            />
          </div>

          <h2
            className={`font-headline text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[#1A1A1A] leading-[1.05] transition-all duration-700 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Let&apos;s Build <br />
            <span className="text-[#1F4EAA]">What&apos;s Next.</span>
          </h2>

          <p
            className={`mt-6 text-base sm:text-xl text-[#6B6D70] max-w-2xl font-light leading-relaxed transition-all duration-700 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Have a vision, an upcoming tender, or a hardware requisition challenge? Let&apos;s create
            something meaningful together with guaranteed delivery SLAs.
          </p>

          <div
            className={`mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto transition-all duration-700 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              ctaInView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
            }`}
          >
            <a
              href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20would%20like%20to%20start%20a%20conversation%20about%20an%20engagement."
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto px-8 py-4 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all duration-300 hover:-translate-y-0.5 shadow-lg hover:shadow-[0_0_25px_rgba(31,78,170,0.5)] flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
              <span>START A CONVERSATION</span>
            </a>

            <Link
              href="/visibility#packages"
              className="group w-full sm:w-auto px-8 py-4 bg-zinc-50 hover:bg-zinc-100 text-[#1A1A1A] font-headline text-xs font-semibold uppercase tracking-wider rounded-[8px] border border-[#E0E2E5] hover:border-[#1F4EAA] transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 shadow-sm"
            >
              <span>EXPLORE OUR SOLUTIONS</span>
              <ArrowRight className="w-4 h-4 text-[#1F4EAA] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div
            className={`mt-12 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#6B6D70] transition-all duration-700 delay-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <span>PHONE / WHATSAPP: 08066726631</span>
            <span>•</span>
            <span>EMAIL: INFO@PEASIAHSOLUTIONS.COM.NG</span>
            <span>•</span>
            <span>LAGOS, NIGERIA</span>
          </div>
        </div>
      </div>
    </div>
  );
}
