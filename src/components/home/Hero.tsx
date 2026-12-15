import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroEntrance } from "./HeroEntrance";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { SITE } from "@/lib/constants";
import { DEMO_HREF } from "@/lib/navigation";
import { HeroVisual } from "./HeroVisual";

const headline = "Software para a sua operação";

export function Hero() {
  return (
    <Section flush className="isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="hero-aurora pointer-events-none absolute inset-0 -z-20">
        <span /><span /><span />
      </div>
      <HeroEntrance className="relative grid flex-1 grid-cols-1 items-center pt-24 sm:grid-cols-[1.1fr_0.9fr] sm:gap-4 sm:pt-28 lg:min-h-[37rem] lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pt-20">
        <div className="min-w-0">
          <p className="mb-5 text-sm font-medium text-cyan">{SITE.brandName}</p>
          <Heading aria-label={headline} as="h1" level="display" className="max-w-[15ch] text-balance text-[clamp(2.25rem,10vw,2.75rem)] leading-[1.02] tracking-[-0.04em] sm:text-[clamp(2.5rem,6vw,3.5rem)] lg:text-[clamp(3.5rem,5.3vw,5rem)] xl:text-[clamp(3.5rem,5.3vw,5rem)]">
            {headline.split(" ").map((word, index) => (
              <span key={word}>
                {index > 0 && " "}
                <span data-word className="inline-block">{word}</span>
              </span>
            ))}
          </Heading>
          <Text size="lead" className="mt-5 max-w-[43ch] text-base text-mist/80 opacity-100 sm:text-lg lg:text-xl">
            Consulte os documentos da empresa com IA, automatize agendamentos pelo WhatsApp
            e centralize a gestão em um ERP sob medida.
          </Text>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <Button size="lg" href={DEMO_HREF} className="hero-shimmer relative isolate w-full overflow-hidden px-5 sm:w-auto sm:px-8">
              Solicitar demonstração <ArrowUpRight className="size-4" aria-hidden />
            </Button>
            <Button size="lg" href="/sistemas" variant="secondary" className="w-full px-5 sm:w-auto">
              Explorar sistemas <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </div>

        <HeroVisual className="pointer-events-none mx-auto block h-auto w-full max-w-72 sm:max-w-96 lg:max-w-[36rem]" />
      </HeroEntrance>
    </Section>
  );
}
