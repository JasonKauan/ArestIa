"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ArrowRight, ArrowUpLeft } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Heading } from "@/components/ui/Typography";
import { SEGMENTS } from "@/lib/home-content";
import { SegmentRadar } from "./SegmentRadar";
import { SegmentSpotlight } from "./SegmentSpotlight";

gsap.registerPlugin(useGSAP);

export function Segments() {
  const [active, setActive] = useState(0);
  const segment = SEGMENTS[active];
  const panel = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia(panel);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("h3, h3 + p, li", {
        opacity: 0.45, y: 8, duration: 0.32, stagger: 0.035, ease: "power2.out",
      });
    });
    return () => media.revert();
  }, { scope: panel, dependencies: [active], revertOnUpdate: true });

  return (
    <Section id="segmentos" tabIndex={-1} className="overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-48 bottom-0 size-[36rem] rounded-full bg-royal/20 blur-[130px]"
      />
      <Container className="relative">
        <div className="mb-16 max-w-3xl md:mb-20">
          <Reveal inView>
            <Eyebrow>Segmentos</Eyebrow>
          </Reveal>
          <Reveal inView delay={0.08} className="mt-5">
            <Heading as="h2" level="h1" className="text-balance">
              Tecnologia adaptada à realidade de cada negócio.
            </Heading>
          </Reveal>
        </div>

        <SegmentSpotlight className="grid gap-5 lg:grid-cols-12 lg:gap-8">
          <label className="grid gap-2 text-sm text-mist/80 lg:hidden">
            Escolha um segmento
            <select
              value={active}
              onChange={(event) => setActive(Number(event.target.value))}
              className="w-full min-w-0 rounded-xl border border-mist/25 bg-navy-soft p-3 text-base text-mist"
            >
              {SEGMENTS.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}
            </select>
          </label>

          {/* destaque: hotelaria, em superfície clara sobre o fundo escuro */}
          <Reveal inView className="lg:col-span-7">
            <div
              ref={panel}
              id="segment-examples"
              aria-live="polite"
              aria-atomic="true"
              data-tone="light"
              className="segment-spotlight segment-featured relative h-full overflow-hidden rounded-3xl bg-mist p-8 text-navy md:p-12"
            >
              <SegmentRadar />

              <Eyebrow className="relative in-data-[tone=dark]:text-royal">
                {active === 0 ? "Em destaque" : "Exemplos de aplicação"}
              </Eyebrow>
              <h3 className="relative mt-5 max-w-md text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
                {segment.name}
              </h3>
              <p className="relative mt-4 max-w-md text-base leading-relaxed text-navy/65">
                {segment.description}
              </p>

              <ul className="relative mt-10 grid gap-x-8 sm:grid-cols-2">
                {segment.examples.map((example, i) => (
                  <li key={example} className="border-t border-navy/15 py-5">
                    <span className="font-mono text-xs text-royal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 text-base font-medium leading-snug tracking-tight">
                      {example}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* demais segmentos */}
          <div className="flex flex-col lg:col-span-5 lg:col-start-8">
            <ul aria-label="Segmentos" className="hidden flex-1 lg:block">
              {SEGMENTS.map(({ name }, i) => (
                <Reveal key={name} inView delay={i * 0.08} y={16} as="li" className="segment-spotlight border-t border-mist/15 last:border-b">
                  <button
                    type="button"
                    aria-controls="segment-examples"
                    aria-pressed={active === i}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group flex w-full cursor-pointer items-center gap-4 py-5 text-left text-mist/75 transition-colors hover:text-mist aria-pressed:text-cyan"
                  >
                    <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-xl font-medium tracking-tight xl:text-2xl">{name}</span>
                    <ArrowUpLeft aria-hidden className="size-5 opacity-0 group-aria-pressed:opacity-100 motion-safe:translate-x-2 motion-safe:transition-all motion-safe:group-aria-pressed:translate-x-0" />
                  </button>
                </Reveal>
              ))}
            </ul>
            <Reveal inView delay={0.4} y={12} className="mt-8">
              <p className="text-sm leading-relaxed text-mist/55">
                Seu segmento não está na lista?{" "}
                <Link
                  href="/contato"
                  className="group inline-flex items-center gap-1 text-mist underline underline-offset-4 transition-colors hover:text-cyan"
                >
                  Vamos conversar sobre a sua realidade
                  <ArrowRight className="size-3.5 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" aria-hidden />
                </Link>
              </p>
            </Reveal>
          </div>
        </SegmentSpotlight>
      </Container>
    </Section>
  );
}
