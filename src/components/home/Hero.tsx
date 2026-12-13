import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { SITE } from "@/lib/constants";
import { DEMO_HREF, PRODUCTS, type ProductSlug } from "@/lib/navigation";
import { HeroVisual } from "./HeroVisual";

const demoLabels = {
  "llm-personalizado": "Assistente de IA",
  "chatbot-whatsapp": "WhatsApp",
  erp: "ERP",
} satisfies Record<ProductSlug, string>;

const headline = "Software para a sua operação";

export function Hero() {
  return (
    <Section flush className="isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="hero-aurora pointer-events-none absolute inset-0 -z-20">
        <span /><span /><span />
      </div>
      <Container className="relative grid flex-1 grid-cols-1 items-center pt-24 sm:grid-cols-[1.1fr_0.9fr] sm:gap-4 sm:pt-28 lg:min-h-[37rem] lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pt-20">
        <Reveal y={14} className="min-w-0">
          <p className="mb-5 text-sm font-medium text-cyan">{SITE.brandName}</p>
          <Heading aria-label={headline} as="h1" level="display" className="max-w-[15ch] text-balance text-[clamp(2.25rem,10vw,2.75rem)] leading-[1.02] tracking-[-0.04em] sm:text-[clamp(2.5rem,6vw,3.5rem)] lg:text-[clamp(3.5rem,5.3vw,5rem)] xl:text-[clamp(3.5rem,5.3vw,5rem)]">
            {headline.split(" ").map((word, index) => (
              <span key={word} aria-hidden>
                {index > 0 && " "}
                <span className="hero-word inline-block" style={{ animationDelay: `${100 + index * 95}ms` }}>{word}</span>
              </span>
            ))}
          </Heading>
          <Text size="lead" className="mt-5 max-w-[43ch] text-base text-mist/80 opacity-100 sm:text-lg lg:text-xl">
            Consulte os documentos da empresa com IA, automatize agendamentos pelo WhatsApp
            e centralize a gestão em um ERP sob medida.
          </Text>
          <div className="mt-6 sm:mt-8">
            <Button size="lg" href={DEMO_HREF} className="hero-shimmer relative isolate w-full overflow-hidden px-5 sm:w-auto sm:px-8">
              Solicitar demonstração <ArrowUpRight className="size-4" aria-hidden />
            </Button>
          </div>
        </Reveal>

        <Reveal
          delay={0.1}
          x={20}
          y={8}
          className="pointer-events-none mx-auto w-full max-w-56 sm:max-w-80 lg:max-w-[36rem]"
        >
          <div className="hero-visual-drift w-full">
            <HeroVisual className="block h-auto w-full" />
          </div>
        </Reveal>
      </Container>

      <Container className="relative pb-8 lg:pb-10">
        <nav aria-label="Demonstrações das soluções">
          <p className="mb-3 text-sm font-medium text-mist/80">Teste as soluções</p>
          <ul className="grid grid-cols-3 divide-x divide-mist/20 border-y border-mist/20">
            {PRODUCTS.map((product) => (
              <li key={product.slug} className="min-w-0">
                <a
                  href={`#${product.slug}`}
                  aria-label={`Testar ${demoLabels[product.slug]} de ${product.name}`}
                  className="group flex h-full min-h-16 flex-col items-center justify-center gap-1 px-1.5 py-2 text-center transition-colors hover:bg-mist/5 focus-visible:bg-mist/5 focus-visible:outline-offset-[-3px] sm:flex-row sm:justify-between sm:gap-3 sm:px-4 sm:py-3 sm:text-left lg:px-6"
                >
                  <span className="min-w-0 text-[13px] font-medium text-mist sm:text-sm">
                    {product.slug === "llm-personalizado" ? (
                      <>
                        <span className="sm:hidden">IA</span>
                        <span className="hidden sm:inline">{demoLabels[product.slug]}</span>
                      </>
                    ) : demoLabels[product.slug]}
                    <span className="mt-0.5 hidden text-xs font-normal text-mist/65 sm:block lg:text-sm">{product.name}</span>
                  </span>
                  <ArrowDown
                    className="size-4 shrink-0 text-mist/75 transition-[color,transform] group-hover:text-cyan group-focus-visible:text-cyan motion-safe:group-hover:translate-y-0.5"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </Section>
  );
}
