"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ScrollSnapCarouselProps {
  children: React.ReactNode;
  className?: string;
  itemCount: number;
  showArrows?: boolean;
  autoScroll?: boolean;
  scrollSpeed?: number;
}

export default function ScrollSnapCarousel({
  children,
  className = "",
  itemCount,
  showArrows = true,
  autoScroll = false,
  scrollSpeed = 3000,
}: ScrollSnapCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [itemWidth, setItemWidth] = useState(0);
  const autoScrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateDimensions = useCallback(() => {
    if (containerRef.current && scrollRef.current) {
      setContainerWidth(containerRef.current.clientWidth);
      const firstChild = scrollRef.current.children[0] as HTMLElement;
      if (firstChild) {
        setItemWidth(firstChild.offsetWidth + 32); // item width + gap
      }
    }
  }, []);

  useEffect(() => {
    updateDimensions();
    window.addEventListener("resize", updateDimensions, { passive: true });
    return () => window.removeEventListener("resize", updateDimensions);
  }, [updateDimensions]);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const scrollLeft = scrollContainer.scrollLeft;
      const index = Math.round(scrollLeft / itemWidth);
      setActiveIndex(Math.max(0, Math.min(index, itemCount - 1)));
    };

    scrollContainer.addEventListener("scroll", handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, [itemWidth, itemCount]);

  useEffect(() => {
    if (!autoScroll) return;
    autoScrollTimer.current = setInterval(() => {
      const nextIndex = (activeIndex + 1) % itemCount;
      scrollToIndex(nextIndex);
    }, scrollSpeed);
    return () => {
      if (autoScrollTimer.current) clearInterval(autoScrollTimer.current);
    };
  }, [activeIndex, itemCount, autoScroll, scrollSpeed]);

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    setIsScrolling(true);
    scrollRef.current.scrollTo({
      left: index * itemWidth,
      behavior: "smooth",
    });
    setActiveIndex(index);
    setTimeout(() => setIsScrolling(false), 500);
  };

  const scrollPrev = () => scrollToIndex(Math.max(0, activeIndex - 1));
  const scrollNext = () => scrollToIndex(Math.min(itemCount - 1, activeIndex + 1));

  // Calculate semi-circular dot positions
  const dotPositions = React.useMemo(() => {
    const positions: { x: number; y: number }[] = [];
    const radius = 40;
    const centerX = 50;
    const centerY = 50;
    const startAngle = -Math.PI / 2;
    const endAngle = Math.PI / 2;

    for (let i = 0; i < itemCount; i++) {
      const progress = itemCount === 1 ? 0 : i / (itemCount - 1);
      const angle = startAngle + progress * (endAngle - startAngle);
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      positions.push({ x, y });
    }
    return positions;
  }, [itemCount]);

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      <div
        ref={scrollRef}
        className="flex gap-1 overflow-x-auto scroll-snap-x snap-mandatory pb-8 -mb-8 scrollbar-hide touch-pan-x"
        style={{
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {React.Children.map(children, (child, index) => {
          if (!React.isValidElement<{ className?: string; style?: React.CSSProperties }>(child)) return child;
          return React.cloneElement(child, {
            className: `${child.props.className || ""} flex-shrink-0 snap-start snap-always`,
            style: {
              ...child.props.style,
              width: "100%",
              maxWidth: "520px",
            },
          });
        })}
      </div>

      {showArrows && (
        <>
          <button
            onClick={scrollPrev}
            disabled={activeIndex === 0 || isScrolling}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-10 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full border border-zinc-200 text-zinc-600 hover:text-brand-primary hover:border-brand-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-lg"
            aria-label="Previous card"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollNext}
            disabled={activeIndex === itemCount - 1 || isScrolling}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-10 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full border border-zinc-200 text-zinc-600 hover:text-brand-primary hover:border-brand-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-lg"
            aria-label="Next card"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Semi-circular progress indicator */}
      <div className="flex justify-center pt-6">
        <svg
          width="100"
          height="100"
          viewBox="0 0 100 100"
          className="relative"
          aria-label="Card progress indicator"
        >
          {/* Semi-circle background track */}
          <path
            d="M 50 10 A 40 40 0 0 1 90 50 A 40 40 0 0 1 10 50 A 40 40 0 0 1 50 10"
            fill="none"
            stroke="#E0E2E5"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Animated progress arc */}
          <path
            d="M 50 10 A 40 40 0 0 1 90 50 A 40 40 0 0 1 10 50 A 40 40 0 0 1 50 10"
            fill="none"
            stroke="#1F4EAA"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="251.33"
            strokeDashoffset={`${251.33 * (1 - (activeIndex + 1) / itemCount)}`}
            style={{
              transition: "stroke-dashoffset 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              transformOrigin: "50px 50px",
            }}
          />

          {/* Moving dot along semi-circle */}
          {dotPositions.map((pos, i) => (
            <circle
              key={i}
              cx={pos.x}
              cy={pos.y}
              r={i === activeIndex ? 6 : 4}
              fill={i === activeIndex ? "#1F4EAA" : "#E0E2E5"}
              stroke={i === activeIndex ? "#fff" : "none"}
              strokeWidth={2}
              style={{
                transition: "all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                transformOrigin: "50px 50px",
              }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}