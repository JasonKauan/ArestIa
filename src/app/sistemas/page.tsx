import { Container } from "@/components/ui/Container";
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
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 lg:mb-12">
            <Heading as="h1" level="display" className="text-5xl tracking-[-0.04em] sm:text-7xl">
              ArestIA <span className="text-cyan">Lab</span>
            </Heading>
            <p className="max-w-sm text-sm leading-relaxed text-mist/80 sm:pb-1 sm:text-base">
              Escolha uma das quatro demonstrações e teste o sistema com dados fictícios.
            </p>
          </div>
          <Lab />
        </Container>
      </Section>
    </main>
  );
}
