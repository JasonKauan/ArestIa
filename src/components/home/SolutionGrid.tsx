"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function SolutionGrid({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia(grid);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const desktop = window.matchMedia("(min-width: 64rem)");
      grid.current?.querySelectorAll("article").forEach((card, index) => {
        const timeline = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: card,
            start: "top 94%",
            once: true,
          },
        });
        const delay = desktop.matches ? index * 0.12 : 0;
        timeline.from(card, { opacity: 0, y: 18, duration: 0.48 }, delay);

        const lines = card.querySelectorAll("[data-response] > div");
        const messages = card.querySelectorAll("[data-message]");
        const bars = card.querySelectorAll("[data-chart] > div");
        if (lines.length) {
          timeline.from(lines, {
            scaleX: 0, transformOrigin: "left", duration: 0.38, stagger: 0.12,
          }, delay + 0.22);
        }
        if (messages.length) {
          timeline.from(messages, {
            opacity: 0, y: 10, scale: 0.94, duration: 0.35, stagger: 0.28,
          }, delay + 0.16);
        }
        if (bars.length) {
          timeline.from(bars, {
            scaleY: 0, transformOrigin: "bottom", duration: 0.5, stagger: 0.055,
          }, delay + 0.18);
        }
      });
    });
    return () => media.revert();
  }, { scope: grid });

  return <div ref={grid} className="grid gap-5 lg:grid-cols-3">{children}</div>;
}
