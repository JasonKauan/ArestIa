"use client";

import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { PRODUCTS } from "@/lib/navigation";
import { AssistantDemo } from "./demos/AssistantDemo";
import { DashboardDemo } from "./demos/DashboardDemo";
import { Demo3D } from "./demos/Demo3D";
import { WhatsAppDemo } from "./demos/WhatsAppDemo";

export function SolutionStory({ children }: { children: ReactNode }) {
  const steps = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hasEntered = useInView(stage, { once: true });
  const [index, setIndex] = useState(0);
  const product = PRODUCTS[index];

  useEffect(() => {
    const track = steps.current;
    const preview = stage.current;
    if (!track || !preview) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (preview.querySelector(":focus-visible")) return;
      const marker = window.innerWidth >= 1024 ? window.innerHeight * 0.48 : 104;
      const sections = Array.from(track.children);
      const current = sections.findLastIndex((section) => section.getBoundingClientRect().top <= marker);
      setIndex(Math.max(0, current));
    };
    const queueUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    window.addEventListener("hashchange", queueUpdate);
    preview.addEventListener("focusout", queueUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
      window.removeEventListener("hashchange", queueUpdate);
      preview.removeEventListener("focusout", queueUpdate);
    };
  }, []);

  const revealFocusedLink = (event: FocusEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 1024 || !event.target.matches("a:focus-visible, button:focus-visible")) return;
    const preview = stage.current?.getBoundingClientRect();
    const target = event.target.getBoundingClientRect();
    if (preview && target.top < preview.bottom && target.bottom > preview.top) {
      event.target.scrollIntoView({ block: "start", behavior: "instant" });
    }
  };

  return (
    <div className="solution-story">
      <div ref={steps} className="solution-steps" onFocusCapture={revealFocusedLink}>{children}</div>
      <div ref={stage} className="solution-stage" data-active-product={product.slug}>
        <div className="flex min-w-0 flex-col overflow-clip rounded-2xl border border-mist/15 bg-navy-soft shadow-[0_18px_55px_rgb(1_12_34/0.4)]">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-mist/10 px-4 py-2.5 sm:px-5">
            <span className="text-sm font-medium text-mist">{product.name}</span>
            <span aria-hidden className="flex items-center gap-1.5">
              {PRODUCTS.map(({ slug }) => (
                <span key={slug} className={`size-1.5 rounded-full ${product.slug === slug ? "bg-cyan" : "bg-mist/25"}`} />
              ))}
            </span>
          </div>
          {hasEntered && (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="min-w-0 flex-1 p-2.5 sm:px-5 lg:py-5"
            >
              {product.slug === "llm-personalizado" && (
                <Demo3D baseX={0} baseY={0} range={3}><AssistantDemo compact /></Demo3D>
              )}
              {product.slug === "chatbot-whatsapp" && (
                <Demo3D variant="phone" baseX={0} baseY={0} range={3}><WhatsAppDemo compact onDark /></Demo3D>
              )}
              {product.slug === "erp" && (
                <Demo3D baseX={0} baseY={0} range={3}><DashboardDemo compact /></Demo3D>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
