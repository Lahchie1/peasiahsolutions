"use client";

import React, { useEffect, useRef } from "react";

export default function BrandCursor() {
  const pointerRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    document.documentElement.classList.add("brand-cursor-active");

    let mouseX = -100;
    let mouseY = -100;
    let auraX = -100;
    let auraY = -100;
    let isVisible = false;
    let isInteractive = false;
    let isPressed = false;
    let rafId = 0;

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, label[for]';

    const updateAura = () => {
      auraX += (mouseX - auraX) * 0.18;
      auraY += (mouseY - auraY) * 0.18;

      if (pointerRef.current) {
        const scale = isPressed ? 0.85 : isInteractive ? 1.15 : 1;
        pointerRef.current.style.opacity = isVisible ? "1" : "0";
        pointerRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${scale})`;
      }

      if (auraRef.current) {
        const ringScale = isPressed ? 0.8 : isInteractive ? 1.45 : 1;
        const ringRotate = isInteractive ? 45 : 0;
        auraRef.current.style.opacity = isVisible ? "1" : "0";
        auraRef.current.style.transform = `translate3d(${auraX - 18}px, ${
          auraY - 18
        }px, 0) scale(${ringScale}) rotate(${ringRotate}deg)`;
        auraRef.current.style.borderColor = isInteractive
          ? "rgba(58, 107, 196, 0.85)"
          : "rgba(31, 78, 170, 0.45)";
        auraRef.current.style.backgroundColor = isInteractive
          ? "rgba(58, 107, 196, 0.1)"
          : "rgba(58, 107, 196, 0.03)";
      }

      rafId = requestAnimationFrame(updateAura);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        auraX = mouseX;
        auraY = mouseY;
        isVisible = true;
      }
      const target = e.target as HTMLElement | null;
      isInteractive = Boolean(target?.closest(interactiveSelector));
    };

    const onMouseDown = (e: MouseEvent) => {
      isPressed = true;
      if (pulseRef.current) {
        pulseRef.current.style.transition = "none";
        pulseRef.current.style.opacity = "0.75";
        pulseRef.current.style.transform = `translate3d(${e.clientX - 16}px, ${
          e.clientY - 16
        }px, 0) scale(0.4)`;
        // Force reflow so the animation replays cleanly on every click
        void pulseRef.current.offsetWidth;
        pulseRef.current.style.transition =
          "transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 420ms ease-out";
        pulseRef.current.style.opacity = "0";
        pulseRef.current.style.transform = `translate3d(${e.clientX - 16}px, ${
          e.clientY - 16
        }px, 0) scale(2.1)`;
      }
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(updateAura);

    return () => {
      document.documentElement.classList.remove("brand-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Smooth Trailing Brand Aura Ring */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] w-9 h-9 rounded-full border transition-[border-color,background-color,opacity] duration-200 will-change-transform opacity-0"
        style={{
          boxShadow: "0 0 18px rgba(31, 78, 170, 0.18)",
        }}
      />

      {/* Click Spark Ripple */}
      <div
        ref={pulseRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9997] w-8 h-8 rounded-full border-2 border-[#3A6BC4] opacity-0 will-change-transform"
      />

      {/* Custom Peasiah 4-Point Star Pointer Icon */}
      <div
        ref={pointerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -ml-1 -mt-1 opacity-0 will-change-transform transition-opacity duration-150"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "drop-shadow(0 2px 6px rgba(3, 3, 3, 0.35))" }}
        >
          {/* Crisp 4-point Peasiah Brand Star Pointer */}
          <path
            d="M3.5 3.5L11.2 19.5L13.4 13.4L19.5 11.2L3.5 3.5Z"
            fill="#1F4EAA"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="17.5" r="2.2" fill="#3A6BC4" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      </div>
    </>
  );
}
