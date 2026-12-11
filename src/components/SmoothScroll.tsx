"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Respect user's reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Keep native momentum scrolling frictionless on touch devices; use Lenis for wheel smoothing
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Global scroll-into-view reveal for all elements across all pages
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const candidates = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main h1, main h2, main h3, main p, main article, main form, main .grid > *, #testimonials > div, footer .grid > *"
      )
    );

    const targets = candidates.filter((el) => {
      if (el.dataset.scrollReveal === "done") return false;
      if (
        el.closest(
          "#cinematic-showcase, #about-section, #why-choose-us, .animate-marquee-loop, .animate-wave-ltr"
        )
      ) {
        return false;
      }
      // Avoid overriding elements that manage their own opacity/transform transitions (e.g. stacked deck cards, FAQ accordion)
      if (el.closest("#testimonials .max-w-3xl, #faq .grid-rows-\\[0fr\\]")) {
        return false;
      }
      return true;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "translate3d(0, 0, 0)";
            el.dataset.scrollReveal = "done";
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -20px 0px" }
    );

    targets.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.94) {
        const delayMs = (idx % 4) * 45;
        el.style.opacity = "0";
        el.style.transform = "translate3d(0, 20px, 0)";
        el.style.transition = `opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`;
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return <>{children}</>;
}
