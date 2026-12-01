"use client";

import React, { useRef, useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";

interface TrustedBrand {
  id: number;
  name: string;
  category: string;
  position: "upper" | "lower";
  logo: string;
}

const TRUSTED_BRANDS: TrustedBrand[] = [
  { id: 1, name: "Vertex Energies", category: "Renewable Energy & Storage", position: "upper", logo: "/images/brands/vertex.svg" },
  { id: 2, name: "Kreston Advisory", category: "Corporate Legal & Consulting", position: "lower", logo: "/images/brands/kreston.svg" },
  { id: 3, name: "Aura Logistics", category: "Commercial Transport & Fleet", position: "upper", logo: "/images/brands/aura.svg" },
  { id: 4, name: "NovaPay Technologies", category: "Fintech & Payments", position: "lower", logo: "/images/brands/novapay.svg" },
  { id: 5, name: "Zircon Retail Group", category: "Consumer Goods & E-Commerce", position: "upper", logo: "/images/brands/zircon.svg" },
  { id: 6, name: "Nexora Health", category: "Medical Logistics & Supplies", position: "lower", logo: "/images/brands/nexora.svg" },
  { id: 7, name: "Helios Power Labs", category: "Energy Storage Systems", position: "upper", logo: "/images/brands/helios.svg" },
];

// ─── LAYOUT CONSTANTS ──────────────────────────────────────────────────────────
// 4 circles visible at a time on desktop viewport
const CIRCLE_SIZE = 180;
const CIRCLE_SIZE_SM = 128;
const GAP_H = 148;
const GAP_H_SM = 92;
const ROW_GAP = 104; // Generous vertical gap so continuous S-wave flows horizontally between rows without touching circles
const FIRST_EXTRA = CIRCLE_SIZE; // Double margin on first circle

function cubicBezier(
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number]
): [number, number] {
  const mt = 1 - t;
  const x = mt * mt * mt * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t * t * t * p3[0];
  const y = mt * mt * mt * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t * t * t * p3[1];
  return [x, y];
}

function cubicBezierTangent(
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number]
): number {
  const mt = 1 - t;
  const dx = 3 * (mt * mt * (p1[0] - p0[0]) + 2 * mt * t * (p2[0] - p1[0]) + t * t * (p3[0] - p2[0]));
  const dy = 3 * (mt * mt * (p1[1] - p0[1]) + 2 * mt * t * (p2[1] - p1[1]) + t * t * (p3[1] - p2[1]));
  return Math.atan2(dy, dx) * (180 / Math.PI);
}

interface PathSegment {
  p0: [number, number];
  p1: [number, number];
  p2: [number, number];
  p3: [number, number];
  startAngle: number;
  endAngle: number;
}

function buildPathSegments(
  brands: TrustedBrand[],
  cs: number,
  gapH: number,
  firstExtra: number
): { segments: PathSegment[]; circleX: number[]; circleY: number[]; trackHeight: number } {
  const r = cs / 2;
  const yU = r;
  const yL = cs + ROW_GAP + r;
  const trackHeight = cs * 2 + ROW_GAP;

  const circleX = brands.map((_, i) => firstExtra + i * (cs + gapH) + r);
  const circleY = brands.map((b) => (b.position === "upper" ? yU : yL));

  const segments: PathSegment[] = [];
  const clearance = Math.round(cs * 0.19); // ~34px on desktop, ~24px on mobile — stays clear of outer ring

  for (let i = 0; i < brands.length - 1; i++) {
    const curr = brands[i];
    const next = brands[i + 1];
    const cx = circleX[i];
    const cy = circleY[i];
    const nx = circleX[i + 1];
    const ny = circleY[i + 1];
    const midX = (cx + nx) / 2;

    if (curr.position === "upper" && next.position === "lower") {
      // UPPER -> LOWER:
      // True horizontal S-wave (p1.y = p0.y, p2.y = p3.y) passing cleanly underneath upper circle
      // and curving through the open gap to pass cleanly above lower circle (never pointing into circles).
      const yStart = cy + r + clearance;
      const yEnd = ny - r - clearance;
      const p0: [number, number] = [cx, yStart];
      const p1: [number, number] = [midX, yStart];
      const p2: [number, number] = [midX, yEnd];
      const p3: [number, number] = [nx, yEnd];
      segments.push({ p0, p1, p2, p3, startAngle: 0, endAngle: 0 });
    } else if (curr.position === "lower" && next.position === "upper") {
      // LOWER -> UPPER:
      // True horizontal S-wave passing cleanly above lower circle and curving through the open gap
      // to pass cleanly underneath upper circle.
      const yStart = cy - r - clearance;
      const yEnd = ny + r + clearance;
      const p0: [number, number] = [cx, yStart];
      const p1: [number, number] = [midX, yStart];
      const p2: [number, number] = [midX, yEnd];
      const p3: [number, number] = [nx, yEnd];
      segments.push({ p0, p1, p2, p3, startAngle: 0, endAngle: 0 });
    }
  }

  // Final Pinned Drop Segment:
  // Curves smoothly from horizontal flow beneath the 7th circle down to the base of the section.
  const lx = circleX[brands.length - 1];
  const ly = circleY[brands.length - 1];
  const exitX = lx;
  const exitY = ly + r + clearance;
  const crashEndY = trackHeight + 240;
  segments.push({
    p0: [exitX, exitY],
    p1: [exitX + 45, exitY + 40],
    p2: [exitX + 20, crashEndY - 60],
    p3: [exitX, crashEndY],
    startAngle: 0,
    endAngle: 90,
  });

  return { segments, circleX, circleY, trackHeight };
}

