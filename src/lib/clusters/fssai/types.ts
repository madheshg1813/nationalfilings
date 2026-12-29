import type { LicencePageData } from "@/lib/licences/types";

/**
 * Data for one FSSAI area page (L2-A1 to L2-A12). Each page's text is written for that page: nothing is drawn from a shared
 * pool, and no FAQ is repeated on another page. Rendered by components/licence/FoodAreaPage.tsx.
 *
 * Facts: see the notes at the top of src/lib/licences/fssai.ts (FSSAI documents of March 2026).
 * Honesty rules: no prices, no promise about how fast FSSAI decides, no claims about the area we can't stand behind.
 * `layouts` picks how each section looks, so two pages don't share the same set (log: docs/section-variants.md).
 */
type Cta = { title: string; sub: string; message: string };
type Item = { icon: string; title: string; line: string };

export type FoodAreaData = Pick<LicencePageData, "id" | "service" | "meta" | "hero" | "illustration" | "documents" | "documentsNote" | "steps" | "processNote" | "mistakes" | "costs" | "faqs" | "related" | "final" | "catalogue"> & {
  layouts: {
    why: "icons" | "panel";
    process: "timeline" | "cards";
    who: "tiles" | "cards";
    types: "scale" | "table";
    changes: "compare" | "notes";
    documents: "cards" | "checklist";
    mistakes: "cards" | "rows";
    costs: "cards" | "list";
  };
  /** `chat`: the five bubbles of the "panel" layout (customer, us, file sent, us, customer); a general one is used without it */
  why: { title: string; lead: string; items: Item[]; cta: Cta; chat?: [string, string, string, string, string] };
  process: { title: string; lead: string };
  /** Photos are free Unsplash photos, each used once on the site; `line` shows in the "cards" layout */
  who: { title: string; lead: string; photos: { icon: string; title: string; line: string; image: string; alt: string; credit: string }[]; also: string };
  types: { title: string; lead: string; items: { name: string; limit: string; line: string }[]; note: string; cta: Cta };
  changes: { title: string; lead: string; items: { topic: string; before: string; now: string }[] };
  documentsSection: { title: string; lead: string };
  mistakesSection: { title: string; lead: string };
  costSection: { title: string; lead: string; cta: Cta };
  faqTitle: string;
};
