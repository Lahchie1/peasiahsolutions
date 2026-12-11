"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { POWER_PRODUCTS, SITE_CONFIG, WORK_CASE_STUDIES } from "@/lib/data";
import {
  ArrowRight,
  ArrowUp,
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
  Plus,
} from "lucide-react";

function getSelectedHomeWorks() {
  const picked: typeof WORK_CASE_STUDIES = [];
  const tryPick = (matcher: (cs: (typeof WORK_CASE_STUDIES)[number]) => boolean) => {
    const found = WORK_CASE_STUDIES.find((cs) => !picked.includes(cs) && matcher(cs));
    if (found) picked.push(found);
  };

  tryPick((cs) =>
    `${cs.discipline} ${cs.tags.join(" ")}`.toLowerCase().match(/brand|logo|identity|guidelines/) !== null
  );
  tryPick((cs) =>
    `${cs.discipline} ${cs.tags.join(" ")}`.toLowerCase().match(/web|app|development|software/) !== null
  );
  tryPick((cs) =>
    `${cs.discipline} ${cs.tags.join(" ")}`.toLowerCase().match(/social|motion|video|media/) !== null
  );

  for (const cs of WORK_CASE_STUDIES) {
    if (picked.length >= 3) break;
    if (!picked.includes(cs)) picked.push(cs);
  }
  return picked.slice(0, 3);
}

const SELECTED_HOME_WORKS = getSelectedHomeWorks();

const ENGINEERING_PILLARS = [
  {
    number: "01",
    title: "Clarity Over Complexity",
    desc: "We believe businesses grow faster when their brand and message are clear. No fluff, no confusion — just precise visibility that works.",
    icon: Sparkles,
    cardClass: "bg-[#1F4EAA] border-[#3A6BC4]/50 text-white",
    subClass: "text-blue-100",
    waveDelay: "0s",
  },
  {
    number: "02",
    title: "Quality That Matches Reality",
    desc: "We deliver work that respects Nigerian economic realities while still raising the standard. Premium results without unnecessary cost.",
    icon: Scale,
    cardClass: "bg-[#0F172A] border-white/15 text-white",
    subClass: "text-slate-300",
    waveDelay: "-1.2s",
  },
  {
    number: "03",
    title: "Honesty in Scope",
    desc: "We say exactly what we will do and what we will not do. Transparent boundaries and contract-locked milestones build lasting trust.",
    icon: ShieldCheck,
    cardClass: "bg-[#183D88] border-[#3A6BC4]/40 text-white",
    subClass: "text-blue-100",
    waveDelay: "-2.4s",
  },
  {
    number: "04",
    title: "Results You Can Measure",
    desc: "We focus on outcomes that matter — stronger perception, higher-value enquiries, and power systems that perform under local conditions.",
    icon: TrendingUp,
    cardClass: "bg-[#0B0F19] border-white/15 text-white",
    subClass: "text-zinc-300",
    waveDelay: "-3.6s",
  },
  {
    number: "05",
    title: "Direct Human Support",
    desc: "Real people, real conversations. No bots, no ticket queues — just clear engineering and creative guidance when you need it.",
    icon: MessageSquare,
    cardClass: "bg-white border-[#E2E8F0] text-[#0F172A]",
    subClass: "text-[#475569]",
    waveDelay: "-4.8s",
  },
];

