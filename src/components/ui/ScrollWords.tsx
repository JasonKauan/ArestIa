"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Heading } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

function Word({
  word,
  range,
  progress,
  highlighted,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  highlighted: boolean;
}) {
  const opacity = useTransform(progress, range, [0.65, 1]);
  const x = useTransform(progress, range, [highlighted ? 12 : 0, 0]);
  const y = useTransform(progress, range, [highlighted ? 8 : 0, 0]);
  return (
    <motion.span
      style={{ opacity, x, y }}
      className={cn(
        "inline-block motion-reduce:opacity-100! motion-reduce:transform-none!",
        highlighted && "text-royal",
      )}
    >
      {word}
    </motion.span>
  );
}

type ScrollWordsProps = {
  text: string;
  /** Palavras (minúsculas, sem pontuação) que ganham a cor de destaque. */
  highlight?: string[];
  className?: string;
};

/** Título editorial: as palavras "acendem" uma a uma conforme a seção sobe na tela. */
export function ScrollWords({ text, highlight = [], className }: ScrollWordsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });

  const words = text.split(" ");

  return (
    <div ref={ref}>
      <Heading as="h2" level="h1" className={className} aria-label={text}>
        {words.map((word, i) => {
          const highlighted = highlight.includes(word.toLowerCase().replace(/[.,;:!?]/g, ""));
          return (
            <span key={`${word}-${i}`}>
              {i > 0 && " "}
              <Word
                word={word}
                range={[i / words.length, (i + 1) / words.length]}
                progress={scrollYProgress}
                highlighted={highlighted}
              />
            </span>
          );
        })}
      </Heading>
    </div>
  );
}
