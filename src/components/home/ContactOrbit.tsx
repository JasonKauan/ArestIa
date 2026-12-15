"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ContactOrbit() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = root.current;
      if (!trigger) return;
      gsap.from("[data-mark]", {
        scale: 0.86, opacity: 0, duration: 1.1, ease: "power2.out",
        scrollTrigger: { trigger, start: "top 95%", once: true },
      });
      gsap.utils.toArray<SVGGElement>("[data-orbit]", trigger).forEach((ring, i) => {
        gsap.to(ring, {
          svgOrigin: "300 300", rotation: i ? -360 : 360,
          duration: i ? 26 : 18, ease: "none", repeat: -1,
          scrollTrigger: { trigger, toggleActions: "play pause resume pause" },
        });
      });
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute -right-32 -top-24 -z-10 size-96 select-none opacity-25 lg:-right-16 lg:top-1/2 lg:size-[46vw] lg:max-w-[44rem] lg:-translate-y-1/2 lg:opacity-75">
      <svg viewBox="0 0 600 600" fill="none" className="absolute inset-0 size-full bg-radial from-navy/80 to-transparent to-65%">
        {[202, 272].map((radius, i) => (
          <g key={radius}>
            <circle cx="300" cy="300" r={radius} stroke="white" strokeOpacity="0.21" />
            <g data-orbit stroke="currentColor" className="text-cyan">
              <circle cx="300" cy="300" r={radius} strokeWidth="2" strokeLinecap="round"
                strokeDasharray="64 2000" transform={i ? "rotate(180 300 300)" : undefined} />
              <circle cx={300 + (i ? -radius : radius)} cy="300" r="5" fill="currentColor" />
            </g>
          </g>
        ))}
      </svg>
      <Image data-mark src="/brand/arestia-mark-bold.svg" alt="" width={280} height={280}
        className="absolute left-1/4 top-1/4 size-1/2 object-contain brightness-[2.4]" />
    </div>
  );
}
