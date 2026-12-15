"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Check, ClipboardList, Landmark, Play, RotateCcw, Truck, UserRoundCheck, Workflow } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DemoFrame } from "@/components/home/demos/DemoFrame";
import { cn } from "@/lib/utils";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export function PurchaseFlow() {
  const [amount, setAmount] = useState(7500);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();
  const finance = amount > 5000;
  const steps = [
    { name: "Pedido", icon: ClipboardList },
    { name: "Gerência", icon: UserRoundCheck },
    ...(finance ? [{ name: "Financeiro", icon: Landmark }] : []),
    { name: "Fornecedor", icon: Truck },
  ];
  const done = progress === steps.length;
  const running = progress > 0 && !done;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setProgress(progress + 1), 650);
    return () => window.clearTimeout(timer);
  }, [progress, running]);

  return (
    <DemoFrame title={<><Workflow className="size-5 text-cyan" aria-hidden /> Fluxo de compras</>}>
      <div className="p-4 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="purchase" className="text-sm text-mist/75">Valor do pedido</label>
          <span className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{currency.format(amount)}</span>
        </div>
        <input id="purchase" type="range" min={500} max={10000} step={500} value={amount}
          aria-valuetext={currency.format(amount)} disabled={running}
          onChange={(e) => { setAmount(e.target.valueAsNumber); setProgress(0); }}
          className="h-11 w-full cursor-pointer accent-cyan disabled:cursor-wait" />
        <div className="flex justify-between font-mono text-xs text-mist/65"><span>R$ 500</span><span>R$ 10.000</span></div>
        <ol className="my-5 flex justify-between rounded-xl bg-navy-soft py-6 sm:my-7 sm:py-9">
          {steps.map(({ name, icon: Icon }, i) => (
            <li key={name} className="relative flex flex-1 flex-col items-center gap-3">
              {i > 0 && (
                <span aria-hidden className="absolute -left-1/2 top-5 h-0.5 w-full bg-mist/25 sm:top-7">
                  <span className={cn("block h-full origin-left bg-cyan",
                    progress >= i ? "scale-x-100 motion-safe:transition-transform motion-safe:duration-500" : "scale-x-0")} />
                </span>
              )}
              <span
                className={cn("relative z-10 grid size-10 place-items-center rounded-full border sm:size-14",
                  progress > i ? "border-cyan bg-cyan text-navy" : "border-mist/25 bg-navy text-mist",
                  running && progress === i + 1 && "motion-safe:animate-pulse [animation-duration:650ms]")}>
                {progress > i ? <Check className="size-5" aria-hidden /> : <Icon className="size-5" aria-hidden />}
              </span>
              <span className="text-[10px] font-medium min-[370px]:text-xs sm:text-sm">{name}</span>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-sm flex-1 basis-60 text-sm leading-relaxed text-mist/80" role="status">
            {done ? "Pedido aprovado e encaminhado ao fornecedor na simulação."
              : running ? steps[progress].name + " recebeu o pedido."
              : finance ? "Acima de R$ 5.000, a gerência e o financeiro precisam aprovar a compra."
              : "Até R$ 5.000, basta a aprovação da gerência. O pedido segue direto ao fornecedor."}
          </p>
          <Button className="w-full sm:w-auto" disabled={running}
            onClick={() => setProgress(done ? 0 : reduced ? steps.length : 1)}>
            {done ? <RotateCcw className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            {done ? "Reiniciar" : running ? "Em andamento" : "Simular pedido"}
          </Button>
        </div>
      </div>
    </DemoFrame>
  );
}
