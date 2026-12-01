"use client";

import React, { useState } from "react";
import { MessageSquare } from "lucide-react";

export default function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3"
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Tooltip: appears on button hover, exits when mouse leaves */}
      <div
        className={`hidden sm:flex items-center gap-2 bg-[#121315] text-white text-xs font-mono py-2 px-3.5 rounded-lg border border-zinc-700 shadow-xl transition-all duration-200 ${
          showTooltip
            ? "opacity-100 translate-x-0 pointer-events-auto"
            : "opacity-0 translate-x-2 pointer-events-none"
        }`}
      >
        <span>Need quick answers? Chat on WhatsApp</span>
      </div>

      <a
        href="https://wa.me/2348066726631?text=Hello%20Peasiah%20Solutions,%20I%20am%20reaching%20out%20from%20your%20website%20to%20enquire%20about%20your%20solutions."
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400"
        aria-label="Contact Peasiah Solutions on WhatsApp: 08066726631"
        title="Chat with Peasiah Solutions on WhatsApp: 08066726631"
      >
        <MessageSquare className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
      </a>
    </div>
  );
}
