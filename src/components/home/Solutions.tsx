import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { PRODUCTS, type ProductSlug } from "@/lib/navigation";
import { SHOWCASE } from "@/lib/showcase";

import { SolutionStory } from "./SolutionStory";

const homeCopy = {
  "llm-personalizado": {
    title: "Respostas a partir dos documentos da empresa",
    description: "Consulte manuais, políticas e bases internas em um assistente de IA preparado para a rotina da sua equipe.",
  },
  "chatbot-whatsapp": {
    title: "Agendamento direto no WhatsApp",
    description: "O cliente consulta horários, confirma a reserva e recebe lembretes pela conversa. Experimente o fluxo na demonstração.",
  },
  erp: {
    title: "Gestão da operação em um só sistema",
    description: "Reúna cadastros, operações e financeiro em um ERP adaptado ao seu negócio.",
  },
} satisfies Record<ProductSlug, { title: string; description: string }>;

function ProductCopy({ slug }: { slug: ProductSlug }) {
  const product = PRODUCTS.find((p) => p.slug === slug)!;
  const details = homeCopy[slug];
  const example = SHOWCASE[slug];

  return (
    <Reveal inView y={14} className="max-w-xl">
      <div>
        <p className="text-sm font-medium text-royal in-data-[tone=dark]:text-cyan">{product.name}</p>
        <Heading as="h3" level="h2" className="mt-3 text-balance">
          {details.title}
        </Heading>
      </div>
      <Text size="lead" className="mt-5">{details.description}</Text>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button href={product.href} variant="secondary">
          Conhecer {product.name}
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden
          />
        </Button>
        {example && (
          <a
            href={example.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm underline underline-offset-4 opacity-70 transition-opacity hover:opacity-100"
          >
            Abrir {example.name}
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        )}
      </div>
    </Reveal>
  );
}

export function Solutions() {
  return (
    <Section>
      <Container>
        <Reveal inView y={12} className="mb-10">
          <Heading id="solucoes" tabIndex={-1} as="h2" level="h3" className="border-b border-mist/15 pb-5">
            Demonstrações das soluções
          </Heading>
        </Reveal>
        <SolutionStory>
          {PRODUCTS.map(({ slug }) => (
            <article key={slug} id={slug} tabIndex={-1} className="solution-step pb-8">
              <ProductCopy slug={slug} />
            </article>
          ))}
        </SolutionStory>
        <p className="mt-6 text-sm text-mist/55">Demonstrações com dados fictícios.</p>
      </Container>
    </Section>
  );
}
