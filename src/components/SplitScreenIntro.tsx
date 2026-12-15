"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

let hasPlayedIntro = false;

export default function SplitScreenIntro() {
  const shouldSkip =
    hasPlayedIntro ||
    (typeof window !== "undefined" &&
      Boolean((window as unknown as { __peasiahSkipIntro?: boolean }).__peasiahSkipIntro));

  const [stage, setStage] = useState<"holding" | "splitting" | "done">(
    shouldSkip ? "done" : "holding"
  );

  useEffect(() => {
    if (shouldSkip) {
      hasPlayedIntro = true;
      (window as unknown as { __peasiahIntroDone?: boolean }).__peasiahIntroDone = true;
      window.dispatchEvent(new CustomEvent("homepage-revealed"));
      return;
    }

    // Stage 1: Ultra-brief brand mark hold (100ms) before rapid split
    const splitTimer = setTimeout(() => {
      setStage("splitting");
    }, 100);

    // Stage 2: Curtain split animation takes 380ms (total 480ms from load)
    const doneTimer = setTimeout(() => {
      hasPlayedIntro = true;
      (window as unknown as { __peasiahIntroDone?: boolean }).__peasiahIntroDone = true;
      setStage("done");
      // Notify navigation bar and other components that homepage is fully revealed
      window.dispatchEvent(new CustomEvent("homepage-revealed"));
    }, 480);

    return () => {
      clearTimeout(splitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (stage === "done") {
    return null;
  }

  const isSplitting = stage === "splitting";

  return (
    <div
      className="fixed inset-0 z-[100] pointer-events-auto select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* TOP HALF: Moves upward (-translate-y-full) */}
      <div
        className={`absolute top-0 left-0 right-0 h-1/2 bg-[#000000] overflow-hidden transition-transform duration-[380ms] ${
          isSplitting ? "-translate-y-full" : "translate-y-0"
        }`}
        style={{
          transitionTimingFunction: "cubic-bezier(0.77, 0, 0.175, 1)",
          willChange: "transform",
        }}
      >
        {/* Top half of the centered logo */}
        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 flex items-center justify-center">
          <Image
            src="/logo/logo-w.png"
            alt="Peasiah Solutions"
            width={320}
            height={80}
            className="w-56 sm:w-72 md:w-88 max-w-none h-auto object-contain"
            priority
          />
        </div>
      </div>

      {/* BOTTOM HALF: Moves downward (translate-y-full) */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-1/2 bg-[#000000] overflow-hidden transition-transform duration-[380ms] ${
          isSplitting ? "translate-y-full" : "translate-y-0"
        }`}
        style={{
          transitionTimingFunction: "cubic-bezier(0.77, 0, 0.175, 1)",
          willChange: "transform",
        }}
      >
        {/* Bottom half of the centered logo */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <Image
            src="/logo/logo-w.png"
            alt="Peasiah Solutions"
            width={320}
            height={80}
            className="w-56 sm:w-72 md:w-88 max-w-none h-auto object-contain"
            priority
          />
        </div>
      </div>
    </div>
  );
}
