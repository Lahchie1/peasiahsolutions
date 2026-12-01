import React from "react";

interface GoldEmblemProps {
  className?: string;
  size?: number;
}

export default function GoldEmblem({ className = "", size = 44 }: GoldEmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Peasiah Solutions Emblem"
    >
      <defs>
        {/* Metallic Gold Gradients */}
        <linearGradient id="goldGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2C6" />
          <stop offset="30%" stopColor="#E7C76B" />
          <stop offset="70%" stopColor="#D6A83F" />
          <stop offset="100%" stopColor="#99701E" />
        </linearGradient>

        <linearGradient id="goldGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="25%" stopColor="#F5E29F" />
          <stop offset="60%" stopColor="#D6A83F" />
          <stop offset="100%" stopColor="#7A5612" />
        </linearGradient>

        <linearGradient id="goldFacetLeft" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#D6A83F" />
          <stop offset="100%" stopColor="#99701E" />
        </linearGradient>

        <linearGradient id="goldFacetRight" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#FFF1BE" />
          <stop offset="100%" stopColor="#D6A83F" />
        </linearGradient>

        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Ambient Gold Halo */}
      <circle cx="50" cy="50" r="42" fill="url(#goldGradient1)" opacity="0.08" filter="url(#goldGlow)" />

      {/* Concentric Thin Orbit Ring */}
      <circle
        cx="50"
        cy="50"
        r="44"
        stroke="url(#goldGradient1)"
        strokeWidth="1"
        strokeOpacity="0.4"
        strokeDasharray="4 3"
      />

      {/* Geometric Hexagonal / Faceted Diamond Emblem */}
      {/* Outer Hexagon / Faceted Shield */}
      <path
        d="M50 12 L82 30 L82 70 L50 88 L18 70 L18 30 Z"
        stroke="url(#goldGradient1)"
        strokeWidth="1.5"
        fill="#080809"
        fillOpacity="0.85"
      />

      {/* Internal Precision Facets */}
      {/* Top Facet */}
      <path d="M50 12 L66 38 L34 38 Z" fill="url(#goldGradient2)" fillOpacity="0.9" />

      {/* Left Facet */}
      <path d="M18 30 L34 38 L34 66 L18 70 Z" fill="url(#goldFacetLeft)" fillOpacity="0.85" />

      {/* Right Facet */}
      <path d="M82 30 L66 38 L66 66 L82 70 Z" fill="url(#goldFacetRight)" fillOpacity="0.85" />

      {/* Bottom Facet */}
      <path d="M50 88 L66 66 L34 66 Z" fill="url(#goldFacetLeft)" fillOpacity="0.95" />

      {/* Central Prism / Diamond Core */}
      <polygon
        points="50,26 68,50 50,74 32,50"
        fill="url(#goldGradient1)"
        stroke="#FFFFFF"
        strokeWidth="0.75"
        strokeOpacity="0.8"
      />

      {/* Core Specular Star Accent */}
      <circle cx="50" cy="50" r="3" fill="#FFFFFF" opacity="0.9" filter="url(#goldGlow)" />
    </svg>
  );
}
