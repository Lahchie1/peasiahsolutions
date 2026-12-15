"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  MessageSquare,
} from "lucide-react";

// Exact heading durations in video seconds as specified:
// 1. 1st heading: 0s – 1.8s (shows immediately after navbar, centered)
// 2. 2nd heading: 3.0s – 5.8s
// 3. 3rd heading: 7.0s – 9.6s
// 4. 4th heading: 10.8s – 13.5s
// 5. 5th heading: 15.1s – 17.6s
// 6. 6th heading: 18.5s – 22.38s (final scene sequence: stays permanently visible)
interface TimeWindow {
  id: number;
  label: string;
  startSec: number;
  endSec: number;
}

const HEADING_WINDOWS: TimeWindow[] = [
  // startSec: -0.4 → heading 01 is fully visible at time 0 (before any scroll)
  { id: 1, label: "01 / INTRODUCTION", startSec: -0.4, endSec: 1.8 },
  { id: 2, label: "02 / LOGO DESIGN", startSec: 3.0, endSec: 5.8 },
  { id: 3, label: "03 / BRAND COLLATERAL", startSec: 7.0, endSec: 9.6 },
  { id: 4, label: "04 / SOCIAL MEDIA", startSec: 10.8, endSec: 13.5 },
  { id: 5, label: "05 / DIGITAL PLATFORMS", startSec: 15.1, endSec: 17.6 },
  { id: 6, label: "06 / ENERGY & MOBILITY", startSec: 18.5, endSec: 22.38 },
];

const TOTAL_VIDEO_DURATION = 22.38;

// Scroll progress checkpoints aligned with the 6 hero scenes + final card transition:
// Heading 1 starts at 0%, Headings 2-6 sit at their window midpoints inside 0..0.88,
// and 1.0 lands cleanly on the resized hero card before the next section.
const SNAP_CHECKPOINTS: number[] = [
  0,
  ...HEADING_WINDOWS.slice(1).map(
    (win) => (((win.startSec + win.endSec) / 2) / TOTAL_VIDEO_DURATION) * 0.88
  ),
  1,
];

