"use client";

import { useEffect } from "react";

/**
 * GA4 events for every call and WhatsApp link on the site: click_call and click_whatsapp, with the page they were clicked on.
 * One listener on the document, so new buttons are counted without extra code. Does nothing until GA4 is set up.
 */
export function ContactClicksTracked() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      const name = link.protocol === "tel:" ? "click_call" : link.hostname === "wa.me" ? "click_whatsapp" : null;
      if (name) window.gtag?.("event", name, { page_path: window.location.pathname, transport_type: "beacon" });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
