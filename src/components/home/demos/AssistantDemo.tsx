"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, FileText, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoFrame } from "./DemoFrame";

type QA = { question: string; answer: string; sources: string[]; keywords: string[] };
type Turn = { question: string; answer: string; sources: string[] };

// Conteúdo fictício, apenas para ilustrar o comportamento do assistente.
const QAS: QA[] = [
  {
    question: "Qual é o prazo de reembolso em cancelamentos?",
    answer:
      "Cancelamentos com mais de 7 dias de antecedência são reembolsados integralmente em até 10 dias úteis. Entre 7 e 2 dias, o reembolso é de 50%.",
    sources: ["Política de cancelamento.pdf · p. 3", "Manual de atendimento.docx · §4.2"],
    keywords: ["reembols", "cancel", "estorno", "devolu"],
  },
  {
    question: "Como funciona o check-in antecipado?",
    answer:
      "O check-in antecipado depende de disponibilidade e pode ter taxa adicional. A recepção confirma a liberação até as 10h do dia da chegada.",
    sources: ["Procedimentos da recepção.pdf · p. 8"],
    keywords: ["check-in", "checkin", "check in", "antecipad", "chegada", "recepcao"],
  },
  {
    question: "Quem aprova compras acima de R$ 5 mil?",
    answer:
      "Pedidos acima de R$ 5.000 precisam da aprovação do gerente da área e do financeiro antes de seguirem para o fornecedor.",
    sources: ["Política de compras.pdf · p. 2", "Alçadas de aprovação.xlsx"],
    keywords: ["compra", "aprova", "alcada", "fornecedor", "5 mil", "5000", "pedido"],
  },
];

const FALLBACK =
  "Nesta demonstração eu só conheço três documentos de exemplo: política de cancelamento, procedimentos da recepção e política de compras. Em um projeto real, o assistente consulta a documentação da sua empresa.";

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/** Procura, por palavras-chave, qual resposta de exemplo combina com o que foi digitado. */
function answerFor(text: string): Turn {
  const t = normalize(text);
  const hit = QAS.find((qa) => qa.keywords.some((k) => t.includes(k)));
  return hit
    ? { question: text, answer: hit.answer, sources: hit.sources }
    : { question: text, answer: FALLBACK, sources: [] };
}

const ease = [0.16, 1, 0.3, 1] as const;

