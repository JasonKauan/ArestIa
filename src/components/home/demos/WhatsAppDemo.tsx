"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoBadge } from "./DemoBadge";

const ease = [0.16, 1, 0.3, 1] as const;

type Msg = { id: number; from: "me" | "bot"; text: string; time: string };
type Step = "service" | "day" | "time" | "done";

// Negócio e horários fictícios, só para ilustrar o fluxo de agendamento.
const OPTIONS: Record<Exclude<Step, "done">, string[]> = {
  service: ["Massagem relaxante", "Limpeza de pele", "Drenagem linfática"],
  day: ["Amanhã", "Depois de amanhã", "Sábado"],
  time: ["10:00", "14:30", "17:00"],
};

const START: Msg[] = [
  { id: 1, from: "me", text: "Oi! Quero agendar um horário.", time: "09:41" },
  {
    id: 2,
    from: "bot",
    text: "Olá! Sou a assistente virtual do Studio Exemplo. Qual serviço você quer agendar?",
    time: "09:41",
  },
];

function Bubble({ msg }: { msg: Msg }) {
  const mine = msg.from === "me";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease }}
      className={cn(
        "max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-snug text-navy shadow-sm",
        mine ? "self-end rounded-br-sm bg-[#d9fdd3]" : "self-start rounded-bl-sm bg-white",
      )}
    >
      <div>{msg.text}</div>
      <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-navy/60">
        {msg.time}
        {mine && <CheckCheck className="size-3.5 text-[#53bdeb]" aria-hidden />}
      </div>
    </motion.div>
  );
}

/** Conversa estilo mensageiro: o cliente escolhe serviço, dia e horário e o assistente confirma. */
export function WhatsAppDemo({ onDark = false }: { onDark?: boolean }) {
  const reduced = useReducedMotion();
  const [messages, setMessages] = useState<Msg[]>(START);
  const [step, setStep] = useState<Step>("service");
  const [picks, setPicks] = useState<Partial<Record<Exclude<Step, "done">, string>>>({});
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const choose = (value: string) => {
    if (typing || step === "done") return;
    const current = step;
    const nextPicks = { ...picks, [current]: value };
    setPicks(nextPicks);
    setMessages((prev) => [...prev, { id: prev.length + 1, from: "me", text: value, time: "09:42" }]);

    const reply = () => {
      let text: string;
      let next: Step;
      if (current === "service") {
        text = `${value}, ótima escolha! Para qual dia?`;
        next = "day";
      } else if (current === "day") {
        text = `Tenho estes horários ${value.toLowerCase()}:`;
        next = "time";
      } else {
        text = `Agendado! ${nextPicks.day} às ${value} · ${nextPicks.service}. Vou enviar um lembrete na véspera para confirmar.`;
        next = "done";
      }
      setMessages((prev) => [...prev, { id: prev.length + 1, from: "bot", text, time: "09:42" }]);
      setStep(next);
      setTyping(false);
    };

    if (reduced) {
      reply();
      return;
    }
    setTyping(true);
    timer.current = setTimeout(reply, 1000);
  };

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setMessages(START);
    setStep("service");
    setPicks({});
    setTyping(false);
  };

  const options = step === "done" ? null : OPTIONS[step];

  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="mb-4 flex justify-center">
        <DemoBadge className={onDark ? undefined : "border-navy/20 text-navy/65"} />
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-navy/10 bg-[#e9eef4] shadow-[0_30px_80px_-30px_rgb(1_12_34/0.45)]">
        <div className="flex items-center gap-3 bg-navy px-5 py-4 text-mist">
          <span className="flex size-9 items-center justify-center rounded-full bg-royal font-mono text-xs">
            SE
          </span>
          <div className="leading-tight">
            <p className="text-sm font-medium">Studio Exemplo</p>
            <p className="text-[11px] text-cyan">online</p>
          </div>
        </div>

        <div
          className="flex h-[30rem] flex-col justify-end gap-3 overflow-hidden px-4 py-5 [mask-image:linear-gradient(to_bottom,transparent,black_10%)]"
          aria-live="polite"
        >
          {messages.map((msg) => (
            <Bubble key={msg.id} msg={msg} />
          ))}

          {typing && (
            <div
              className="flex w-14 items-center justify-center gap-1 self-start rounded-2xl rounded-bl-sm bg-white py-3.5 shadow-sm"
              aria-label="Assistente digitando"
            >
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="size-1.5 animate-pulse rounded-full bg-navy/35"
                  style={{ animationDelay: `${d * 160}ms` }}
                />
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            {options && !typing && (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease }}
                className="flex flex-wrap gap-2 self-start"
              >
                {options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => choose(option)}
                    className="rounded-full border border-royal/30 bg-white px-4 py-2 text-sm text-royal transition-all duration-200 hover:border-royal hover:bg-royal hover:text-mist active:scale-95"
                  >
                    {option}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 h-6 text-center">
        {step === "done" ? (
          <button
            type="button"
            onClick={reset}
            className={cn(
              "text-[13px] underline underline-offset-4 transition-colors",
              onDark ? "text-cyan hover:text-mist" : "text-royal hover:text-navy",
            )}
          >
            Reiniciar demonstração
          </button>
        ) : (
          <p className={cn("text-[13px]", onDark ? "text-mist/55" : "text-navy/60")}>
            Toque em uma opção para testar.
          </p>
        )}
      </div>
    </div>
  );
}