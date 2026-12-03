"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";

const PeasiahStar3D = dynamic(() => import("./PeasiahStar3D"), { ssr: false });

export default function AboutStarShowcase() {
  const dropRef = useRef(0.5);
  return (
    <div className="relative w-full h-full min-h-[340px] flex items-center justify-center">
      <PeasiahStar3D isBlue={true} dropProgressRef={dropRef} />
    </div>
  );
}