const HOME_FAQS = [
  {
    q: "How do your Visibility Solutions packages work?",
    a: "We offer structured, contract-locked tiers: Core Visibility (₦120,000 flat), Growth Visibility (₦180,000–₦220,000), Custom Enterprise (₦250,000+), and Custom Single-Service Scopes under ₦120,000 for individual brand, web, social, or motion deliverables.",
  },
  {
    q: "Are your Solar Generators and Custom Battery Builds stocked or built to order?",
    a: "Every Solar Generator, Custom LiFePO4/Lithium-ion Battery Bank, and Mobile Power Bank is engineered, assembled, and quality assurance checked on request to match your exact load, voltage (12V–48V+), and runtime requirements—never generic off-the-shelf inventory.",
  },
  {
    q: "Do you sell standalone bicycles, rechargeable fans, or UPS units?",
    a: "No. For existing e-bikes, rechargeable fans, and UPS units, we engineer and supply custom replacement or upgraded lithium battery packs only. If you already own a manual bicycle, we also offer a full Bicycle-to-E-Bike conversion service.",
  },
  {
    q: "How long does a typical Visibility or Power build take?",
    a: "Core Visibility engagements deliver in 7–10 business days, while Growth platforms take 14–21 business days. Custom Power builds are sized, assembled, quality assurance checked, and dispatched nationwide across all 36 Nigerian states & FCT within agreed engineering timelines.",
  },
  {
    q: "How do I get an accurate quote for my home, office, or clinic power setup?",
    a: "Use our interactive Solar Load Sizing Calculator on the Power page to select your appliances and backup hours, then click 'Request Quote for This Setup' or 'Send Sizing via WhatsApp' to send your exact wattage and battery specs straight to our engineering desk.",
  },
];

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
    image: "/images/scenes/social-media.png",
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
    image: "/images/scenes/motion-graphics.gif",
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
    image: "/images/scenes/scene-05-platformss.png",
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
      "Our diagnostic lab runs 14 hours daily without diesel noise. The 10kVA custom battery bank arrived crated, quality assurance checked, and ready for our facility engineer.",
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

      {/* Continuous Infinite Loop Carousel Viewport (Indicators removed as requested) */}
      <div
        className={`w-full overflow-hidden mt-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex w-max animate-marquee-loop items-stretch gap-6 px-3">
          {[...cards, ...cards].map((card, idx) => (
            <div
              key={`${card.id}-${idx}`}
              style={{ width: "min(520px, 78vw)" }}
              className="shrink-0 transition-transform duration-300 hover:scale-[1.01]"
            >
              {renderCard(card, true)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────────────────────────────── */
export default function CinematicContentSections() {
  const [aboutInView, setAboutInView] = useState(false);
  const [aboutScroll, setAboutScroll] = useState(0);
  const [arrowDrop, setArrowDrop] = useState(0);
  const [visInView, setVisInView] = useState(false);
  const [visProgress, setVisProgress] = useState(0);
  const [visExit, setVisExit] = useState(0);
  const [powerInView, setPowerInView] = useState(false);
  const [powerProgress, setPowerProgress] = useState(0);
  const [powerExit, setPowerExit] = useState(0);
  const [powerEntry, setPowerEntry] = useState(0);
  const [whyInView, setWhyInView] = useState(false);
  const [whyStage, setWhyStage] = useState(0); // Pop-up only when fill reaches each circled point
  const [hoveredWorkIdx, setHoveredWorkIdx] = useState<number | null>(null);
  const [interactedWorkCards, setInteractedWorkCards] = useState<Record<number, boolean>>({});
  const [testiInView, setTestiInView] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [exitingTestimonial, setExitingTestimonial] = useState<number | null>(null);
  const [testiPaused, setTestiPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [ctaInView, setCtaInView] = useState(false);

  const whyPathRef = useRef<SVGPathElement>(null);
  const whyMobilePathRef = useRef<SVGPathElement>(null);
  const whyTargetRef = useRef(0);
  const whyCurrentRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const advanceTestimonial = useCallback((nextIdx?: number) => {
    setActiveTestimonial((prev) => {
      const target =
        typeof nextIdx === "number"
          ? (nextIdx + clientTestimonials.length) % clientTestimonials.length
          : (prev + 1) % clientTestimonials.length;
      if (target !== prev) {
        setExitingTestimonial(prev);
        setTimeout(() => setExitingTestimonial(null), 650);
      }
      return target;
    });
  }, []);

  const handleTestimonialInteract = useCallback(() => {
    setTestiPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setTestiPaused(false);
    }, 3500);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (testiPaused || reduced) return;
    const timer = setInterval(() => {
      advanceTestimonial();
    }, 5000);
    return () => clearInterval(timer);
  }, [testiPaused, advanceTestimonial]);

  useEffect(() => {
    let rafLoop = 0;
    const tick = () => {
      const target = whyTargetRef.current;
      const current = whyCurrentRef.current;
      const next = current + (target - current) * 0.14;
      const clamped = Math.abs(target - next) < 0.0005 ? target : next;
      whyCurrentRef.current = clamped;

      if (whyPathRef.current) {
        // Hide completely at prog ~0 so no phantom dot shows at the end before filling starts
        whyPathRef.current.style.opacity = clamped > 0.005 ? "1" : "0";
        whyPathRef.current.style.strokeDashoffset = String(Math.max(0, 1 - clamped));
      }
      if (whyMobilePathRef.current) {
        whyMobilePathRef.current.style.opacity = clamped > 0.005 ? "1" : "0";
        whyMobilePathRef.current.style.strokeDashoffset = String(Math.max(0, 1 - clamped));
      }

      const stage =
        clamped >= 0.84 ? 4 : clamped >= 0.60 ? 3 : clamped >= 0.28 ? 2 : clamped >= 0.02 ? 1 : 0;
      setWhyStage((prev) => (prev === stage ? prev : stage));

      rafLoop = requestAnimationFrame(tick);
    };
    rafLoop = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafLoop);
  }, []);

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

        /* About Us pinned progress + scroll-scrubbed text reveal */
        const aboutEl = aboutRef.current;
        if (aboutEl) {
          const r = aboutEl.getBoundingClientRect();
          const scrollable = Math.max(1, aboutEl.offsetHeight - wH);
          if (r.top <= wH * 0.85 && r.bottom > 80) setAboutInView(true);
          else if (r.top > wH * 0.98) setAboutInView(false);

          const scrolled = Math.max(0, -r.top);
          const drop = Math.min(1, scrolled / scrollable);
          aboutDropRef.current = drop;

          const revealRange = Math.max(1, wH * 0.85 + scrollable * 0.55);
          const revealProg = Math.min(1, Math.max(0, (wH * 0.85 - r.top) / revealRange));
          setAboutScroll(revealProg);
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

        /* Why Choose Our Solutions? — Fill begins right as the light-blue curve enters viewport */
        const whyEl = whyRef.current;
        if (whyEl) {
          const r = whyEl.getBoundingClientRect();
          if (r.top <= wH * 0.9 && r.bottom > 80) setWhyInView(true);
          const entryOffset = wH * 0.65;
          const scrollable = Math.max(1, whyEl.offsetHeight - wH + entryOffset);
          const scrolled = Math.max(0, entryOffset - r.top);
          whyTargetRef.current = Math.min(1, Math.max(0, scrolled / scrollable));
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
        className="relative z-20 w-full bg-[#1F4EAA] bg-subtle-texture-dark text-white lg:h-[118vh]"
      >
        <div className="lg:sticky lg:top-0 lg:min-h-screen w-full flex items-center py-16 sm:py-24">
          <div
            className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-300"
            style={{
              transform: `scaleX(${0.2 + arrowDrop * 0.8})`,
              opacity: arrowDrop > 0.02 ? Math.min(1, arrowDrop * 1.2) : 0,
            }}
          />
          <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
                <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.05] text-white">
                  <span className="block">
                    {["We", "Turn", "Ideas"].map((word, wIdx) => {
                      const threshold = wIdx * 0.04;
                      const lit = aboutScroll >= threshold;
                      return (
                        <span
                          key={word}
                          className={`inline-block mr-3 transition-all duration-300 ${
                            lit ? "opacity-100 translate-y-0" : "opacity-20 translate-y-2"
                          }`}
                        >
                          {word}
                        </span>
                      );
                    })}
                  </span>
                  <span className="block text-blue-200">
                    {["Into", "Impact."].map((word, wIdx) => {
                      const threshold = (wIdx + 3) * 0.04;
                      const lit = aboutScroll >= threshold;
                      return (
                        <span
                          key={word}
                          className={`inline-block mr-3 transition-all duration-300 ${
                            lit ? "opacity-100 translate-y-0" : "opacity-20 translate-y-2"
                          }`}
                        >
                          {word}
                        </span>
                      );
                    })}
                  </span>
                </h2>

                <p className="text-lg sm:text-xl font-light leading-relaxed text-blue-100">
                  {"Peasiah Solutions is Nigeria's dedicated dual-pathway growth partner. We bridge the critical gap between digital visibility and physical operational resilience for ambitious commercial enterprises."
                    .split(" ")
                    .map((word, idx, arr) => {
                      const threshold = 0.14 + (idx / arr.length) * 0.36;
                      const lit = aboutScroll >= threshold;
                      return (
                        <span
                          key={idx}
                          className={`inline-block mr-[0.28em] transition-opacity duration-200 ${
                            lit ? "opacity-100" : "opacity-25"
                          }`}
                        >
                          {word}
                        </span>
                      );
                    })}
                </p>

                <p className="text-sm sm:text-base leading-relaxed font-light text-blue-100/90">
                  {"We believe that modern businesses should not be constrained by fragmented freelance agencies or erratic power outages. By uniting precision digital branding with robust, quality assurance checked power hardware, we provide institutional stability from our Lagos dispatch hub to commercial operators across all 36 Nigerian states."
                    .split(" ")
                    .map((word, idx, arr) => {
                      const threshold = 0.48 + (idx / arr.length) * 0.42;
                      const lit = aboutScroll >= threshold;
                      return (
                        <span
                          key={idx}
                          className={`inline-block mr-[0.26em] transition-opacity duration-200 ${
                            lit ? "opacity-100" : "opacity-20"
                          }`}
                        >
                          {word}
                        </span>
                      );
                    })}
                </p>

                <div
                  className={`pt-4 w-full sm:w-auto flex flex-wrap items-center justify-center lg:justify-start gap-4 transition-all duration-700 delay-[520ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    aboutInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  <Link
                    href="/about"
                    className="group w-full sm:w-auto justify-center h-11 px-6 font-headline text-xs font-semibold uppercase tracking-wider rounded-lg transition-all flex items-center gap-2 shadow-md bg-white hover:bg-blue-50 text-[#1F4EAA]"
                  >
                    <span>Read Corporate Doctrine</span>
                    <span className="inline-flex overflow-hidden">
                      <ArrowRight className="w-4 h-4 icon-fly" />
                    </span>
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
          SELECTED WORKS (Centered Header, 600px Cards, Dual-Image Liquid Fill, Transparent Footer)
          ═══════════════════════════════════════════════════════ */}
      <section className="relative z-20 w-full bg-[#F8FAFC] bg-subtle-texture py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Centered Header (Removed top-right View All button) */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-headline text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0F172A]">
              Selected Works
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Featured brand identities, guidelines, and digital systems engineered for ambitious
              Nigerian and global businesses.
            </p>
          </div>

          {/* 3 Tall Cards (~600px) with Dual-Image Primary Liquid Fill/Unfill Hover */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SELECTED_HOME_WORKS.map((cs, idx) => {
              const isHovered = hoveredWorkIdx === idx;
              const dualImages: Record<
                string,
                { overlay: string; underlay: string; liquidColor: string }
              > = {
                bigti: {
                  overlay: "/images/selected-works/bigti_overlayimage.png",
                  underlay: "/images/selected-works/bigti_underlayimage.png",
                  liquidColor: "#00579E",
                },
                "design-identity": {
                  overlay: "/images/selected-works/designidentity_overlayimage.png",
                  underlay: "/images/selected-works/designidentity_underlayimage.png",
                  liquidColor: "#F24E06",
                },
                "kuoma-hq": {
                  overlay: "/images/selected-works/kuoma_overlayimage.png",
                  underlay: "/images/selected-works/kuoma_underlayimage.png",
                  liquidColor: "#D4AF37",
                },
                "xc-global-web": {
                  overlay: "/images/selected-works/xcglobal-web_overlayimage.png",
                  underlay: "/images/selected-works/xcglobal-web_underlayimage.png",
                  liquidColor: "#E38533",
                },
                "xc-global": {
                  overlay: "/images/selected-works/xcglobal-web_overlayimage.png",
                  underlay: "/images/selected-works/xcglobal-web_underlayimage.png",
                  liquidColor: "#E38533",
                },
              };
              const topImage = dualImages[cs.slug]?.overlay || cs.coverImage;
              const bottomImage =
                dualImages[cs.slug]?.underlay ||
                cs.gallery[1]?.src ||
                cs.gallery[0]?.src ||
                cs.coverImage;
              const liquidColor = dualImages[cs.slug]?.liquidColor || "#1F4EAA";
              return (
                <Link
                  key={cs.slug}
                  href={`/work/${cs.slug}`}
                  onMouseEnter={() => {
                    setHoveredWorkIdx(idx);
                    setInteractedWorkCards((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
                  }}
                  onMouseLeave={() => setHoveredWorkIdx((prev) => (prev === idx ? null : prev))}
                  className="group flex flex-col"
                >
                  {/* ~600px Tall Image Frame */}
                  <div className="relative w-full h-[480px] sm:h-[600px] rounded-2xl overflow-hidden bg-zinc-900 shadow-md group-hover:shadow-2xl transition-shadow duration-500">
                    {/* Overlay Image (On top before hover) */}
                    <Image
                      src={topImage}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`object-cover transition-all duration-300 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isHovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
                      }`}
                    />

                    {/* Underlay Image (Below after hover / revealed as liquid unfills) */}
                    <Image
                      src={bottomImage}
                      alt={`${cs.title} showcase`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`object-cover transition-all duration-300 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isHovered ? "opacity-100 scale-105" : "opacity-0 scale-100"
                      }`}
                    />

                    {/* Smooth Primary-Color Liquid Wave Curtain (Both Fill & Unfill) */}
                    <div
                      key={isHovered ? `fill-${idx}` : `unfill-${idx}`}
                      style={
                        isHovered
                          ? { animation: "liquidSweepUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards" }
                          : interactedWorkCards[idx]
                          ? { animation: "liquidSweepDown 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards" }
                          : { transform: "translateY(125%)" }
                      }
                      className="pointer-events-none absolute inset-0 z-20 will-change-transform"
                    >
                      <svg
                        viewBox="0 0 400 80"
                        className="w-full h-14 -mt-12 block"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M0,45 C100,5 200,80 300,30 C345,8 375,28 400,18 L400,80 L0,80 Z"
                          fill={liquidColor}
                        />
                      </svg>
                      <div className="w-full h-full" style={{ backgroundColor: liquidColor }} />
                    </div>
                  </div>

                  {/* Transparent Metadata Under Card (No Background Color) */}
                  <div className="pt-4 px-1 flex items-center justify-between gap-3 bg-transparent">
                    <div className="min-w-0">
                      <h3 className="font-headline text-lg sm:text-xl font-extrabold uppercase text-[#0F172A] truncate group-hover:text-[#1F4EAA] transition-colors">
                        {cs.title}
                      </h3>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#1F4EAA] font-semibold block truncate mt-0.5">
                        {cs.industry}
                      </span>
                    </div>
                    <span className="w-10 h-10 rounded-lg bg-[#1F4EAA] group-hover:bg-[#183D88] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Catchy Writeup & View All Works CTA After Cards */}
          <div className="mt-14 text-center flex flex-col items-center gap-4">
            <p className="text-base sm:text-lg font-medium text-[#334155]">
              We could list more but there&apos;s a whole page for that.
            </p>
            <Link
              href="/work"
              className="group w-full sm:w-auto h-11 px-6 rounded-lg bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-xl"
            >
              <span>View All Works</span>
              <span className="inline-flex overflow-hidden">
                <ArrowRight className="w-3.5 h-3.5 icon-fly" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION B — VISIBILITY SOLUTIONS (Pinned card carousel)
          ═══════════════════════════════════════════════════════ */}
      <div
        id="solutions"
        ref={visRef}
        className="relative z-10 w-full bg-[#F7F8FA]"
      >
        <div className="w-full flex flex-col justify-center py-20 sm:py-24 overflow-hidden">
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
                <div className="flex flex-col rounded-[8px] border border-[#E0E2E5] bg-white overflow-hidden min-h-[430px] sm:min-h-[450px] shadow-sm">
                  {/* Image on top */}
                  <div className="relative w-full h-[200px] sm:h-[225px] shrink-0 overflow-hidden bg-zinc-100 border-b border-[#E0E2E5]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      unoptimized={card.image.endsWith(".gif")}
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
      >
        <div className="w-full flex flex-col justify-center py-20 sm:py-24 overflow-hidden">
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
                  Quality assurance checked in Lagos. Engineered to withstand high-amplitude voltage fluctuations
                  and environmental demands across Nigeria.
                </p>
              </div>
            }
            renderCard={(card) => {
              const Icon = card.icon;
              return (
                <div className="flex flex-col rounded-[8px] border border-[#E0E2E5] bg-white text-[#1A1A1A] overflow-hidden min-h-[440px] sm:min-h-[460px] shadow-lg">
                  {/* Image on top */}
                  <div className="relative w-full h-[200px] sm:h-[225px] shrink-0 overflow-hidden bg-[#F8FAFC] border-b border-[#E0E2E5]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt || card.title}
                      fill
                      sizes="(max-width: 1024px) 80vw, 520px"
                      className="object-contain p-2"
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
          SECTION D — WHY CHOOSE OUR ENGINEERING STANDARD (Pinned Zero-Friction Wavy SVG Roadmap)
          ═══════════════════════════════════════════════════════ */}
      <div
        id="why-choose-us"
        ref={whyRef}
        className="relative w-full bg-[#F8FAFC] bg-subtle-texture md:h-[220vh]"
      >
        <div className="md:sticky md:top-0 md:h-screen w-full flex flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-0">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
            <div className="text-center max-w-3xl mx-auto mb-2">
              <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#0F172A]">
                Why Choose Our Solutions?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                Eliminating freelance unpredictability and vague hardware trading across Nigeria.
              </p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex-1 flex items-end">
            {/* Desktop Pinned Thick Wavy SVG Roadmap (Reaches 4th Card then touches bottom border cleanly) */}
            <div className="hidden md:block relative w-full max-w-6xl mx-auto h-full min-h-[440px]">
              <svg
                viewBox="0 0 1200 540"
                className="w-full h-full overflow-visible block"
                fill="none"
                preserveAspectRatio="none"
              >
                {/* Lighter Primary Track */}
                <path
                  d="M 20,95 C 260,25 460,175 700,95 C 940,15 1120,125 1030,235 C 930,350 440,200 230,320 C 70,410 720,400 960,395 C 1070,392 780,470 600,540"
                  stroke="#BFDBFE"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                {/* Primary Color Progress Fill (Touches bottom y=540 with zero gap) */}
                <path
                  ref={whyPathRef}
                  d="M 20,95 C 260,25 460,175 700,95 C 940,15 1120,125 1030,235 C 930,350 440,200 230,320 C 70,410 720,400 960,395 C 1070,392 780,470 600,540"
                  stroke="#1F4EAA"
                  strokeWidth="16"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1}
                />
              </svg>

              {/* 4 Core Nodes — Solid White Cards Positioned Clear of Stroke, Revealed as Stroke Arrives */}
              {[
                {
                  ...ENGINEERING_PILLARS[0],
                  stageReq: 1,
                  posClass: "top-[16%] left-[2%]",
                  tiltClass: "-rotate-1",
                },
                {
                  ...ENGINEERING_PILLARS[1],
                  stageReq: 2,
                  posClass: "top-[14%] right-[4%]",
                  tiltClass: "rotate-1",
                },
                {
                  ...ENGINEERING_PILLARS[2],
                  stageReq: 3,
                  posClass: "bottom-[22%] left-[12%]",
                  tiltClass: "-rotate-1",
                },
                {
                  ...ENGINEERING_PILLARS[3],
                  stageReq: 4,
                  posClass: "bottom-[10%] right-[4%]",
                  tiltClass: "rotate-1",
                },
              ].map((core) => {
                const Icon = core.icon;
                const active = whyStage >= core.stageReq;
                return (
                  <div
                    key={core.number}
                    className={`absolute ${core.posClass} max-w-[330px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active
                        ? "opacity-100 scale-100 translate-y-0"
                        : "opacity-0 scale-90 translate-y-4 pointer-events-none"
                    }`}
                  >
                    <div
                      className={`${core.tiltClass} rounded-2xl border border-[#1F4EAA]/25 bg-white px-5 py-4 shadow-lg`}
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="w-9 h-9 rounded-lg bg-[#1F4EAA] text-white flex items-center justify-center shrink-0 shadow-sm">
                          <Icon className="w-4 h-4" />
                        </span>
                        <h3 className="font-headline text-sm sm:text-base font-black uppercase tracking-tight text-[#1F4EAA]">
                          {core.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                        {core.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Centered Curly Vertical 4-Core Roadmap (Scroll-Animated) */}
            <div className="md:hidden relative w-full max-w-sm mx-auto pt-6 pb-16">
              <svg
                viewBox="0 0 320 880"
                className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
                fill="none"
                preserveAspectRatio="none"
              >
                {/* Lighter Primary Track */}
                <path
                  d="M 160,10 C 260,90 60,170 160,250 C 260,330 60,410 160,490 C 260,570 60,650 160,730 C 230,785 190,835 160,880"
                  stroke="#BFDBFE"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Primary Color Progress Fill */}
                <path
                  ref={whyMobilePathRef}
                  d="M 160,10 C 260,90 60,170 160,250 C 260,330 60,410 160,490 C 260,570 60,650 160,730 C 230,785 190,835 160,880"
                  stroke="#1F4EAA"
                  strokeWidth="12"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1}
                />
              </svg>

              <div className="relative z-10 flex flex-col gap-10">
                {ENGINEERING_PILLARS.slice(0, 4).map((core, idx) => {
                  const Icon = core.icon;
                  const active = whyStage >= idx + 1;
                  return (
                    <div
                      key={core.number}
                      className={`bg-white rounded-2xl border border-[#1F4EAA]/25 p-4 shadow-lg transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        active
                          ? "opacity-100 scale-100 translate-y-0"
                          : "opacity-0 scale-90 translate-y-4 pointer-events-none"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="w-8 h-8 rounded-lg bg-[#1F4EAA] text-white flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <h3 className="font-headline text-sm font-black uppercase text-[#1F4EAA]">
                          {core.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#334155] leading-relaxed">{core.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION D2 — TESTIMONIALS (Physical Stacked Deck, 10s Auto-Cycle & Flight)
          ═══════════════════════════════════════════════════════ */}
      <div
        id="testimonials"
        ref={testiRef}
        onMouseEnter={() => setTestiPaused(true)}
        onMouseLeave={() => setTestiPaused(false)}
        onFocus={handleTestimonialInteract}
        onTouchStart={(e) => {
          touchStartXRef.current = e.touches[0].clientX;
          handleTestimonialInteract();
        }}
        onTouchEnd={(e) => {
          if (touchStartXRef.current === null) return;
          const diff = e.changedTouches[0].clientX - touchStartXRef.current;
          if (Math.abs(diff) > 40) {
            advanceTestimonial(diff < 0 ? activeTestimonial + 1 : activeTestimonial - 1);
          }
          touchStartXRef.current = null;
        }}
        className="relative w-full min-h-screen flex flex-col justify-center py-16 sm:py-20 bg-[#1F4EAA] bg-subtle-texture-dark overflow-hidden"
      >
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-headline text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              What Are Our Clients Saying?
            </h2>
          </div>

          <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8">
            {/* Stacked Physical Card Deck */}
            <div className="relative w-full max-w-3xl h-[380px] sm:h-[360px]">
              {clientTestimonials.map((item, idx) => {
                const total = clientTestimonials.length;
                const offset = (idx - activeTestimonial + total) % total;
                const isExiting = exitingTestimonial === idx;

                // Show active card (offset 0), next 3 stacked cards underneath, and exiting card flying up behind
                if (!isExiting && offset > 3) return null;

                const rotations = [0, -2.5, 2.5, -1.5];
                const yOffsets = [0, 8, 14, 20];
                const scales = [1, 0.97, 0.94, 0.91];

                return (
                  <div
                    key={item.company}
                    style={
                      isExiting
                        ? {
                            animation: "cardFlyBehind 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards",
                            zIndex: 40,
                          }
                        : exitingTestimonial !== null && offset === 0
                        ? {
                            animation: "cardEnterOpposite 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards",
                            zIndex: 35,
                          }
                        : {
                            transform: `translateY(${yOffsets[offset]}px) rotate(${rotations[offset]}deg) scale(${scales[offset]})`,
                            zIndex: 30 - offset,
                            opacity: offset === 0 ? 1 : 0.92 - offset * 0.08,
                          }
                    }
                    className="absolute inset-0 bg-white rounded-3xl p-7 sm:p-11 shadow-2xl border border-white/50 flex flex-col justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    <blockquote className="font-headline text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1F4EAA] leading-[1.18] tracking-tight">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>

                    <div className="pt-5 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                      <div className="sm:col-span-5 flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-full bg-[#1F4EAA] text-white font-headline font-bold text-sm flex items-center justify-center shrink-0 shadow-md">
                          {item.initials}
                        </div>
                        <div>
                          <p className="font-headline text-sm sm:text-base font-bold text-[#1F4EAA]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#64748B] mt-0.5">{item.role}</p>
                        </div>
                      </div>
                      <div className="sm:col-span-7">
                        <p className="text-xs sm:text-sm text-[#1F4EAA]/85 font-medium leading-relaxed">
                          Verified partner engagement with{" "}
                          <span className="font-bold text-[#0F172A]">{item.company}</span> —
                          engineered for measurable market credibility and operational uptime.
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Slim Horizontal Progress Indicators Beside Stack (10s animated fill) */}
            <div className="flex lg:flex-col items-center gap-3 shrink-0">
              {clientTestimonials.map((item, idx) => {
                const isActive = activeTestimonial === idx;
                return (
                  <button
                    key={item.company}
                    type="button"
                    aria-label={`View testimonial from ${item.company}`}
                    onClick={() => {
                      handleTestimonialInteract();
                      advanceTestimonial(idx);
                    }}
                    className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                      isActive ? "w-10 bg-white/30" : "w-4 bg-white/30 hover:bg-white/60"
                    }`}
                  >
                    {isActive && (
                      <span
                        key={`prog-${activeTestimonial}`}
                        style={{
                          animation: testiPaused
                            ? "none"
                            : "progressFill5s 5s linear forwards",
                        }}
                        className="absolute inset-0 bg-white origin-left"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION E — FAQ CHAT-BUBBLE ACCORDION (Viewport-Contained, Peasiah Logomark Responder)
          ═══════════════════════════════════════════════════════ */}
      <section
        id="faq"
        className="relative w-full min-h-screen flex flex-col justify-center pt-16 sm:pt-20 pb-[220px] bg-[#F8FAFC] bg-subtle-texture"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Bold Headline (No Section Badge) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 text-center lg:text-left flex flex-col items-center lg:items-start">
              <h2 className="font-headline text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[0.95] text-[#0F172A]">
                Things You Might Ask
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                Clear answers on our visibility engagements, build-on-request power hardware,
                delivery timelines, and custom lithium battery packs.
              </p>
              <div className="mt-6 w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="group w-full sm:w-auto justify-center h-11 px-5 rounded-lg bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-sm"
                >
                  <span>Ask Us Directly</span>
                  <span className="inline-flex overflow-hidden">
                    <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Chat-Bubble Accordion */}
            <div className="lg:col-span-7 space-y-3.5">
              {HOME_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="flex flex-col">
                    {/* User Question Chat Bubble (Left-Aligned) */}
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className={`w-full sm:w-fit sm:max-w-[92%] text-left px-6 py-4 rounded-2xl rounded-bl-sm border transition-all duration-200 flex items-center justify-between gap-4 ${
                        isOpen
                          ? "bg-[#EBF2FF] border-[#1F4EAA] text-[#0F172A] font-bold shadow-sm"
                          : "bg-white border-[#E2E8F0] hover:border-[#1F4EAA]/50 text-[#0F172A] font-medium"
                      }`}
                    >
                      <span className="text-sm sm:text-base">{item.q}</span>
                      <Plus
                        className={`w-4 h-4 shrink-0 text-[#1F4EAA] transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </button>

                    {/* Peasiah Reply Chat Bubble (Right-Aligned with Logomark Avatar) */}
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="flex items-end justify-end gap-3 pl-6 sm:pl-12">
                          <div className="bg-white rounded-2xl rounded-br-sm border border-[#E2E8F0] px-6 py-4 shadow-sm text-sm text-[#334155] leading-relaxed">
                            {item.a}
                          </div>
                          <div className="w-10 h-10 rounded-full bg-[#1F4EAA] border-2 border-white shadow-md flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                            <Image
                              src="/logo/logomark-w.png"
                              alt="Peasiah Solutions"
                              width={28}
                              height={28}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
