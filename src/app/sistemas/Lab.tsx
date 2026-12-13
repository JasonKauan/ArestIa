"use client";

import { useSyncExternalStore } from "react";
import { ArrowUpRight, Blocks, BookOpenText, ChartNoAxesCombined, ChevronRight, MessagesSquare } from "lucide-react";
import { AssistantDemo } from "@/components/home/demos/AssistantDemo";
import { DashboardDemo } from "@/components/home/demos/DashboardDemo";
import { WhatsAppDemo } from "@/components/home/demos/WhatsAppDemo";
import { Button } from "@/components/ui/Button";
import { DEMO_HREF } from "@/lib/navigation";
import { PurchaseFlow } from "./PurchaseFlow";

const demos = [
  { id: "automacao", icon: Blocks, label: "Automação", task: "Aprovar uma compra", view: <PurchaseFlow /> },
  { id: "chatbot", icon: MessagesSquare, label: "Chatbot", task: "Agendar pelo WhatsApp", view: <WhatsAppDemo onDark fitContent /> },
  { id: "llm", icon: BookOpenText, label: "LLM personalizado", task: "Consultar políticas internas", view: <AssistantDemo startWithPurchase /> },
  { id: "erp", icon: ChartNoAxesCombined, label: "ERP empresarial", task: "Comparar períodos de vendas", view: <DashboardDemo compact /> },
];

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

export function Lab() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const active = demos.find(({ id }) => "#" + id === hash) ?? demos[0];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-12 xl:gap-20">
      <nav aria-label="Demonstrações de sistemas" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1 lg:gap-0 lg:border-t lg:border-mist/15">
        {demos.map(({ id, label, task, icon: Icon }) => (
          <a key={id} href={"#" + id} aria-current={active.id === id ? "true" : undefined}
            aria-controls="demo"
            className="group flex min-h-12 items-center gap-2 rounded-xl border border-mist/15 bg-navy/60 px-2 py-2 text-mist/80 transition-colors hover:bg-mist/5 hover:text-mist aria-current:border-cyan aria-current:bg-cyan/10 aria-current:text-cyan lg:gap-4 lg:rounded-none lg:border-x-0 lg:border-t-0 lg:bg-transparent lg:px-3 lg:py-5">
            <Icon aria-hidden className="size-4 shrink-0 lg:size-5" />
            <span className="text-[13px] font-medium sm:text-sm lg:text-lg">
              {label}
              <span className="mt-1 hidden text-sm font-normal text-mist/70 lg:block">{task}</span>
            </span>
            <ChevronRight aria-hidden className="ml-auto hidden size-4 opacity-0 group-aria-current:opacity-100 lg:block" />
          </a>
        ))}
      </nav>
      <section id="demo" aria-label={active.label} className="min-w-0">
        <h2 aria-live="polite" className="mb-4 text-xl font-semibold tracking-tight lg:sr-only">{active.task}</h2>
        {active.view}
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-mist/15 pt-6 lg:col-span-2">
        <p className="text-xl font-medium tracking-tight sm:text-2xl">Como isso funcionaria na sua empresa?</p>
        <Button href={DEMO_HREF} variant="secondary" className="w-full sm:w-auto">
          Solicitar demonstração <ArrowUpRight className="size-4" aria-hidden />
        </Button>
      </div>
    </div>
  );
}