export function AssistantDemo({ compact = false, startWithPurchase = false }: { compact?: boolean; startWithPurchase?: boolean }) {
  const reduced = useReducedMotion();
  const [turn, setTurn] = useState<Turn>(startWithPurchase ? QAS[2] : QAS[0]);
  const [turnId, setTurnId] = useState(0);
  const [phase, setPhase] = useState<"thinking" | "typing">("typing");
  const [chars, setChars] = useState(compact && !reduced ? 0 : turn.answer.length);
  const [draft, setDraft] = useState("");

  const status: "thinking" | "typing" | "done" =
    phase === "typing" && chars >= turn.answer.length ? "done" : phase;

  useEffect(() => {
    if (status === "thinking") {
      const t = setTimeout(() => setPhase("typing"), 1000);
      return () => clearTimeout(t);
    }
    if (status === "typing") {
      const t = setTimeout(() => setChars((c) => Math.min(c + (compact ? 3 : 2), turn.answer.length)), reduced ? 0 : 24);
      return () => clearTimeout(t);
    }
  }, [status, chars, turn.answer.length, compact, reduced]);

  const ask = (next: Turn) => {
    setTurn(next);
    setTurnId((n) => n + 1);
    if (reduced) {
      setPhase("typing");
      setChars(next.answer.length);
      return;
    }
    setPhase("thinking");
    setChars(0);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    ask(answerFor(text));
    setDraft("");
  };

  return (
    <DemoFrame
      title={
        <>
          <span className="size-2 rounded-full bg-cyan shadow-[0_0_10px_rgb(60_235_255/0.8)]" />
          Assistente corporativo
        </>
      }
      aside={
        <span className="hidden items-center gap-1.5 font-mono text-[11px] text-mist/50 sm:inline-flex">
          <Lock className="size-3" aria-hidden /> Acesso: Atendimento
        </span>
      }
    >
      <div className={cn("flex flex-col", compact ? "min-h-40 gap-3 p-3 sm:p-4" : "min-h-[21rem] gap-5 p-5 sm:p-6")} aria-live={compact && turnId === 0 ? "off" : "polite"}>
        <motion.div
          key={`q-${turnId}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className={cn(
            "self-end rounded-2xl rounded-br-md bg-royal text-mist",
            compact ? "max-w-[90%] px-3 py-2 text-xs leading-snug sm:text-sm" : "max-w-[85%] px-4 py-3 text-sm leading-relaxed",
          )}
        >
          {turn.question}
        </motion.div>

        <div className="flex gap-3">
          <span className={cn("mt-0.5 flex shrink-0 items-center justify-center rounded-full border border-mist/10 bg-navy", compact ? "size-6 sm:size-8" : "size-8")}>
            <Image src="/brand/arestia-mark-bold.svg" alt="" width={18} height={21} />
          </span>
          <div className={cn("flex-1 leading-relaxed text-mist/90", compact ? "text-xs sm:text-sm" : "text-sm")}>
            {status === "thinking" ? (
              <p className="flex items-center gap-2 pt-1.5 text-mist/55">
                Consultando documentos
                <span className="flex gap-1" aria-hidden>
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="size-1 animate-pulse rounded-full bg-cyan"
                      style={{ animationDelay: `${d * 160}ms` }}
                    />
                  ))}
                </span>
              </p>
            ) : (
              <p>
                {turn.answer.slice(0, chars)}
                {status === "typing" && (
                  <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-cyan" />
                )}
              </p>
            )}

            <AnimatePresence>
              {status === "done" && turn.sources.length > 0 && (
                <motion.ul
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className={cn("mt-4 flex-wrap gap-2", compact ? "hidden lg:flex" : "flex")}
                  aria-label="Fontes consultadas"
                >
                  {turn.sources.map((source) => (
                    <li
                      key={source}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-mist/10 bg-mist/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-mist/65"
                    >
                      <FileText className="size-3 text-cyan" aria-hidden />
                      {source}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className={cn("border-t border-mist/10", compact ? "p-2 sm:p-4" : "px-5 py-4 sm:px-6")}>
        <form onSubmit={submit} className="flex items-center gap-2 rounded-full border border-mist/15 bg-mist/[0.04] py-1.5 pl-5 pr-1.5 transition-colors focus-within:border-cyan/60">
          <label htmlFor="assistant-demo-input" className="sr-only">
            Pergunte algo sobre os documentos de exemplo
          </label>
          <input
            id="assistant-demo-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={120}
            autoComplete="off"
            placeholder="Faça uma pergunta…"
            className="min-w-0 flex-1 bg-transparent text-base text-mist placeholder:text-mist/60 focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            aria-label="Enviar pergunta"
            disabled={!draft.trim()}
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cyan text-navy transition-opacity duration-200 disabled:opacity-30 sm:size-9"
          >
            <ArrowUp className="size-4" aria-hidden />
          </button>
        </form>

        {!compact && <p className="mb-3 mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-mist/55">
          Ou experimente
        </p>}
        {!compact && <div className="flex flex-wrap gap-2">
          {QAS.map((qa) => (
            <button
              key={qa.question}
              type="button"
              aria-pressed={turn.question === qa.question}
              onClick={() => ask({ question: qa.question, answer: qa.answer, sources: qa.sources })}
              className={cn(
                "rounded-full border px-3.5 py-2 text-left text-[13px] transition-colors duration-200 active:scale-[0.98]",
                turn.question === qa.question
                  ? "border-cyan/60 bg-cyan/10 text-mist"
                  : "border-mist/15 text-mist/65 hover:border-mist/40 hover:text-mist",
              )}
            >
              {qa.question}
            </button>
          ))}
        </div>}
      </div>
    </DemoFrame>
  );
}
