"use client";

import type { MouseEvent, PropsWithChildren } from "react";
import { useCallback } from "react";

export function HeroSurface({ children }: PropsWithChildren) {
  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    event.currentTarget.style.setProperty("--mouse-x", `${x}%`);
    event.currentTarget.style.setProperty("--mouse-y", `${y}%`);
  }, []);

  return (
    <div
      onMouseMove={handleMouseMove}
      className="masked-spotlight overflow-hidden rounded-[40px] border border-white/10 bg-hero-gradient/5 p-[1px] shadow-[0_0_120px_rgba(79,228,156,0.08)]"
    >
      <div className="relative overflow-hidden rounded-[39px] bg-gradient-to-b from-ink-700/80 via-ink-900 to-ink-900">
        {children}
      </div>
    </div>
  );
}
