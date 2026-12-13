"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DEMO_HREF, MAIN_NAV, PRODUCTS } from "@/lib/navigation";

export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);
  const panelId = useId();
  const close = () => panel.current?.close();

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) panel.current?.close();
    };
    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Abrir menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          panel.current?.showModal();
          setOpen(true);
        }}
        className="relative z-[60] inline-flex size-11 items-center justify-center rounded-full border border-mist/15 text-mist transition-colors hover:bg-mist/5 active:scale-95"
      >
        <Menu className="size-5" aria-hidden />
      </button>

      <dialog
        id={panelId}
        ref={panel}
        aria-labelledby={`${panelId}-title`}
        onClose={() => setOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto scroll-pt-20 overscroll-contain bg-navy px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-mist backdrop:bg-navy"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-mist/15 bg-navy py-3.5">
          <h2 id={`${panelId}-title`} className="text-lg font-semibold">Menu</h2>
          <button
            type="button"
            aria-label="Fechar menu"
            className="inline-flex size-11 items-center justify-center rounded-full border border-mist/20 hover:bg-mist/5"
            onClick={close}
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <nav aria-label="Navegação principal">
          <ul className="flex flex-col">
            {MAIN_NAV.map((item) => (
              <li
                key={item.label}
                className="border-b border-mist/10"
              >
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onNavigate={close}
                  className="flex items-center justify-between py-3.5 text-xl font-semibold tracking-tight text-mist aria-[current=page]:text-cyan"
                >
                  {item.label}
                  <ArrowRight className="size-5 text-mist/40" aria-hidden />
                </Link>

                {item.hasProducts && (
                  <ul className="mb-3 -mt-1 flex flex-col gap-1 pl-1">
                    {PRODUCTS.map((product, n) => (
                      <li key={product.slug}>
                        <Link
                          href={product.href}
                          aria-current={pathname === product.href ? "page" : undefined}
                          onNavigate={close}
                          className="flex min-h-11 items-center gap-3 rounded-lg py-2 text-mist/80 transition-colors hover:text-mist aria-[current=page]:text-cyan"
                        >
                          <span aria-hidden className="font-mono text-xs text-cyan/80">
                            {String(n + 1).padStart(2, "0")}
                          </span>
                          <span className="text-base">{product.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-5">
          <Button href={DEMO_HREF} size="lg" className="w-full" onNavigate={close}>
            Solicitar demonstração
          </Button>
        </div>
      </dialog>
    </div>
  );
}
