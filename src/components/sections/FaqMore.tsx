"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Second FAQ column: always visible beside the first on desktop; on phones and tablets it stays closed until the arrow is tapped.
 * The questions are in the page HTML either way.
 */
export function FaqMore({ className, children }: { className: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <div id={id} className={`${className} ${open ? "" : "max-lg:hidden"}`}>
        {children}
      </div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Show fewer questions" : "Show more questions"}
        className={`mx-auto grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white text-ink transition hover:border-ink/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 lg:hidden ${open ? "mt-3" : ""}`}
      >
        <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
    </div>
  );
}
