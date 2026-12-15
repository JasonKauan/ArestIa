"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { BrainCircuit, ChartNoAxesCombined, Network, SlidersHorizontal } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Heading } from "@/components/ui/Typography";
import { DIFFERENTIALS } from "@/lib/home-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const icons = [SlidersHorizontal, Network, BrainCircuit, ChartNoAxesCombined];

export function Differentials() {
  const list = useRef<HTMLOListElement>(null);
  const [reading, setReading] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useGSAP(() => {
    const rows = list.current?.querySelectorAll("li");
    if (!rows?.length) return;
    const update = ({ progress }: ScrollTrigger) => {
      setReading(Math.round(progress * (rows.length - 1)));
    };
    ScrollTrigger.create({
      trigger: rows[0],
      endTrigger: rows[rows.length - 1],
      start: "center 55%",
      end: "center 55%",
      onUpdate: (trigger) => {
        setHovered(null);
        update(trigger);
      },
      onRefresh: update,
    });
  }, { scope: list });

  return (
    <Section tone="light" id="diferenciais">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <Reveal inView>
              <Eyebrow>Diferenciais</Eyebrow>
            </Reveal>
            <Reveal inView delay={0.08} className="mt-5">
              <Heading as="h2" level="h1" className="text-balance">
                Tecnologia pensada para resolver problemas reais.
              </Heading>
            </Reveal>
          </div>

          <ol ref={list} onPointerLeave={() => setHovered(null)} className="lg:col-span-7">
            {DIFFERENTIALS.map((item, i) => {
              const Icon = icons[i];
              return (
                <li
                  key={item.title}
                  data-active={(hovered ?? reading) === i}
                  onPointerMove={(event) => {
                    if (event.pointerType === "mouse") setHovered(i);
                  }}
                  className="group relative border-t border-navy/15 py-7 last:border-b sm:py-9"
                >
                  <span aria-hidden className="absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-royal group-data-[active=true]:scale-x-100 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out" />
                  <Reveal inView y={12}>
                    <div className="grid gap-4 sm:grid-cols-[5.5rem_1fr] sm:gap-6">
                      <span className="flex items-center gap-3 self-start font-mono text-sm text-royal">
                        {String(i + 1).padStart(2, "0")}
                        <span className="grid size-10 place-items-center rounded-full bg-royal/5 group-data-[active=true]:bg-royal group-data-[active=true]:text-mist motion-safe:transition-colors motion-safe:duration-300">
                          <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                        </span>
                      </span>
                      <div>
                        <Heading
                          as="h3"
                          level="h3"
                          className="text-3xl group-data-[active=true]:text-royal motion-safe:transition-colors motion-safe:duration-300 sm:text-4xl"
                        >
                          {item.title}
                        </Heading>
                        <p className="mt-3 max-w-md text-base leading-relaxed text-navy/65">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
