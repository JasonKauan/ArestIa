"use client";

import { useInView } from "motion/react";
import { useRef } from "react";

export function TypedTitle({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.3 });
  const step = Math.min(45, 1500 / children.length);

  return (
    <span ref={ref} aria-hidden="true" data-typing={visible}>
      {Array.from(children, (letter, index) => (
        <span
          key={index}
          className="typed-letter"
          style={{
            animationDelay: `${200 + index * step}ms`,
            animationPlayState: visible ? "running" : "paused",
          }}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}
