import { ArrowRight, CalendarCheck, FileText, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { LAB_DEMOS, PRODUCTS, type ProductSlug } from "@/lib/navigation";
import { SolutionGrid } from "./SolutionGrid";

const solutions = {
  "llm-personalizado": {
    title: "Assistente de IA",
    description: "Encontre respostas nos manuais e nas políticas da empresa sem abrir cada documento.",
    action: "Testar assistente",
  },
  "chatbot-whatsapp": {
    title: "Agenda no WhatsApp",
    description: "Deixe o cliente escolher um horário, confirmar a reserva e receber lembretes na conversa.",
    action: "Testar agendamento",
  },
  erp: {
    title: "ERP sob medida",
    description: "Acompanhe pedidos, compare vendas por período e confira o financeiro no mesmo painel.",
    action: "Explorar ERP",
  },
} satisfies Record<ProductSlug, { title: string; description: string; action: string }>;

function Preview({ demo }: { demo: string }) {
  return (
    <div aria-hidden className="relative grid h-44 place-items-center overflow-hidden border-b border-mist/10 bg-radial from-royal/45 to-navy-soft">
      <div className="hero-grid absolute inset-0 opacity-50" />
      <div className="relative w-56 max-w-[90%] text-sm">
        {demo === "llm" ? (
          <>
            <div className="mx-auto flex w-fit items-center gap-2 rounded-t-lg border border-b-0 border-mist/20 bg-navy-soft px-4 py-2 text-xs">
              <FileText className="size-4 text-cyan" /> Política de compras
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-cyan/40 bg-navy p-4">
              <Sparkles className="size-6 text-cyan" />
              <div data-response className="flex-1 space-y-2">
                <div className="h-1.5 rounded bg-mist/75" />
                <div className="h-1.5 w-4/5 rounded bg-mist/50" />
                <div className="h-1.5 w-1/2 rounded bg-cyan/70" />
              </div>
            </div>
          </>
        ) : demo === "chatbot" ? (
          <>
            <div data-message className="ml-auto w-fit rounded-xl rounded-br-sm bg-royal px-4 py-3">Pode ser às 14h?</div>
            <div data-message className="mt-3 flex w-fit items-center gap-2 rounded-xl rounded-bl-sm bg-mist px-4 py-3 text-navy">
              <CalendarCheck className="size-4 text-royal" /> Horário confirmado!
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-mist/20 bg-navy p-4">
            <div className="text-xs text-mist/80">Vendas da semana</div>
            <div data-chart className="mt-3 flex h-14 items-end gap-2">
              {[32, 55, 42, 76, 58, 84, 100].map((height) => (
                <div key={height} style={{ height: height + "%" }} className="flex-1 rounded-t-sm bg-royal last:bg-cyan" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Solutions() {
  return (
    <Section>
      <Container>
        <Heading id="solucoes" tabIndex={-1} className="mb-8">Nossas soluções</Heading>
        <SolutionGrid>
          {PRODUCTS.map(({ slug, name, href }) => {
            const { title, description, action } = solutions[slug];
            const demo = LAB_DEMOS[slug];
            return (
              <article key={slug} id={slug} tabIndex={-1} className="grid overflow-hidden rounded-2xl border border-mist/15 bg-navy-soft hover:border-cyan/50 hover:shadow-[0_0_32px_rgb(60_235_255/0.12)] focus-within:border-cyan/50 focus-within:shadow-[0_0_32px_rgb(60_235_255/0.12)] motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300 sm:grid-cols-[40%_1fr] lg:flex lg:flex-col">
                <div className="grid sm:items-center lg:block">
                  <Preview demo={demo} />
                </div>
                <div className="flex flex-1 flex-col items-start p-5 xl:p-7">
                  <Link href={href} className="inline-flex items-center gap-1 text-sm text-cyan hover:underline">
                    {name} <ArrowRight aria-hidden className="size-4" />
                  </Link>
                  <Heading as="h3" level="h4" className="mt-3">{title}</Heading>
                  <p className="mt-2 mb-5 text-pretty leading-relaxed text-mist/80">{description}</p>
                  <div className="mt-auto flex w-full flex-wrap items-center gap-x-4 gap-y-2">
                    <Button href={`/sistemas#${demo}`} variant="secondary" className="px-4">
                      {action} <ArrowRight aria-hidden className="size-4" />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </SolutionGrid>
      </Container>
    </Section>
  );
}
