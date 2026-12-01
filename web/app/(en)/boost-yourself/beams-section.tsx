"use client";

import React, { useEffect, useState } from "react";
import { BackgroundBeams } from "@/components/ui/background-beams";

// BackgroundBeams animates its beams with Math.random() values. Next 16
// Cache Components forbids unstable values during prerender, so the beams
// mount on the client only, after hydration.
export function BeamsSection({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <section id="formula" className="relative overflow-hidden py-24 lg:py-28">
      {mounted && <BackgroundBeams className="opacity-50" />}
      <div className="relative z-10 mx-auto max-w-6xl px-5">{children}</div>
    </section>
  );
}