export default function CinematicScrollExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetProgressRef = useRef<number>(0);
  const smoothedProgressRef = useRef<number>(0);
  const targetTimeRef = useRef<number>(0);
  const lastCommittedProgressRef = useRef<number>(-1);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isTouchActiveRef = useRef<boolean>(false);
  const isProgrammaticSnapRef = useRef<boolean>(false);
  const reducedMotionRef = useRef<boolean>(false);
  const hasDispatchedResizeRef = useRef<boolean>(false);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [activeWindowIndex, setActiveWindowIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState<number>(1440);
  const [viewportHeight, setViewportHeight] = useState<number>(900);
  const [heroHeadingRevealed, setHeroHeadingRevealed] = useState<boolean>(false);

  // Animate Heading 01 into view immediately on revisit, or right after intro curtain completes
  useEffect(() => {
    if ((window as unknown as { __peasiahIntroDone?: boolean }).__peasiahIntroDone) {
      setHeroHeadingRevealed(true);
      return;
    }

    let revealTimer: ReturnType<typeof setTimeout> | null = null;
    const handleRevealed = () => {
      setHeroHeadingRevealed(true);
    };

    window.addEventListener("homepage-revealed", handleRevealed);
    const safetyTimer = setTimeout(() => setHeroHeadingRevealed(true), 520);

    return () => {
      window.removeEventListener("homepage-revealed", handleRevealed);
      if (revealTimer) clearTimeout(revealTimer);
      clearTimeout(safetyTimer);
    };
  }, []);

  // Track viewport dimensions for exact navbar width & aspect ratio matching during transition
  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
      setViewportHeight(window.innerHeight);
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Track reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Jump to specific scene when clicked on the HUD
  const handleJumpToScene = (windowIndex: number) => {
    if (!containerRef.current) return;
    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    const win = HEADING_WINDOWS[windowIndex];
    const targetSec = windowIndex === 0 ? 0 : (win.startSec + win.endSec) / 2;
    // Map second to scrub progress (0.0 to 0.88 is video scrub; 0.88 to 1.0 is scale-down)
    const scrubRatio = targetSec / TOTAL_VIDEO_DURATION;
    const targetProgress = scrubRatio * 0.88;

    const containerTop = containerRef.current.offsetTop;
    const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
    const targetScrollY = containerTop + targetProgress * scrollableDistance;

    isProgrammaticSnapRef.current = true;
    window.scrollTo({
      top: targetScrollY,
      behavior: reducedMotionRef.current ? "auto" : "smooth",
    });
    setTimeout(() => {
      isProgrammaticSnapRef.current = false;
    }, 650);
  };

  // Compute raw scroll progress (0..1) inside #cinematic-showcase and schedule checkpoint snap on idle
  const updateTargetFromScroll = useCallback(() => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const totalScrollableDistance = containerRef.current.offsetHeight - windowHeight;
    if (totalScrollableDistance <= 0) return;

    const scrolledFromTop = -rect.top;
    const rawProgress = scrolledFromTop / totalScrollableDistance;
    const clampedProgress = Math.min(1, Math.max(0, rawProgress));
    targetProgressRef.current = clampedProgress;

    // Schedule gentle snap to nearest checkpoint when scrolling stops strictly inside the hero section
    if (snapTimerRef.current) {
      clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }

    if (
      !reducedMotionRef.current &&
      !isProgrammaticSnapRef.current &&
      !isTouchActiveRef.current &&
      rawProgress > 0.005 &&
      rawProgress < 0.995
    ) {
      snapTimerRef.current = setTimeout(() => {
        if (!containerRef.current || isTouchActiveRef.current || reducedMotionRef.current) return;
        const currentRect = containerRef.current.getBoundingClientRect();
        const dist = containerRef.current.offsetHeight - window.innerHeight;
        if (dist <= 0) return;
        const currentRaw = -currentRect.top / dist;
        if (currentRaw <= 0.005 || currentRaw >= 0.995) return;

        let nearest = SNAP_CHECKPOINTS[0];
        let minDiff = Math.abs(currentRaw - nearest);
        for (let i = 1; i < SNAP_CHECKPOINTS.length; i++) {
          const diff = Math.abs(currentRaw - SNAP_CHECKPOINTS[i]);
          if (diff < minDiff) {
            minDiff = diff;
            nearest = SNAP_CHECKPOINTS[i];
          }
        }

        if (minDiff < 0.003) return;

        const targetScrollY = containerRef.current.offsetTop + nearest * dist;
        isProgrammaticSnapRef.current = true;
        window.scrollTo({ top: targetScrollY, behavior: "smooth" });
        setTimeout(() => {
          isProgrammaticSnapRef.current = false;
        }, 650);
      }, 140);
    }
  }, []);

  // Preload & prime video decoder + continuous rAF lerp interpolation loop
  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
    let lastTs = performance.now();
    let hasPrimed = false;
    const video = videoRef.current;

    const syncVideoToTime = (timeSec: number) => {
      if (!video || video.readyState < 1 || video.seeking) return;
      if (Math.abs(video.currentTime - timeSec) > 0.025) {
        try {
          video.currentTime = timeSec;
        } catch {
          // Ignore if metadata is not yet ready
        }
      }
    };

    const primeDecoder = () => {
      if (!video || hasPrimed) return;
      hasPrimed = true;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "true");
      video.setAttribute("webkit-playsinline", "true");

      if (targetTimeRef.current > 0.1) {
        syncVideoToTime(targetTimeRef.current);
        return;
      }

      const p = video.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          video.pause();
          syncVideoToTime(targetTimeRef.current);
        }).catch(() => {
          syncVideoToTime(targetTimeRef.current);
        });
      } else {
        syncVideoToTime(targetTimeRef.current);
      }
    };

    const onSeeked = () => syncVideoToTime(targetTimeRef.current);

    if (video) {
      video.addEventListener("loadedmetadata", primeDecoder);
      video.addEventListener("loadeddata", onSeeked);
      video.addEventListener("canplay", onSeeked);
      video.addEventListener("seeked", onSeeked);
      if (video.readyState >= 1) {
        primeDecoder();
      }
    }

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const target = targetProgressRef.current;
      const current = smoothedProgressRef.current;
      let next = current;

      if (reducedMotionRef.current || Math.abs(target - current) < 0.0004) {
        next = target;
      } else {
        // Frame-rate independent exponential smoothing toward target scroll progress
        const alpha = 1 - Math.pow(1 - 0.14, dt * 60);
        next = current + (target - current) * alpha;
      }
      smoothedProgressRef.current = next;

      const videoProgress = Math.min(1, next / 0.88);
      const targetTime = videoProgress * TOTAL_VIDEO_DURATION;
      targetTimeRef.current = targetTime;
      syncVideoToTime(targetTime);

      if (Math.abs(next - lastCommittedProgressRef.current) > 0.0004) {
        lastCommittedProgressRef.current = next;
        setScrollProgress(next);
        setCurrentTimeSec(targetTime);

        if (next >= 0.88 && !hasDispatchedResizeRef.current) {
          hasDispatchedResizeRef.current = true;
          window.dispatchEvent(new CustomEvent("hero-resize-start"));
        } else if (next < 0.85 && hasDispatchedResizeRef.current) {
          hasDispatchedResizeRef.current = false;
        }

        let currentIdx = 0;
        for (let i = 0; i < HEADING_WINDOWS.length; i++) {
          if (targetTime >= HEADING_WINDOWS[i].startSec && targetTime <= HEADING_WINDOWS[i].endSec) {
            currentIdx = i;
            break;
          }
          if (targetTime < HEADING_WINDOWS[i].startSec) {
            currentIdx = Math.max(0, i - 1);
            break;
          }
        }
        if (targetTime >= HEADING_WINDOWS[HEADING_WINDOWS.length - 1].startSec) {
          currentIdx = HEADING_WINDOWS.length - 1;
        }
        setActiveWindowIndex(currentIdx);
      }

      rafId = requestAnimationFrame(tick);
    };

    const onTouchStart = () => {
      isTouchActiveRef.current = true;
      isProgrammaticSnapRef.current = false;
      if (snapTimerRef.current) {
        clearTimeout(snapTimerRef.current);
        snapTimerRef.current = null;
      }
    };

    const onTouchEnd = () => {
      isTouchActiveRef.current = false;
      updateTargetFromScroll();
    };

    const onWheel = () => {
      isProgrammaticSnapRef.current = false;
    };

    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    window.addEventListener("resize", updateTargetFromScroll, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });

    updateTargetFromScroll();
    smoothedProgressRef.current = targetProgressRef.current;
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
      if (video) {
        video.removeEventListener("loadedmetadata", primeDecoder);
        video.removeEventListener("loadeddata", onSeeked);
        video.removeEventListener("canplay", onSeeked);
        video.removeEventListener("seeked", onSeeked);
      }
      window.removeEventListener("scroll", updateTargetFromScroll);
      window.removeEventListener("resize", updateTargetFromScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("wheel", onWheel);
    };
  }, [updateTargetFromScroll]);

  // Calculate opacity and transform for an exact time window (in seconds)
  // When isLastHeading is true, heading 06 stays visible once faded in!
  const getHeadingStyle = (startSec: number, endSec: number, isLastHeading = false) => {
    const fadeBufferSec = 0.35; // gentle fade in/out duration in seconds
    const fadeInEnd = startSec + fadeBufferSec;
    const fadeOutStart = endSec - fadeBufferSec;

    let opacity = 0;
    let translateY = 14;
    let scale = 0.98;

    if (currentTimeSec >= startSec) {
      if (currentTimeSec < fadeInEnd) {
        const factor = (currentTimeSec - startSec) / fadeBufferSec;
        opacity = factor;
        translateY = 14 * (1 - factor);
        scale = 0.98 + 0.02 * factor;
      } else if (!isLastHeading && currentTimeSec > fadeOutStart) {
        const factor = (endSec - currentTimeSec) / fadeBufferSec;
        opacity = factor;
        translateY = -14 * (1 - factor);
        scale = 1 - 0.02 * (1 - factor);
      } else {
        // Last heading remains permanently visible inside the card
        opacity = 1;
        translateY = 0;
        scale = 1;
      }
    }

    return {
      opacity: Math.max(0, Math.min(1, opacity)),
      transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
      pointerEvents: opacity > 0.4 ? ("auto" as const) : ("none" as const),
      visibility: opacity > 0.01 ? ("visible" as const) : ("hidden" as const),
    };
  };

  // SCALE-DOWN TRANSITION TO CARD (MAINTAINING INITIAL 16:9 ASPECT RATIO)
  // Background switches instantly to white (#FFFFFF) as hero resizes
  const transitionStart = 0.88;
  const isTransitioning = scrollProgress >= transitionStart;
  const transitionFactor = isTransitioning
    ? Math.min(1, (scrollProgress - transitionStart) / (1 - transitionStart))
    : 0;

  const isMobileViewport = viewportWidth < 768;
  const targetWidthPx = isMobileViewport
    ? Math.max(280, viewportWidth - 28)
    : Math.min(viewportWidth - 48, 1280);
  // Desktop: 16:9 card; Mobile: tall editorial frame filling the marked viewport area
  const targetHeightPx = isMobileViewport
    ? Math.max(420, viewportHeight - 110)
    : Math.min(Math.round(targetWidthPx * (9 / 16)), viewportHeight - 64);

  const currentWidthPx = isTransitioning
    ? viewportWidth - (viewportWidth - targetWidthPx) * transitionFactor
    : viewportWidth;

  const currentHeightPx = isTransitioning
    ? viewportHeight - (viewportHeight - targetHeightPx) * transitionFactor
    : viewportHeight;

  const cardBorderRadius = transitionFactor * 28; // up to rounded-3xl (28px)
  const cardScale = 1 - 0.02 * transitionFactor;
  const cardShadow = "none";

  return (
    <div
      ref={containerRef}
      className={`relative w-full transition-colors duration-500 ${
        isTransitioning ? "bg-[#FFFFFF]" : "bg-[#030303]"
      }`}
      style={{ height: "700vh" }}
      id="cinematic-showcase"
    >
      {/* PINNED STAGE (Sticky Viewport) - Switches background to white (#FFFFFF) as requested */}
      <div
        className={`sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center p-0 transition-colors duration-500 ${
          isTransitioning ? "bg-[#FFFFFF]" : "bg-[#030303]"
        }`}
      >
        {/* RESIZING HERO CARD WRAPPER (Desktop 16:9, Mobile Tall Editorial Frame) */}
        <div
          className="relative flex items-center justify-center transition-all duration-300 overflow-hidden mx-auto"
          style={{
            width: isTransitioning ? `${currentWidthPx}px` : "100%",
            height: isTransitioning ? `${currentHeightPx}px` : "100vh",
            maxWidth: isTransitioning ? `${targetWidthPx}px` : "100%",
            maxHeight: isTransitioning ? `${targetHeightPx}px` : "100vh",
            aspectRatio: isTransitioning && !isMobileViewport ? "16 / 9" : "unset",
            borderRadius: `${cardBorderRadius}px`,
            boxShadow: cardShadow,
            transform: `scale(${cardScale})`,
          }}
        >
          {/* ATMOSPHERIC OVERHEAD SPOTLIGHT BEAMS (Royal Blue / Cool White) */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[70vw] max-w-4xl h-[70vh] rounded-full opacity-50 z-10"
            style={{
              background:
                "radial-gradient(ellipse at 50% 10%, rgba(255, 255, 255, 0.22) 0%, rgba(31, 78, 170, 0.15) 35%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />

          {/* VOLUMETRIC CONE LIGHT BEAMS */}
          <div
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] h-full opacity-35 z-10"
            style={{
              background:
                "conic-gradient(from 180deg at 50% 0%, transparent 65deg, rgba(255, 255, 255, 0.08) 85deg, rgba(31, 78, 170, 0.08) 95deg, transparent 115deg)",
              filter: "blur(50px)",
            }}
          />

          {/* PRIMARY CINEMATIC VIDEO SCRUB ENGINE */}
          <div className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden z-0">
            <video
              ref={videoRef}
              poster="/images/scenes/scene-01-intro.jpg"
              playsInline
              muted
              preload="auto"
              className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-300"
              style={{
                filter: "contrast(1.05) brightness(0.95)",
                transform: `scale(${1 + 0.06 * transitionFactor})`,
              }}
            >
              <source src="/videos/hero-scrub.mp4" type="video/mp4" />
            </video>

            {/* CINEMATIC FLOOR VIGNETTE & CONCENTRIC ILLUMINATION RINGS */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/60 z-10" />
            <div className="pointer-events-none absolute inset-0 bg-radial-at-c from-transparent via-[#030303]/20 to-[#030303]/90 z-10" />

            {/* Perspective Studio Floor Concentric Ring (Brand Royal Blue) */}
            <div
              className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[120vw] max-w-6xl h-64 opacity-30 z-10"
              style={{
                perspective: "600px",
              }}
            >
              <div
                className="w-full h-full rounded-[100%] border border-[#1F4EAA]/40"
                style={{
                  transform: "rotateX(75deg)",
                  boxShadow:
                    "0 0 60px rgba(31, 78, 170, 0.35), inset 0 0 60px rgba(255, 255, 255, 0.12)",
                }}
              />
            </div>
          </div>

          {/* CINEMATIC STAGE OVERLAYS (EXACT TIMING DURATION WINDOWS) */}
          <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-full flex items-center justify-between pointer-events-none">
            {/* ========================================================
                HEADING 01 (0s – 1.8s): INTRODUCTION (CENTERED)
                Animates into view immediately after navbar appears, before scroll starts
                ======================================================== */}
            <div
              style={{
                ...getHeadingStyle(HEADING_WINDOWS[0].startSec, HEADING_WINDOWS[0].endSec),
                ...(currentTimeSec <= 0.1 && !heroHeadingRevealed
                  ? {
                      opacity: 0,
                      transform: "translate3d(0, 20px, 0) scale(0.98)",
                      pointerEvents: "none" as const,
                    }
                  : {}),
              }}
              className="absolute inset-x-6 sm:inset-x-12 top-[20%] sm:top-[22%] flex flex-col items-center justify-center text-center max-w-2xl mx-auto transition-all duration-700 ease-out"
            >
              {/* Subtle transparent radial gradient behind heading for high visibility */}
              <div
                className="pointer-events-none absolute -inset-8 sm:-inset-16 rounded-full -z-10"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.35) 55%, transparent 75%)",
                  filter: "blur(20px)",
                }}
              />

              <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[1.05] drop-shadow-2xl text-center">
                Be Seen.{" "}
                <span className="text-[#6096FF] drop-shadow-[0_2px_18px_rgba(31,78,170,0.65)]">
                  Stay Powered.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-xl text-zinc-200 font-light max-w-2xl text-center leading-relaxed drop-shadow-md">
                Peasiah Solutions delivers creative branding, corporate visibility, and reliable energy solutions that help businesses stand out and grow.
              </p>

              {/* Relative CTA for Heading 1 - 8px rounded corners & Royal Blue brand color */}
              <div className="mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/contact"
                  className="group pointer-events-auto w-full sm:w-auto justify-center px-6 py-3.5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all shadow-lg flex items-center gap-2"
                >
                  <span>Start An Engagement</span>
                  <span className="inline-flex overflow-hidden">
                    <ArrowRight className="w-3.5 h-3.5 icon-fly" />
                  </span>
                </Link>
                <Link
                  href="/visibility"
                  className="pointer-events-auto w-full sm:w-auto justify-center text-center px-6 py-3.5 bg-transparent hover:bg-white/10 text-white font-headline text-xs font-semibold uppercase tracking-wider rounded-[8px] border border-white/35 transition-all"
                >
                  <span>Explore Solutions</span>
                </Link>
              </div>

              {/* Short Hero Testimonial + 3 Circular Profile Images */}
              <div className="mt-[72px] flex flex-col items-center gap-3 max-w-xl mx-auto">
                <div className="flex -space-x-2.5">
                  {[
                    "/images/avatars/client-1.jpg",
                    "/images/avatars/client-2.jpg",
                    "/images/avatars/client-3.jpg",
                  ].map((src, i) => (
                    <div
                      key={src}
                      className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-[#030303] ring-1 ring-white/25 bg-zinc-800 shadow-md"
                    >
                      <Image
                        src={src}
                        alt={`Peasiah client ${i + 1}`}
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs sm:text-sm italic text-zinc-300/95 leading-relaxed text-center max-w-lg drop-shadow">
                  &ldquo;Peasiah understood our vision and brought it to life. The creativity,
                  attention to detail and professionalism made all the difference.&rdquo;
                </p>
              </div>
            </div>

            {/* ========================================================
                4 SOCIAL PROOFS (Left & Right pairs, 40px vertical spacing, visible glass)
                ======================================================== */}
            {[
              {
                sideClass: "left-3 lg:left-4 xl:left-6",
                items: [
                  {
                    stat: "20+ Forward Thinking Businesses",
                    sub: "Across all 36 Nigerian states",
                    delay: "200ms",
                  },
                  {
                    stat: "Quick response time",
                    sub: "Direct WhatsApp advisory desk",
                    delay: "480ms",
                  },
                ],
              },
              {
                sideClass: "right-3 lg:right-4 xl:right-6",
                items: [
                  {
                    stat: "Creative & Distinctive Designs",
                    sub: "Crafted for market authority",
                    delay: "340ms",
                  },
                  {
                    stat: "Result driven marketing",
                    sub: "Built for measurable growth",
                    delay: "620ms",
                  },
                ],
              },
            ].map((group, gIdx) => {
              const showProof =
                heroHeadingRevealed && currentTimeSec <= HEADING_WINDOWS[0].endSec;
              return (
                <div
                  key={gIdx}
                  className={`hidden md:flex flex-col gap-[40px] absolute top-1/2 -translate-y-1/2 ${group.sideClass}`}
                >
                  {group.items.map((proof) => (
                    <div
                      key={proof.stat}
                      style={{ transitionDelay: showProof ? proof.delay : "0ms" }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-white/12 backdrop-blur-md border border-white/25 shadow-[0_8px_32px_rgba(31,78,170,0.22)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        showProof
                          ? "opacity-100 scale-100 translate-y-0"
                          : "opacity-0 scale-90 translate-y-3"
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-[#3A6BC4] shrink-0 shadow-[0_0_8px_rgba(58,107,196,0.9)]" />
                      <div>
                        <p className="font-headline text-xs font-bold text-white leading-tight">
                          {proof.stat}
                        </p>
                        <p className="text-[11px] text-zinc-200/85 leading-tight mt-0.5">
                          {proof.sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}

            {/* ========================================================
                HEADING 02 (3.0s – 5.8s): CREATIVE LOGO. ELEVATED IDENTITY
                ======================================================== */}
            <div
              style={getHeadingStyle(HEADING_WINDOWS[1].startSec, HEADING_WINDOWS[1].endSec)}
              className="absolute inset-x-5 sm:inset-x-12 top-[44%] sm:top-1/2 -translate-y-1/2 flex flex-col items-center text-center sm:items-start sm:text-left max-w-3xl transition-all duration-300"
            >
              {/* Subtle transparent linear gradient behind heading */}
              <div
                className="pointer-events-none absolute -inset-8 sm:-inset-14 rounded-2xl -z-10"
                style={{
                  background:
                    "radial-gradient(ellipse at 25% 50%, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0.38) 60%, transparent 80%)",
                  filter: "blur(20px)",
                }}
              />

              <h2 className="font-headline text-2xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.08] drop-shadow-2xl">
                Creative Logo.
                <br />
                <span className="text-[#6096FF] drop-shadow-[0_2px_18px_rgba(31,78,170,0.65)]">Elevated Identity</span>
              </h2>

              <p className="mt-2.5 sm:mt-4 text-sm sm:text-xl text-zinc-200 max-w-xl leading-relaxed font-light drop-shadow-md">
                Turning bold ideas into meaningful, high-trust market solutions. We craft visual
                identities that elevate Nigerian businesses beyond informal freelancing into
                institutional stature.
              </p>

              {/* Relative CTA for Heading 2 - 8px rounded corners & Royal Blue */}
              <div className="mt-4 sm:mt-6 w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3">
                <Link
                  href="/visibility#packages"
                  className="pointer-events-auto w-full sm:w-auto justify-center px-5 py-2.5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all shadow-md flex items-center gap-2"
                >
                  <span>View Brand Packages</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/work"
                  className="pointer-events-auto w-full sm:w-auto text-center px-5 py-2.5 bg-black/40 hover:bg-black/60 text-white font-headline text-xs font-semibold uppercase tracking-wider rounded-[8px] border border-white/20 transition-all backdrop-blur-sm"
                >
                  <span>See Case Studies</span>
                </Link>
              </div>
            </div>

            {/* ========================================================
                HEADING 03 (7.0s – 9.6s): BRAND COLLATERAL
                ======================================================== */}
            <div
              style={getHeadingStyle(HEADING_WINDOWS[2].startSec, HEADING_WINDOWS[2].endSec)}
              className="absolute inset-x-5 sm:inset-x-12 top-[44%] sm:top-1/2 -translate-y-1/2 flex flex-col items-center text-center sm:items-end sm:text-right max-w-3xl sm:ml-auto transition-all duration-300"
            >
              {/* Subtle transparent gradient behind heading */}
              <div
                className="pointer-events-none absolute -inset-8 sm:-inset-14 rounded-2xl -z-10"
                style={{
                  background:
                    "radial-gradient(ellipse at 75% 50%, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0.38) 60%, transparent 80%)",
                  filter: "blur(20px)",
                }}
              />

              <h2 className="font-headline text-2xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.08] drop-shadow-2xl">
                One Identity.
                <br />
                <span className="text-[#6096FF] drop-shadow-[0_2px_18px_rgba(31,78,170,0.65)]">Every Impression.</span>
              </h2>

              <p className="mt-2.5 sm:mt-4 text-sm sm:text-lg text-zinc-200 max-w-xl leading-relaxed font-light drop-shadow-md">
                Thoughtfully designed brand experiences that communicate institutional value, build
                instant investor recognition, and create lasting market impressions.
              </p>

              {/* Relative CTA for Heading 3 - 8px rounded corners & Royal Blue */}
              <div className="mt-4 sm:mt-6 w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-end gap-2.5 sm:gap-3">
                <Link
                  href="/visibility"
                  className="pointer-events-auto w-full sm:w-auto justify-center px-5 py-2.5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all shadow-md flex items-center gap-2"
                >
                  <span>Explore Stationery</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20want%20to%20enquire%20about%20corporate%20brand%20identity%20design."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto w-full sm:w-auto justify-center px-5 py-2.5 bg-black/40 hover:bg-black/60 text-white font-headline text-xs font-semibold uppercase tracking-wider rounded-[8px] border border-white/20 transition-all flex items-center gap-1.5 backdrop-blur-sm"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>
            </div>

            {/* ========================================================
                HEADING 04 (10.8s – 13.5s): SOCIAL MEDIA CREATIVES
                ======================================================== */}
            <div
              style={getHeadingStyle(HEADING_WINDOWS[3].startSec, HEADING_WINDOWS[3].endSec)}
              className="absolute inset-x-5 sm:inset-x-12 top-[44%] sm:top-1/2 -translate-y-1/2 flex flex-col items-center text-center sm:items-start sm:text-left max-w-3xl transition-all duration-300"
            >
              {/* Subtle transparent gradient behind heading */}
              <div
                className="pointer-events-none absolute -inset-8 sm:-inset-14 rounded-2xl -z-10"
                style={{
                  background:
                    "radial-gradient(ellipse at 25% 50%, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0.38) 60%, transparent 80%)",
                  filter: "blur(20px)",
                }}
              />

              <h2 className="font-headline text-2xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.08] drop-shadow-2xl">
                Creative Exposure.
                <br />
                <span className="text-[#6096FF] drop-shadow-[0_2px_18px_rgba(31,78,170,0.65)]">Built For Your Brand.</span>
              </h2>

              <p className="mt-2.5 sm:mt-4 text-sm sm:text-lg text-zinc-200 max-w-xl leading-relaxed font-light drop-shadow-md">
                We create professional social media designs that elevate brand identity, attract audiences, and drive engagement through eye-catching graphics and consistent visual branding.
              </p>

              {/* Relative CTA for Heading 4 - 8px rounded corners & Royal Blue */}
              <div className="mt-4 sm:mt-6 w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3">
                <Link
                  href="/contact"
                  className="pointer-events-auto w-full sm:w-auto justify-center px-5 py-2.5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all shadow-md flex items-center gap-2"
                >
                  <span>Request Creative Design</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/visibility"
                  className="pointer-events-auto w-full sm:w-auto text-center px-5 py-2.5 bg-black/40 hover:bg-black/60 text-white font-headline text-xs font-semibold uppercase tracking-wider rounded-[8px] border border-white/20 transition-all backdrop-blur-sm"
                >
                  <span>Growth Package Details</span>
                </Link>
              </div>
            </div>

            {/* ========================================================
                HEADING 05 (15.1s – 17.6s): DIGITAL PLATFORMS
                ======================================================== */}
            <div
              style={getHeadingStyle(HEADING_WINDOWS[4].startSec, HEADING_WINDOWS[4].endSec)}
              className="absolute inset-x-5 sm:inset-x-12 top-[44%] sm:top-1/2 -translate-y-1/2 flex flex-col items-center text-center sm:items-end sm:text-right max-w-3xl sm:ml-auto transition-all duration-300"
            >
              {/* Subtle transparent gradient behind heading */}
              <div
                className="pointer-events-none absolute -inset-8 sm:-inset-14 rounded-2xl -z-10"
                style={{
                  background:
                    "radial-gradient(ellipse at 75% 50%, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0.38) 60%, transparent 80%)",
                  filter: "blur(20px)",
                }}
              />

              <h2 className="font-headline text-2xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.08] drop-shadow-2xl">
                One Experience.
                <br />
                <span className="text-[#6096FF] drop-shadow-[0_2px_18px_rgba(31,78,170,0.65)]">Every Screen.</span>
              </h2>

              <p className="mt-2.5 sm:mt-4 text-sm sm:text-lg text-zinc-200 max-w-xl leading-relaxed font-light drop-shadow-md">
                Modern digital platforms built to deliver seamless, authoritative experiences across desktop, tablet, and mobile.
              </p>

              {/* Relative CTA for Heading 5 - 8px rounded corners & Royal Blue */}
              <div className="mt-4 sm:mt-6 w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-end gap-2.5 sm:gap-3">
                <Link
                  href="/visibility"
                  className="pointer-events-auto w-full sm:w-auto justify-center px-5 py-2.5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all shadow-md flex items-center gap-2"
                >
                  <span>Review Web Platforms</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="pointer-events-auto w-full sm:w-auto text-center px-5 py-2.5 bg-black/40 hover:bg-black/60 text-white font-headline text-xs font-semibold uppercase tracking-wider rounded-[8px] border border-white/20 transition-all backdrop-blur-sm"
                >
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>

            {/* ========================================================
                HEADING 06 (18.5s – 22.38s): ENERGY AND MOBILITY
                PERSISTENT: DOES NOT EXIT THE VIEW!
                ======================================================== */}
            <div
              style={getHeadingStyle(HEADING_WINDOWS[5].startSec, HEADING_WINDOWS[5].endSec, true)}
              className="absolute inset-x-6 sm:inset-x-12 top-1/2 -translate-y-1/2 flex flex-col items-center text-center max-w-4xl mx-auto transition-all duration-300"
            >
              {/* Subtle transparent gradient behind heading */}
              <div
                className="pointer-events-none absolute -inset-8 sm:-inset-16 rounded-full -z-10"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.35) 55%, transparent 75%)",
                  filter: "blur(20px)",
                }}
              />

              <h2 className="font-headline text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white leading-[1.05] drop-shadow-2xl">
                Powering a{" "}
                <span className="text-[#6096FF] drop-shadow-[0_2px_18px_rgba(31,78,170,0.65)]">
                  Brighter Future.
                </span>
              </h2>

              <p className="mt-4 text-base sm:text-xl text-zinc-200 max-w-2xl leading-relaxed font-light drop-shadow-md">
                Smart energy and mobility solutions designed for resilient Nigerians.
              </p>

              {/* Relative CTA for Heading 6 - 8px rounded corners & Royal Blue */}
              <div className="mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/power"
                  className="pointer-events-auto w-full sm:w-auto justify-center px-6 py-3.5 bg-[#1F4EAA] hover:bg-[#183D88] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all shadow-lg flex items-center gap-2"
                >
                  <span>Explore Power Solutions</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="pointer-events-auto w-full sm:w-auto justify-center text-center px-6 py-3.5 bg-black/40 hover:bg-black/60 text-white font-headline text-xs font-semibold uppercase tracking-wider rounded-[8px] border border-white/20 transition-all backdrop-blur-sm"
                >
                  <span>Request Hardware Quote</span>
                </Link>
              </div>
            </div>
          </div>

          {/* BOTTOM TIMELINE HUD */}
          <div className="absolute bottom-6 inset-x-6 sm:inset-x-12 z-30 flex items-center justify-between pointer-events-auto border-t border-white/10 pt-4 bg-gradient-to-t from-black/80 to-transparent">
            {/* Active Scene Indicator Label in Royal Blue */}
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#1F4EAA] animate-pulse"></span>
              <span className="text-[#6096FF] font-semibold tracking-wider">
                {HEADING_WINDOWS[activeWindowIndex].label}
              </span>
            </div>

            {/* Interactive Scene Segment Indicators */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {HEADING_WINDOWS.map((win, idx) => {
                const isActive = idx === activeWindowIndex;
                return (
                  <button
                    key={win.id}
                    onClick={() => handleJumpToScene(idx)}
                    className={`group relative h-2 transition-all duration-300 rounded-full flex items-center ${
                      isActive ? "w-10 bg-[#1F4EAA]" : "w-4 bg-white/20 hover:bg-white/50"
                    }`}
                    title={`${win.label}: ${win.startSec}s – ${win.endSec}s`}
                    aria-label={`Jump to ${win.label}`}
                  >
                    <span className="sr-only">{win.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
