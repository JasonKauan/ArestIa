"use client";

import type { PointerEvent, ReactNode } from "react";

export function SegmentSpotlight({ children, className }: { children: ReactNode; className: string }) {
  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || !window.matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    if (!(event.target instanceof Element)) return;
    const card = event.target.closest<HTMLElement>(".segment-spotlight");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    card.dataset.lit = "";
  };

  return <div className={className} onPointerMove={follow}>{children}</div>;
}
