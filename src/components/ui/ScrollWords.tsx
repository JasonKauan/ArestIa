"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heading } from "@/components/ui/Typography";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ScrollWordsProps = {
  phrases: string[];
  /** Palavras (minúsculas, sem pontuação) que ganham a cor de destaque. */
  highlight?: string[];
  className?: string;
};

/** Título editorial: as palavras "acendem" uma a uma conforme a seção sobe na tela. */
export function ScrollWords({ phrases, highlight = [], className }: ScrollWordsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const title = ref.current;
    if (!title) return;
    const media = gsap.matchMedia(title);
    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      mobile: "(max-width: 47.999rem)",
    }, ({ conditions }) => {
      if (!conditions?.motion) return;
      gsap.from(conditions.mobile ? "[data-phrase]" : "[data-word]", {
        opacity: 0.56,
        ease: "none",
        stagger: 0.24,
        duration: 0.46,
        scrollTrigger: {
          trigger: title,
          start: "top 88%",
          end: "bottom 56%",
          scrub: 0.25,
        },
      });

      const mark = title.closest("section")?.querySelector("[data-manifesto-mark]");
      if (mark) {
        gsap.timeline({ repeat: -1, defaults: { ease: "sine.inOut" } })
          .to(mark, { xPercent: -4, yPercent: -4, rotation: 4, duration: 5 })
          .to(mark, { xPercent: -2, yPercent: 2, rotation: -3, duration: 5 })
          .to(mark, { xPercent: 0, yPercent: 0, rotation: 0, duration: 4 });
      }
    });
    return () => media.revert();
  }, { scope: ref });

  return (
    <div ref={ref}>
      <Heading as="h2" level="h1" className={className} aria-label={phrases.join(" ")}>
        {phrases.map((phrase, i) => (
          <span data-phrase key={phrase}>
            {i > 0 && " "}
            {phrase.split(" ").map((word, j) => {
              const accent = highlight.includes(word.toLowerCase().replace(/[.,;:!?]/g, ""));
              return (
                <span data-word key={j} className={accent ? "text-royal" : undefined}>
                  {j > 0 && " "}{word}
                </span>
              );
            })}
          </span>
        ))}
      </Heading>
    </div>
  );
}