export default function BrandTrustSection() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeBrandIdx, setActiveBrandIdx] = useState(0);
  // Per-circle liquid fill levels (0 to 100). First circle starts 100% full!
  const [circleFills, setCircleFills] = useState<number[]>(() =>
    TRUSTED_BRANDS.map((_, i) => (i === 0 ? 100 : 0))
  );
  const [exitProgress, setExitProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [vpWidth, setVpWidth] = useState(1280);
  const [iconPos, setIconPos] = useState<[number, number]>([0, 0]);
  const [iconAngle, setIconAngle] = useState(90);
  const [brandInView, setBrandInView] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setBrandInView(true);
      },
      { threshold: 0.04 }
    );
    obs.observe(outer);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const update = () => {
      setIsMobile(window.innerWidth < 640);
      setVpWidth(window.innerWidth);
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const cs = isMobile ? CIRCLE_SIZE_SM : CIRCLE_SIZE;
  const gapH = isMobile ? GAP_H_SM : GAP_H;
  const r = cs / 2;

  const { segments, circleX, circleY, trackHeight } = useMemo(
    () => buildPathSegments(TRUSTED_BRANDS, cs, gapH, FIRST_EXTRA),
    [cs, gapH]
  );

  const handleScroll = useCallback(() => {
    const outer = outerRef.current;
    if (!outer) return;
    const rect = outer.getBoundingClientRect();
    const outerH = outer.offsetHeight;
    const windowH = window.innerHeight;
    const totalScrollable = outerH - windowH;
    if (totalScrollable <= 0) return;

    const scrolledFromTop = -rect.top;
    const N = TRUSTED_BRANDS.length;

    if (scrolledFromTop <= totalScrollable) {
      const p = Math.min(1, Math.max(0, scrolledFromTop / totalScrollable));
      const dropSplit = 0.85; // First 85% = 7 brand circles; final 15% = arrow drops to base while STILL pinned

      if (p <= dropSplit) {
        const brandP = p / dropSplit;
        const u = brandP * (N - 1);
        const segIdx = Math.min(N - 2, Math.floor(u));
        const t = Math.min(1, Math.max(0, u - segIdx));

        const activeIdx = t < 0.5 ? segIdx : segIdx + 1;
        setActiveBrandIdx(activeIdx);
        setExitProgress(0);
        window.dispatchEvent(new CustomEvent("brand-arrow-drop", { detail: { progress: 0 } }));

        // Liquid fill & drain sequence
        const nextFills = new Array(N).fill(0);
        if (t <= 0.45) {
          nextFills[segIdx] = Math.round((1 - t / 0.45) * 100);
        } else if (t >= 0.55) {
          nextFills[segIdx + 1] = Math.round(((t - 0.55) / 0.45) * 100);
        }
        setCircleFills(nextFills);

        // Smooth S-wave Bezier movement & tangent rotation
        const seg = segments[segIdx];
        if (seg) {
          const [ix, iy] = cubicBezier(t, seg.p0, seg.p1, seg.p2, seg.p3);
          const tangent = cubicBezierTangent(t, seg.p0, seg.p1, seg.p2, seg.p3);
          setIconPos([ix, iy]);
          setIconAngle(tangent);
        }
      } else {
        // ── PINNED DROP PHASE: Arrow drops to base of Brand section before unpinning ──
        const dropT = Math.min(1, Math.max(0, (p - dropSplit) / (1 - dropSplit)));
        setActiveBrandIdx(N - 1);
        const lastFills = new Array(N).fill(0);
        lastFills[N - 1] = 100;
        setCircleFills(lastFills);
        setExitProgress(dropT);

        const dropSeg = segments[N - 1];
        if (dropSeg) {
          const trackTop = trackRef.current ? trackRef.current.getBoundingClientRect().top : 0;
          const baseYInTrack = Math.max(dropSeg.p0[1] + 80, windowH - trackTop - 16);
          const p3Updated: [number, number] = [dropSeg.p0[0], baseYInTrack];
          const p2Updated: [number, number] = [dropSeg.p0[0] + 20, baseYInTrack - 55];
          const [ix, iy] = cubicBezier(dropT, dropSeg.p0, dropSeg.p1, p2Updated, p3Updated);
          const tangent = cubicBezierTangent(dropT, dropSeg.p0, dropSeg.p1, p2Updated, p3Updated);
          setIconPos([ix, iy]);
          setIconAngle(tangent);
        }

        window.dispatchEvent(new CustomEvent("brand-arrow-drop", { detail: { progress: dropT } }));
      }
    } else {
      // ── UNPINNED: Arrow has reached base of section & start of About Us ──
      setActiveBrandIdx(N - 1);
      const lastFills = new Array(N).fill(0);
      lastFills[N - 1] = 100;
      setCircleFills(lastFills);
      setExitProgress(1);
      window.dispatchEvent(new CustomEvent("brand-arrow-drop", { detail: { progress: 1 } }));
    }
  }, [segments]);

  // Set initial position of play icon below circle 1 pointing down
  useEffect(() => {
    const seg0 = segments[0];
    if (seg0) {
      setIconPos(seg0.p0);
      setIconAngle(seg0.startAngle);
    }
  }, [segments]);

  useEffect(() => {
    let animId: number;
    const onScroll = () => {
      animId = requestAnimationFrame(handleScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animId);
    };
  }, [handleScroll]);

  const totalTrackW =
    FIRST_EXTRA + TRUSTED_BRANDS.length * cs + (TRUSTED_BRANDS.length - 1) * gapH + FIRST_EXTRA;

  // Horizontal track auto-scroll to keep current active circle visible in viewport
  const availableW = Math.min(vpWidth, 1280);
  const halfVp = availableW / 2;
  const idealTx = halfVp - circleX[activeBrandIdx];
  const minTx = -(totalTrackW - availableW);
  const clampedTx = Math.min(FIRST_EXTRA / 2, Math.max(minTx, idealTx));

  return (
    <div
      ref={outerRef}
      className="relative w-full"
      style={{ height: `${(TRUSTED_BRANDS.length + 1) * 100}vh` }}
      id="brand-trust-section"
    >
      <div
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center pt-14 sm:pt-16 bg-[#FFFFFF]"
        style={{ zIndex: 10 }}
      >
        {/* Section Heading */}
        <div
          className={`relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-8 sm:mb-12 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            brandInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="font-headline text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#1A1A1A] leading-tight">
            Brands That Trust Us
          </h2>
        </div>

        {/* Animation Stage */}
        <div
          className={`relative w-full overflow-visible transition-all duration-700 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            brandInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
          style={{ height: `${trackHeight + 140}px`, maxWidth: "100vw" }}
        >
          <div
            ref={trackRef}
            className="absolute top-0"
            style={{
              width: `${totalTrackW}px`,
              height: `${trackHeight}px`,
              transform: `translateX(${clampedTx}px)`,
              transition: "transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            {/* ── TRAVELING PLAY ICON / ARROW (Wavy path + smooth drop into About Us) ── */}
            <div
              className="absolute z-30 pointer-events-none"
              style={{
                left: `${iconPos[0]}px`,
                top: `${iconPos[1]}px`,
                transform: `translate(-50%, -50%) rotate(${iconAngle}deg)`,
                transformOrigin: "center center",
                transition: "transform 0.05s linear, opacity 0.25s ease",
                opacity: exitProgress >= 0.98 ? 0 : 1,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                style={{
                  width: isMobile ? 22 : 28,
                  height: isMobile ? 22 : 28,
                  color: "#1F4EAA",
                }}
              >
                <polygon points="5,3 22,12 5,21" fill="currentColor" />
              </svg>
            </div>

            {/* ── BRAND CIRCLES (Concentric Outer Ring + Animated Liquid Fill/Drain) ── */}
            {TRUSTED_BRANDS.map((brand, idx) => {
              const isActive = idx === activeBrandIdx;
              const cx = circleX[idx];
              const cy = circleY[idx];
              const isUpper = brand.position === "upper";
              const fillPct = circleFills[idx] ?? 0;
              const isLiquidBehindText = fillPct >= 48;

              return (
                <div
                  key={brand.id}
                  className="absolute"
                  style={{
                    left: `${cx - r}px`,
                    top: `${cy - r}px`,
                    width: `${cs}px`,
                    height: `${cs}px`,
                  }}
                >
                  {/* Concentric Outer Ring (Matches reference video frame_001) */}
                  <div
                    className={`absolute -inset-2 rounded-full pointer-events-none transition-all duration-300 ${
                      isActive || fillPct > 0
                        ? "border-2 border-[#1F4EAA] scale-100 opacity-100 shadow-[0_0_24px_rgba(31,78,170,0.22)]"
                        : "border border-transparent scale-95 opacity-0"
                    }`}
                  />

                  {/* Main Circle Body with Overflow Hidden for Liquid */}
                  <div className="relative w-full h-full rounded-full border border-[#E0E2E5] bg-[#E5E7EB] overflow-hidden flex flex-col items-center justify-center text-center select-none p-3 shadow-sm">
                    {/* Animated Liquid Wave Fill / Drain */}
                    {fillPct > 0 && (
                      <div
                        className="absolute inset-x-0 bottom-0 pointer-events-none"
                        style={{ height: `${fillPct}%` }}
                      >
                        {/* Oscillating Sinusoidal Wave Cap */}
                        {fillPct < 99 && (
                          <div className="absolute -top-3.5 inset-x-0 h-4 overflow-hidden pointer-events-none">
                            <svg
                              viewBox="0 0 400 24"
                              preserveAspectRatio="none"
                              className="w-[200%] h-full animate-wave-slide"
                              aria-hidden="true"
                            >
                              <path
                                d="M0 12 Q50 0 100 12 T200 12 T300 12 T400 12 V24 H0 Z"
                                fill="#1F4EAA"
                              />
                            </svg>
                          </div>
                        )}
                        <div className="w-full h-full bg-[#1F4EAA]" />
                      </div>
                    )}

                    {/* Circle Content: Brand Logo Image only (no text inside circles) */}
                    <div className="relative z-10 flex items-center justify-center w-full h-full p-4">
                      <Image
                        src={brand.logo}
                        alt={brand.name}
                        width={110}
                        height={44}
                        className={`w-24 sm:w-28 h-auto object-contain transition-all duration-300 ${
                          isLiquidBehindText ? "brightness-0 invert drop-shadow-sm" : ""
                        }`}
                      />
                    </div>
                  </div>

                  {/* ── STYLED SVG ARROW + INFO CARD beside active circle ── */}
                  {isActive && (
                    <div
                      className="absolute top-1/2 -translate-y-1/2 z-40 pointer-events-none flex items-center gap-2"
                      style={{ left: `${cs + 10}px` }}
                    >
                      <div style={{ width: isMobile ? 38 : 52, height: isMobile ? 24 : 32, flexShrink: 0 }}>
                        <Image
                          src={isUpper ? "/svgs/arrow-down.svg" : "/svgs/arrow-up.svg"}
                          alt={isUpper ? "arrow down" : "arrow up"}
                          width={52}
                          height={32}
                          className="w-full h-full object-contain drop-shadow-sm"
                        />
                      </div>
                      <div className="w-44 sm:w-56 p-3 sm:p-4 rounded-[8px] bg-white border border-[#E0E2E5] shadow-[0_12px_32px_rgba(0,0,0,0.12)] flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-headline font-extrabold text-[11px] sm:text-sm text-[#1A1A1A] uppercase tracking-tight leading-tight">
                            {brand.name}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1F4EAA] shrink-0" />
                        </div>
                        <span className="font-mono text-[9px] sm:text-[10px] font-semibold text-[#1F4EAA] uppercase tracking-wider">
                          {brand.category}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}