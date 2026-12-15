"use client";

import { useLayoutEffect, useRef } from "react";

const frameCount = 27;
const durationMs = 900;
const firstRevealMs = 0;
const alphabet = "abcdefghi!jklmnopqrstuvw?xy#z0%123*4567/?89";

// Keep the first frame identical on the server and during hydration.
function firstGlyph(letter: string, position: number) {
  const index = (position * 17 + letter.charCodeAt(0)) % alphabet.length;
  return alphabet[index] === letter.toLowerCase()
    ? alphabet[(index + 1) % alphabet.length]
    : alphabet[index];
}

function shuffledGlyphs(letter: string, first: string) {
  const pool = Array.from(alphabet).filter(
    (glyph) => glyph !== letter.toLowerCase() && glyph !== first,
  );
  return Array.from({ length: frameCount - 1 }, () => {
    const index = Math.floor(Math.random() * pool.length);
    return pool.splice(index, 1)[0];
  });
}

type DecodedTitleProps = {
  children: string;
};

export function DecodedTitle({ children }: DecodedTitleProps) {
  const words = children.split(" ");
  const root = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!root.current) return;

    const letters = Array.from(
      root.current.querySelectorAll<HTMLElement>("[data-position]"),
      (element) => {
        const position = Number(element.dataset.position);
        const letter = element.firstChild!.textContent!;
        const first = firstGlyph(letter, position);
        const overlay = element.querySelector("span")!;
        element.style.removeProperty("color");
        overlay.style.removeProperty("display");
        overlay.textContent = first;
        return {
          element,
          overlay,
          glyphs: shuffledGlyphs(letter, first),
          revealAt: firstRevealMs + (durationMs - firstRevealMs) * position / Math.max(1, children.length - 1),
          frame: 0,
        };
      },
    );
    const start = performance.now();
    let request = 0;

    function reveal({ element, overlay }: (typeof letters)[number]) {
      element.style.color = "inherit";
      overlay.style.display = "none";
    }

    function stop() {
      cancelAnimationFrame(request);
      letters.forEach(reveal);
    }

    function update(now: number) {
      const elapsed = now - start;
      if (elapsed >= durationMs) return stop();
      for (const item of letters) {
        if (item.frame === frameCount) continue;
        const frame = Math.min(frameCount, Math.floor(elapsed * frameCount / item.revealAt));
        if (frame <= item.frame) continue;
        item.frame = frame;
        if (frame === frameCount) reveal(item);
        else item.overlay.textContent = item.glyphs[frame - 1];
      }
      request = requestAnimationFrame(update);
    }

    if (reduced.matches) return stop();
    reduced.addEventListener("change", stop);
    update(start);
    return () => {
      reduced.removeEventListener("change", stop);
      stop();
    };
  }, [children]);

  return (
    <span ref={root} aria-hidden="true">
      {words.map((word, index) => {
        const start = words.slice(0, index).join("").length + index;
        return (
          <span key={index}>
            {index > 0 && " "}
            <span className="whitespace-nowrap">
              {Array.from(word, (letter, i) => (
                <span key={i} className="relative motion-safe:text-transparent" data-position={start + i}>
                  {letter}
                  <span className="pointer-events-none absolute inset-0 grid select-none place-items-center text-mist/65 motion-reduce:hidden">
                    {firstGlyph(letter, start + i)}
                  </span>
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
