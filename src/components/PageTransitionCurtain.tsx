"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

type TransitionStage = "idle" | "ready" | "closing" | "closed" | "opening";

export default function PageTransitionCurtain() {
  const pathname = usePathname();
  const router = useRouter();

  const [stage, setStage] = useState<TransitionStage>("idle");
  const pendingHrefRef = useRef<string | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  // Trigger opening animation once the new pathname has mounted
  useEffect(() => {
    if (stage === "closed" || stage === "closing") {
      clearTimers();
      const holdTimer = setTimeout(() => {
        setStage("opening");
        const doneTimer = setTimeout(() => {
          setStage("idle");
          pendingHrefRef.current = null;
        }, 780);
        timersRef.current.push(doneTimer);
      }, 180);
      timersRef.current.push(holdTimer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;
      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("#")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === pathname) return;

      // Prevent instant jump and run eye-closing curtain animation
      e.preventDefault();
      clearTimers();

      if (typeof window !== "undefined") {
        (window as unknown as { __peasiahSkipIntro?: boolean }).__peasiahSkipIntro = true;
      }

      const dest = `${url.pathname}${url.search}${url.hash}`;
      pendingHrefRef.current = dest;
      setStage("ready");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setStage("closing");
        });
      });

      const navTimer = setTimeout(() => {
        setStage("closed");
        router.push(dest);

        // Safety fallback in case navigation doesn't change pathname
        const safetyTimer = setTimeout(() => {
          setStage("opening");
          const endTimer = setTimeout(() => setStage("idle"), 780);
          timersRef.current.push(endTimer);
        }, 2000);
        timersRef.current.push(safetyTimer);
      }, 560);

      timersRef.current.push(navTimer);
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimers();
    };
  }, [pathname, router]);

  if (stage === "idle") {
    return null;
  }

  const isClosed = stage === "closing" || stage === "closed";
  const durationClass =
    stage === "closing" ? "duration-[550ms]" : stage === "opening" ? "duration-[750ms]" : "duration-0";

  return (
    <div
      className="fixed inset-0 z-[110] pointer-events-auto select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* TOP HALF: Closes downward (translate-y-0), opens upward (-translate-y-full) */}
      <div
        className={`absolute top-0 left-0 right-0 h-[50vh] bg-[#000000] overflow-hidden transition-transform ${durationClass} ${
          isClosed ? "translate-y-0" : "-translate-y-full"
        }`}
        style={{
          transitionTimingFunction: "cubic-bezier(0.77, 0, 0.175, 1)",
          willChange: "transform",
        }}
      >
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

      {/* BOTTOM HALF: Closes upward (translate-y-0), opens downward (translate-y-full) */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-[50vh] bg-[#000000] overflow-hidden transition-transform ${durationClass} ${
          isClosed ? "translate-y-0" : "translate-y-full"
        }`}
        style={{
          transitionTimingFunction: "cubic-bezier(0.77, 0, 0.175, 1)",
          willChange: "transform",
        }}
      >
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
