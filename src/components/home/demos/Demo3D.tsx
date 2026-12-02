"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type Demo3DProps = {
  children: React.ReactNode;
  /** "screen" = tela/janela com moldura de vidro. "phone" = o conteúdo já é um celular (sem moldura extra). */
  variant?: "screen" | "phone";
  /** Fundo onde a demo está: ajusta brilho e sombra. */
  tone?: "dark" | "light";
  /** Inclinação base, em graus (rotateX = pra frente/trás, rotateY = pros lados). */
  baseX?: number;
  baseY?: number;
  /** Quanto o ponteiro do mouse pode mexer a inclinação, em graus. */
  range?: number;
  className?: string;
};

/**
 * Apresenta uma demo como uma tela em 3D, que acompanha o mouse (efeito "print 3D").
 * - Só inclina em telas grandes com mouse; no celular a demo fica reta, pra não perder largura de leitura.
 * - Com "reduzir movimento" ligado, a inclinação fica fixa (sem seguir o mouse).
 * - A demo continua totalmente interativa dentro da moldura.
 */
export function Demo3D({
  children,
  variant = "screen",
  tone = "dark",
  baseX = 4,
  baseY = -8,
  range = 5,
  className,
}: Demo3DProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useRef(false);
  const rotateX = useSpring(0, { stiffness: 110, damping: 16, mass: 0.6 });
  const rotateY = useSpring(0, { stiffness: 110, damping: 16, mass: 0.6 });

  // liga a inclinação só em telas largas com ponteiro preciso (mouse)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const apply = () => {
      enabled.current = mq.matches;
      rotateX.set(mq.matches ? baseX : 0);
      rotateY.set(mq.matches ? baseY : 0);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [baseX, baseY, rotateX, rotateY]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (!enabled.current || reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateY.set(baseY + px * range * 2);
    rotateX.set(baseX - py * range * 2);
  };

  const onPointerLeave = () => {
    if (!enabled.current) return;
    rotateX.set(baseX);
    rotateY.set(baseY);
  };

  const dark = tone === "dark";

  return (
    <div className={cn("relative [perspective:1600px]", className)}>
      {/* brilho atrás da tela */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -inset-6 rounded-[2.5rem] blur-3xl",
          dark ? "bg-royal/25" : "bg-royal/15",
        )}
      />

      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="relative"
      >
        {variant === "screen" ? (
          <div className="relative rounded-[1.6rem] border border-mist/15 bg-gradient-to-b from-mist/[0.14] to-mist/[0.04] p-2 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.75)]">
            {children}
            {/* reflexo de vidro por cima da tela */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-2 rounded-2xl bg-[linear-gradient(115deg,rgb(248_250_252/0.06)_0%,transparent_38%)]"
            />
          </div>
        ) : (
          children
        )}
      </motion.div>

      {/* sombra no chão (não inclina junto) */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-10 -bottom-8 h-8 rounded-[50%] blur-2xl",
          dark ? "bg-black/50" : "bg-navy/25",
        )}
      />
    </div>
  );
}