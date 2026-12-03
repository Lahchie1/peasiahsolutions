"use client";

import React, { useEffect, useRef } from "react";

function parseRgb(color: string): [number, number, number, number] | null {
  const match = color.match(
    /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i
  );
  if (!match) return null;
  return [
    Number(match[1]),
    Number(match[2]),
    Number(match[3]),
    match[4] !== undefined ? Number(match[4]) : 1,
  ];
}

function isDarkSurface(el: HTMLElement | null): boolean {
  let current: HTMLElement | null = el;
  while (current && current !== document.documentElement) {
    const bg = window.getComputedStyle(current).backgroundColor;
    const rgba = parseRgb(bg);
    if (rgba && rgba[3] > 0.15) {
      const [r, g, b] = rgba;
      // Relative luminance (0..1); primary blue #1F4EAA (~0.10) & black #030303 (~0.0) are both < 0.45
      const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      return luminance < 0.45;
    }
    current = current.parentElement;
  }
  // Fallback to body background (#030303)
  const bodyRgba = parseRgb(window.getComputedStyle(document.body).backgroundColor);
  if (bodyRgba) {
    const luminance = (0.2126 * bodyRgba[0] + 0.7152 * bodyRgba[1] + 0.0722 * bodyRgba[2]) / 255;
    return luminance < 0.45;
  }
  return true;
}

export default function BrandCursor() {
  const pointerRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const pointerFillRef = useRef<SVGPathElement>(null);
  const pointerDotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    document.documentElement.classList.add("brand-cursor-active");

    let targetX = -100;
    let targetY = -100;
    let pointerX = -100;
    let pointerY = -100;
    let auraX = -100;
    let auraY = -100;
    let isVisible = false;
    let isInteractive = false;
    let isPressed = false;
    let onDark = true;
    let rafId = 0;

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, label[for]';

    const updateCursor = () => {
      // Smooth exponential interpolation for both pointer and trailing aura
      pointerX += (targetX - pointerX) * 0.45;
      pointerY += (targetY - pointerY) * 0.45;
      auraX += (targetX - auraX) * 0.14;
      auraY += (targetY - auraY) * 0.14;

      if (pointerRef.current) {
        const scale = isPressed ? 0.85 : isInteractive ? 1.15 : 1;
        pointerRef.current.style.opacity = isVisible ? "1" : "0";
        pointerRef.current.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) scale(${scale})`;
      }

      if (pointerFillRef.current && pointerDotRef.current) {
        if (onDark) {
          pointerFillRef.current.setAttribute("fill", "#FFFFFF");
          pointerFillRef.current.setAttribute("stroke", "#0F172A");
          pointerDotRef.current.setAttribute("fill", "#FFFFFF");
          pointerDotRef.current.setAttribute("stroke", "#1F4EAA");
        } else {
          pointerFillRef.current.setAttribute("fill", "#1F4EAA");
          pointerFillRef.current.setAttribute("stroke", "#FFFFFF");
          pointerDotRef.current.setAttribute("fill", "#3A6BC4");
          pointerDotRef.current.setAttribute("stroke", "#FFFFFF");
        }
      }

      if (auraRef.current) {
        const ringScale = isPressed ? 0.8 : isInteractive ? 1.45 : 1;
        const ringRotate = isInteractive ? 45 : 0;
        auraRef.current.style.opacity = isVisible ? "1" : "0";
        auraRef.current.style.transform = `translate3d(${auraX - 18}px, ${
          auraY - 18
        }px, 0) scale(${ringScale}) rotate(${ringRotate}deg)`;
        if (onDark) {
          auraRef.current.style.borderColor = isInteractive
            ? "rgba(255, 255, 255, 0.9)"
            : "rgba(255, 255, 255, 0.55)";
          auraRef.current.style.backgroundColor = isInteractive
            ? "rgba(255, 255, 255, 0.12)"
            : "rgba(255, 255, 255, 0.04)";
          auraRef.current.style.boxShadow = "0 0 18px rgba(255, 255, 255, 0.2)";
        } else {
          auraRef.current.style.borderColor = isInteractive
            ? "rgba(31, 78, 170, 0.9)"
            : "rgba(31, 78, 170, 0.45)";
          auraRef.current.style.backgroundColor = isInteractive
            ? "rgba(31, 78, 170, 0.1)"
            : "rgba(31, 78, 170, 0.03)";
          auraRef.current.style.boxShadow = "0 0 18px rgba(31, 78, 170, 0.18)";
        }
      }

      rafId = requestAnimationFrame(updateCursor);
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        pointerX = targetX;
        pointerY = targetY;
        auraX = targetX;
        auraY = targetY;
        isVisible = true;
      }
      const target = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      isInteractive = Boolean(target?.closest(interactiveSelector));
      onDark = isDarkSurface(target);
    };

    const onMouseDown = (e: MouseEvent) => {
      isPressed = true;
      if (pulseRef.current) {
        pulseRef.current.style.borderColor = onDark ? "#FFFFFF" : "#3A6BC4";
        pulseRef.current.style.transition = "none";
        pulseRef.current.style.opacity = "0.8";
        pulseRef.current.style.transform = `translate3d(${e.clientX - 16}px, ${
          e.clientY - 16
        }px, 0) scale(0.4)`;
        void pulseRef.current.offsetWidth;
        pulseRef.current.style.transition =
          "transform 460ms cubic-bezier(0.16, 1, 0.3, 1), opacity 460ms ease-out";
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
    rafId = requestAnimationFrame(updateCursor);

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
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] w-9 h-9 rounded-full border transition-[border-color,background-color,opacity] duration-200 will-change-transform opacity-0"
      />
      <div
        ref={pulseRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9997] w-8 h-8 rounded-full border-2 border-[#3A6BC4] opacity-0 will-change-transform"
      />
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
          <path
            ref={pointerFillRef}
            d="M3.5 3.5L11.2 19.5L13.4 13.4L19.5 11.2L3.5 3.5Z"
            fill="#1F4EAA"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle
            ref={pointerDotRef}
            cx="17.5"
            cy="17.5"
            r="2.2"
            fill="#3A6BC4"
            stroke="#FFFFFF"
            strokeWidth="1"
          />
        </svg>
      </div>
    </>
  );
}
