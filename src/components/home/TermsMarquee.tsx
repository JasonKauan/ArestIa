"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const terms = ["IA & LLMs", "RAG", "Automação", "Integrações", "Engenharia", "Dados"];

export function TermsMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div role="group" aria-label="Áreas de atuação" className="border-y border-mist/15 bg-navy-soft">
      <Reveal inView y={8} className="relative">
        <div className="terms-marquee" data-paused={paused || undefined}>
          <div className="terms-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || undefined} className="terms-group">
                {terms.map((term) => <li key={term}>{term}</li>)}
              </ul>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="motion-safe-only absolute inset-y-0 right-0 flex w-12 items-center justify-center bg-navy-soft text-mist/75 hover:text-cyan"
          aria-label={paused ? "Retomar faixa de termos" : "Pausar faixa de termos"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
        </button>
      </Reveal>
    </div>
  );
}
