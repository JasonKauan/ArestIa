import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { pageMetadata } from "@/lib/seo";
import { Lab } from "./Lab";

export const metadata = pageMetadata({
  title: "ArestIA Lab | Demonstrações de sistemas",
  description: "Simule uma compra, agende pelo chatbot, consulte documentos com um LLM personalizado e explore um ERP empresarial com dados fictícios.",
  path: "/sistemas",
});

export default function SistemasPage() {
  return (
    <main id="conteudo" tabIndex={-1} className="flex-1">
      <Section flush className="isolate min-h-svh overflow-hidden">
        <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden className="absolute -right-20 top-20 -z-10 size-[42rem] rounded-full bg-royal/30 blur-[140px]" />
        <Container className="pb-16 pt-24 sm:pt-32 lg:pt-36">
          <Reveal y={12} className="mb-6 flex flex-wrap items-end justify-between gap-3 lg:mb-12">
            <div className="flex w-full items-center gap-5 lg:w-auto lg:flex-1 lg:gap-10">
              <Heading as="h1" level="display" className="shrink-0 text-5xl tracking-[-0.04em] sm:text-7xl">
                ArestIA <span className="text-cyan">Lab</span>
              </Heading>
              <svg aria-hidden viewBox="0 0 220 60" fill="none" className="min-w-0 max-w-56 flex-1 text-cyan">
                {[
                  { path: "M2 28H48L70 6H152", x: 152, y: 6 },
                  { path: "M24 36H98L112 22H214", x: 214, y: 22 },
                  { path: "M72 44H130L140 54H190", x: 190, y: 54 },
                ].map(({ path, x, y }, i) => (
                  <g key={path}>
                    <path d={path} stroke="currentColor" strokeOpacity=".35" />
                    <circle cx={x} cy={y} r="3" fill="currentColor" />
                    <circle className="motion-safe-only" r="2.5" fill="currentColor" opacity="0">
                      <animateMotion path={path} dur="3.6s" begin={i * 0.8 + "s"} repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.8;1" dur="3.6s" begin={i * 0.8 + "s"} repeatCount="indefinite" />
                    </circle>
                  </g>
                ))}
              </svg>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-mist/80 sm:pb-1 sm:text-base">
              Escolha uma das quatro demonstrações e teste o sistema com dados fictícios.
            </p>
          </Reveal>
          <Lab />
        </Container>
      </Section>
    </main>
  );
}
