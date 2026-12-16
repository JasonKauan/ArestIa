"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { motion } from "motion/react";
import { useRef, useSyncExternalStore } from "react";
import { ArrowUpRight, Blocks, BookOpenText, ChartNoAxesCombined, ChevronRight, MessagesSquare } from "lucide-react";
import { AssistantDemo } from "@/components/home/demos/AssistantDemo";
import { DashboardDemo } from "@/components/home/demos/DashboardDemo";
import { WhatsAppDemo } from "@/components/home/demos/WhatsAppDemo";
import { Button } from "@/components/ui/Button";
import { DEMO_HREF, LAB_DEMOS, PRODUCTS } from "@/lib/navigation";
import { PurchaseFlow } from "./PurchaseFlow";

gsap.registerPlugin(useGSAP);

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
  const product = PRODUCTS.find(({ slug }) => LAB_DEMOS[slug] === active.id);
  const contactHref = product ? `${DEMO_HREF}&solucao=${product.slug}` : DEMO_HREF;

  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power2.out" } })
        .from("nav a", { y: 10, opacity: 0.45, duration: 0.36, stagger: 0.065 })
        .from("[data-contact]", { y: 8, opacity: 0.55, duration: 0.4 }, 0.18);
    });
    return () => media.revert();
  }, { scope: root });

  useGSAP(() => {
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("#demo", { y: 12, opacity: 0.5, duration: 0.32, ease: "power2.out", clearProps: "transform,opacity" });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [active.id], revertOnUpdate: true });

  return (
    <div ref={root} className="grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-12 xl:gap-20">
      <nav aria-label="Demonstrações de sistemas" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1 lg:gap-0 lg:border-t lg:border-mist/15">
        {demos.map(({ id, label, task, icon: Icon }, index) => (
          <a key={id} href={"#" + id} aria-current={active.id === id ? "true" : undefined}
            aria-controls="demo"
            onKeyDown={(event) => {
              if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
              const nav = event.currentTarget.parentElement;
              if (!nav) return;
              const columns = getComputedStyle(nav).gridTemplateColumns.split(" ").length;
              let next: number;
              switch (event.key) {
                case "Home": next = 0; break;
                case "End": next = demos.length - 1; break;
                case "ArrowLeft": next = index - 1; break;
                case "ArrowRight": next = index + 1; break;
                case "ArrowUp": next = index - columns; break;
                case "ArrowDown": next = index + columns; break;
                default: return;
              }
              const link = nav.querySelectorAll("a")[next];
              if (!link) return;
              event.preventDefault();
              link.focus();
            }}
            className="group relative flex min-h-12 items-center gap-2 rounded-xl border border-mist/15 bg-navy/60 px-2 py-2 text-mist/80 transition-colors hover:bg-mist/5 hover:text-mist focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan aria-current:border-cyan aria-current:bg-cyan/10 aria-current:text-cyan lg:gap-4 lg:rounded-none lg:border-x-0 lg:border-t-0 lg:bg-transparent lg:px-4 lg:py-5">
            {active.id === id && (
              <motion.span aria-hidden layoutId="lab-indicator" initial={false}
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                className="pointer-events-none absolute inset-x-4 -bottom-px h-0.5 rounded-full bg-cyan shadow-[0_0_12px_#3cebff99] lg:inset-x-auto lg:inset-y-3 lg:left-0 lg:h-auto lg:w-0.5" />
            )}
            <Icon aria-hidden className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:scale-110 lg:size-5" />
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
      <div data-contact className="flex flex-wrap items-center justify-between gap-4 border-t border-mist/15 pt-6 lg:col-span-2">
        <p className="text-xl font-medium tracking-tight sm:text-2xl">Como isso funcionaria na sua empresa?</p>
        <Button href={contactHref} variant="secondary" className="w-full sm:w-auto">
          Solicitar demonstração <ArrowUpRight className="size-4" aria-hidden />
        </Button>
      </div>
    </div>
  );
}
