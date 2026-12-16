"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Heading } from "./Typography";

gsap.registerPlugin(useGSAP);

export function PageTitle({ children }: { children: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-word]", {
        yPercent: 22, opacity: 0.72, duration: 0.48, stagger: 0.055,
        ease: "power2.out", clearProps: "transform,opacity",
      });
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <div ref={root} className="mt-6">
      <Heading as="h1" level="h1" aria-label={children} className="text-balance">
        {children.split(" ").map((word, index) => (
          <span key={index} aria-hidden="true">
            {index > 0 && " "}
            <span data-word className="inline-block">{word}</span>
          </span>
        ))}
      </Heading>
    </div>
  );
}
