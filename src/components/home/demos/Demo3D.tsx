"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useSpring } from "motion/react";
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

const trackingSpring = { stiffness: 135, damping: 22, mass: 0.7 };
const trackingRadius = 320;

export function Demo3D({
  children,
  variant = "screen",
  tone = "dark",
  baseX = 4,
  baseY = -8,
  range = 5,
  className,
}: Demo3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const hasEntered = useInView(ref, { once: true, margin: "0px 0px -48px 0px" });
  const isVisible = useInView(ref);
  const x = useSpring(0, trackingSpring);
  const y = useSpring(0, trackingSpring);
  const rotateX = useSpring(0, trackingSpring);
  const rotateY = useSpring(0, trackingSpring);

  useEffect(() => {
    const windowBounds = ref.current;
    if (!windowBounds || !isVisible) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouseAvailable = window.matchMedia("(any-pointer: fine)");
    const trackingAngle = Math.max(9, range * 1.8);
    const reset = () => {
      x.set(0);
      y.set(0);
      rotateX.set(mouseAvailable.matches ? baseX : 0);
      rotateY.set(mouseAvailable.matches ? baseY : 0);
    };
    const flatten = () => {
      x.jump(0);
      y.jump(0);
      rotateX.jump(0);
      rotateY.jump(0);
    };
    const syncPreference = () => reducedMotion.matches ? flatten() : reset();
    const follow = (event: PointerEvent) => {
      if (reducedMotion.matches || event.pointerType !== "mouse" || event.buttons) return;
      // Meça a base fixa para que o movimento da moldura não altere o ponto de referência.
      const { left, right, top, bottom, width, height } = windowBounds.getBoundingClientRect();
      const outsideX = Math.max(left - event.clientX, event.clientX - right, 0);
      const outsideY = Math.max(top - event.clientY, event.clientY - bottom, 0);
      const influence = Math.max(0, 1 - Math.hypot(outsideX, outsideY) / trackingRadius);
      const directionX = Math.min(1, Math.max(-1, (2 * (event.clientX - left)) / width - 1));
      const directionY = Math.min(1, Math.max(-1, (2 * (event.clientY - top)) / height - 1));
      const horizontal = directionX * influence;
      const vertical = directionY * influence;

      x.set(horizontal * Math.min(30, width * 0.07));
      y.set(vertical * 20);
      rotateY.set(baseY + horizontal * trackingAngle);
      rotateX.set(baseX - vertical * trackingAngle);
    };
    const stopFollowing = () => {
      if (!reducedMotion.matches) reset();
    };

    syncPreference();
    reducedMotion.addEventListener("change", syncPreference);
    mouseAvailable.addEventListener("change", syncPreference);
    window.addEventListener("pointermove", follow, { capture: true, passive: true });
    window.addEventListener("blur", stopFollowing);
    document.documentElement.addEventListener("pointerleave", stopFollowing);
    return () => {
      reducedMotion.removeEventListener("change", syncPreference);
      mouseAvailable.removeEventListener("change", syncPreference);
      window.removeEventListener("pointermove", follow, true);
      window.removeEventListener("blur", stopFollowing);
      document.documentElement.removeEventListener("pointerleave", stopFollowing);
    };
  }, [baseX, baseY, isVisible, range, rotateX, rotateY, x, y]);

  const dark = tone === "dark";

  return (
    <div
      ref={ref}
      data-demo-entered={hasEntered || undefined}
      className={cn("relative [perspective:1600px]", variant === "phone" && "mx-auto max-w-sm", className)}
    >
      {/* brilho atrás da tela */}
      <div
        aria-hidden
        className={cn(
          "demo-window-glow pointer-events-none absolute -inset-6 mx-auto rounded-[2.5rem] blur-3xl",
          variant === "phone" && "max-w-[27rem]",
          dark ? "bg-royal/25" : "bg-royal/15",
        )}
      />

      <motion.div
        style={{ x, y, rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        {variant === "screen" ? (
          <div className="demo-window relative rounded-[1.6rem] border border-mist/15 bg-gradient-to-b from-mist/[0.14] to-mist/[0.04] p-2 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.75)]">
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
