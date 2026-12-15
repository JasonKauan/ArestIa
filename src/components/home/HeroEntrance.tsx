"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Container } from "@/components/ui/Container";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

export function HeroEntrance({ children, className }: { children: ReactNode; className: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power2.out" } })
        .from("[data-word]", { yPercent: 22, opacity: 0.72, duration: 0.48, stagger: 0.055 }, 0)
        .from("[data-draw=orbit]", { drawSVG: "0%", duration: 1.25 }, 0)
        .from("[data-draw=outline]", { drawSVG: "0%", duration: 0.85 }, 0)
        .from("[data-draw=detail]", { drawSVG: "0%", duration: 0.46, stagger: 0.035 }, 0.22)
        .from("[data-draw=accent]", { drawSVG: "0%", duration: 0.62 }, 0.44)
        .from("[data-draw=connection]", { drawSVG: "100% 100%", duration: 0.34, stagger: 0.065 }, 0.74)
        .from("[data-node]", { opacity: 0, duration: 0.28, stagger: 0.065 }, 0.94);
    });
    return () => media.revert();
  }, { scope: root });

  return <Container ref={root} className={className}>{children}</Container>;
}
