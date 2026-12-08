"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

export function ContactAnalytics() {
  useEffect(() => {
    function trackContactClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;

      const destination = new URL(link.href);
      if (
        destination.origin === window.location.origin &&
        destination.pathname === "/contato" &&
        destination.searchParams.get("interesse") === "demonstracao"
      ) {
        track("demo_clicked");
      } else if (destination.hostname === "wa.me") {
        track("whatsapp_clicked");
      }
    }

    document.addEventListener("click", trackContactClick, true);
    return () => document.removeEventListener("click", trackContactClick, true);
  }, []);

  return null;
}
