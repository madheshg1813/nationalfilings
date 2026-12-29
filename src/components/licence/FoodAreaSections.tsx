import Image from "next/image";
import { ArrowRight, Check, X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { AutoScrollRow } from "@/components/ui/AutoScrollRow";
import { Icon } from "./Sections";
import type { FoodAreaData } from "@/lib/clusters/fssai/types";

/**
 * Section layouts used only by the FSSAI area pages (FoodAreaPage.tsx). Same brand, different arrangement, so the area pages
 * don't look like copies of each other. Which page uses what: docs/section-variants.md.
 */

const swipe = "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none]";

/* Why us: chat preview beside the reasons -------------------------------- */

export function WhyPanel({ items, area, chat }: { items: FoodAreaData["why"]["items"]; area: string; chat?: FoodAreaData["why"]["chat"] }) {
  const [ask, reply, file, answer, confirm] = chat ?? [
    `I run a small kitchen in ${area}. What do I need?`,
    "What do you serve, and what are your sales in a year?",
    "Menu and address proof",
    "Thanks. Here is your form to check before we file.",
    "Looks right",
  ];
  const bubble = "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug";
  return (
    <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
      {/* decorative: shows how documents are shared, not a real conversation */}
      <div className="hidden flex-col justify-center gap-3 rounded-3xl bg-ink p-8 lg:flex" aria-hidden>
        <p className={`${bubble} self-end bg-lime text-ink`}>{ask}</p>
        <p className={`${bubble} self-start bg-white/10 text-white`}>{reply}</p>
        <div className={`${bubble} flex items-center gap-2 self-end bg-lime text-ink`}>
          <Icon name="FileText" className="h-4 w-4" /> {file}
        </div>
        <p className={`${bubble} self-start bg-white/10 text-white`}>{answer}</p>
        <p className={`${bubble} flex items-center gap-2 self-end bg-lime font-semibold text-ink`}>
          <Check className="h-4 w-4" strokeWidth={3} /> {confirm}
        </p>
      </div>
      <ul className="grid divide-y divide-ink/[0.08] rounded-3xl border border-ink/[0.07] bg-white px-4 sm:px-7">
        {items.map((r) => (
          <li key={r.title} className="flex items-start gap-4 py-4 sm:py-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-deep sm:h-11 sm:w-11">
              <Icon name={r.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-[15.5px] font-bold leading-snug text-ink sm:text-[17px]">{r.title}</h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-ink-muted sm:text-[14.5px]">{r.line}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Process: numbered cards, swipeable on phones --------------------------- */

export function ProcessCards({ steps, note }: { steps: FoodAreaData["steps"]; note: string }) {
  return (
    <>
      <AutoScrollRow interval={4000} label="Steps" className={`${swipe} lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0`}>
        {steps.map((s, i) => (
          <li key={s.title} className="w-[72%] shrink-0 snap-start sm:w-[40%] lg:w-auto">
            <div className={`flex h-full flex-col rounded-3xl p-5 ${i === steps.length - 1 ? "bg-ink text-white" : "border border-ink/[0.07] bg-white"}`}>
              <span className={`font-display text-[40px] font-extrabold leading-none tracking-tight ${i === steps.length - 1 ? "text-lime" : "text-brand"}`}>{i + 1}</span>
              <h3 className="mt-4 font-display text-[16.5px] font-bold leading-snug">{s.title}</h3>
              <p className={`mt-1.5 text-[13.5px] leading-relaxed ${i === steps.length - 1 ? "text-white/75" : "text-ink-muted"}`}>{s.sub}</p>
              <p className={`mt-auto pt-4 text-[12.5px] font-semibold ${i === steps.length - 1 ? "text-lime" : "text-brand-hover"}`}>{s.time}</p>
            </div>
          </li>
        ))}
      </AutoScrollRow>
      <p className="mx-auto mt-5 max-w-3xl text-center text-[12.5px] leading-relaxed text-ink-muted sm:mt-8 sm:text-[13.5px]">{note}</p>
    </>
  );
}

/* Who needs it: food photos ---------------------------------------------- */

type Photos = FoodAreaData["who"]["photos"];

/** Title on the photo; swipe row on phones */
export function PhotoTiles({ photos }: { photos: Photos }) {
  return (
    <AutoScrollRow label="Food businesses" className={`${swipe} sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4`}>
      {photos.map((p) => (
        <li key={p.title} className="w-[62%] shrink-0 snap-start sm:w-auto">
          <figure className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink/5">
            <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 46vw, 62vw" quality={90} className="object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent" aria-hidden />
            <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
              <h3 className="font-display text-[16px] font-bold leading-snug sm:text-[18px]">{p.title}</h3>
              <p className="mt-1 text-[13px] leading-snug text-white/85">{p.line}</p>
            </figcaption>
          </figure>
        </li>
      ))}
    </AutoScrollRow>
  );
}

/** Photo beside its text on desktop, above it in a two-column grid on phones */
export function PhotoCards({ photos }: { photos: Photos }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5">
      {photos.map((p) => (
        <li key={p.title} className="overflow-hidden rounded-2xl border border-ink/[0.07] bg-white sm:rounded-3xl lg:grid lg:grid-cols-[0.8fr_1fr]">
          <div className="relative aspect-[4/3] bg-ink/5 lg:aspect-auto lg:min-h-[210px]">
            <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 280px, 48vw" quality={90} className="object-cover" />
          </div>
          <div className="p-3.5 sm:p-5 lg:self-center lg:p-7">
            <h3 className="font-display text-[14.5px] font-bold leading-snug text-ink sm:text-[19px]">{p.title}</h3>
            <p className="mt-1 text-[12.5px] leading-snug text-ink-muted sm:mt-2 sm:text-[14.5px] sm:leading-relaxed">{p.line}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The line under the photos, plus links to services food businesses often need as well */
export function AlsoCovered({ text, links }: { text: string; links: { label: string; href: string }[] }) {
  return (
    <div className="mx-auto mt-5 max-w-3xl text-center sm:mt-8">
      <p className="text-[14px] leading-relaxed text-ink-soft sm:text-[16px]">{text}</p>
      <ul className="mt-4 flex flex-wrap justify-center gap-2">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink/10 bg-white px-4 text-[13px] font-semibold text-ink transition hover:border-ink/25 sm:text-[14px]">
              {l.label}
              <ArrowRight className="h-3.5 w-3.5 text-brand-deep" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Types: turnover scale, or a table -------------------------------------- */

type Types = Pick<FoodAreaData["types"], "items" | "note">;

const Note = ({ children }: { children: React.ReactNode }) => (
  <p className="mx-auto mt-5 max-w-3xl text-center text-[13.5px] leading-relaxed text-ink-soft sm:mt-7 sm:text-[15px]">{children}</p>
);

export function TypeScale({ items, note }: Types) {
  const fill = ["bg-lime", "bg-brand", "bg-ink"];
  return (
    <>
      <ol className="grid gap-0 md:grid-cols-[1fr_1.25fr_1.5fr]">
        {items.map((t, i) => (
          <li key={t.name} className="relative flex gap-4 pb-6 last:pb-0 md:block md:pb-0">
            {/* the scale: a vertical bar on phones, a horizontal one that steps up on desktop */}
            <span className={`w-2.5 shrink-0 self-stretch md:hidden ${fill[i]} ${i === 0 ? "rounded-t-full" : ""} ${i === 2 ? "rounded-b-full" : ""} ${i < 2 ? "-mb-6" : ""}`} aria-hidden />
            <span className="hidden h-24 items-end md:flex" aria-hidden>
              <span className={`w-full ${fill[i]} ${["h-6", "h-14", "h-24"][i]} ${i === 0 ? "rounded-l-xl" : "rounded-tl-xl"} ${i === 2 ? "rounded-r-xl" : ""}`} />
            </span>
            <div className="min-w-0 md:pr-6 md:pt-5">
              <p className="font-display text-[20px] font-extrabold leading-tight tracking-tight text-ink sm:text-[24px]">{t.limit}</p>
              <h3 className="mt-1 font-display text-[15.5px] font-bold text-brand-hover sm:text-[17px]">{t.name}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted sm:text-[15px]">{t.line}</p>
            </div>
          </li>
        ))}
      </ol>
      <Note>{note}</Note>
    </>
  );
}

export function TypeTable({ items, note }: Types) {
  return (
    <>
      <div className="overflow-hidden rounded-3xl border border-ink/[0.09] bg-white">
        <table className="w-full text-left max-md:block">
          <thead className="bg-ink text-white max-md:sr-only">
            <tr className="font-display text-[14px]">
              <th scope="col" className="px-7 py-4 font-semibold">FSSAI type</th>
              <th scope="col" className="px-7 py-4 font-semibold">Yearly turnover</th>
              <th scope="col" className="px-7 py-4 font-semibold">What to expect</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/[0.08] max-md:block">
            {items.map((t) => (
              <tr key={t.name} className="align-top max-md:block max-md:p-4">
                <th scope="row" className="font-display text-[16px] font-bold text-ink max-md:block md:w-[24%] md:px-7 md:py-6 md:text-[18px]">{t.name}</th>
                <td className="text-[14.5px] font-semibold text-brand-hover max-md:mt-0.5 max-md:block md:w-[30%] md:px-7 md:py-6 md:text-[16px]">{t.limit}</td>
                <td className="text-[13.5px] leading-relaxed text-ink-muted max-md:mt-1.5 max-md:block md:px-7 md:py-6 md:text-[15px]">{t.line}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note>{note}</Note>
    </>
  );
}

/* 2026 changes: before and now, or a dark panel of notes ----------------- */

export function ChangesCompare({ items }: { items: FoodAreaData["changes"]["items"] }) {
  return (
    <ul className="mx-auto grid max-w-4xl gap-3">
      {items.map((c) => (
        <Reveal as="li" key={c.topic}>
          <div className="grid gap-3 rounded-2xl border border-ink/[0.07] bg-white p-4 sm:grid-cols-[150px_1fr_24px_1fr] sm:items-center sm:gap-5 sm:p-6">
            <h3 className="font-display text-[16px] font-bold text-ink">{c.topic}</h3>
            <p className="text-[13.5px] leading-snug text-ink-muted sm:text-[15px]">
              <span className="font-semibold">Before: </span>
              {c.before}
            </p>
            <ArrowRight className="hidden h-5 w-5 text-brand-deep sm:block" aria-hidden />
            <p className="rounded-xl bg-lime-tint px-3.5 py-2.5 text-[14px] font-medium leading-snug text-ink sm:text-[15px]">
              <span className="font-bold">Now: </span>
              {c.now}
            </p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export function ChangesNotes({ items }: { items: FoodAreaData["changes"]["items"] }) {
  return (
    <ul className="grid divide-y divide-white/10 rounded-3xl bg-ink px-5 text-white sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-0">
      {items.map((c) => (
        <li key={c.topic} className="py-5 md:px-8 md:py-10">
          <h3 className="font-display text-[17px] font-bold leading-snug text-lime sm:text-[20px]">{c.topic}</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-white/80 sm:text-[15px]">{c.now}</p>
        </li>
      ))}
    </ul>
  );
}

/* Documents: one checklist sheet ----------------------------------------- */

export function DocumentChecklist({ documents }: Pick<FoodAreaData, "documents">) {
  return (
    <div className="grid divide-y divide-dashed divide-ink/15 rounded-3xl border border-ink/[0.09] bg-white shadow-[0_14px_36px_-26px_rgba(15,60,58,0.45)] md:grid-cols-3 md:divide-x md:divide-y-0">
      {documents.map((d) => (
        <div key={d.title} className="p-5 sm:p-7">
          <h3 className="font-display text-[16.5px] font-bold text-ink sm:text-[18px]">{d.title}</h3>
          <ul className="mt-3 grid gap-2 sm:mt-5 sm:gap-3">
            {d.items.map((it) => (
              <li key={it} className="flex items-start gap-3 text-[14.5px] text-ink-soft sm:text-[15px]">
                <span className="mt-0.5 h-[18px] w-[18px] shrink-0 rounded-[5px] border-2 border-brand-deep/60" aria-hidden />
                {it}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] leading-relaxed text-ink-muted sm:mt-5">{d.hint}</p>
        </div>
      ))}
    </div>
  );
}

/* Mistakes: problem and fix side by side --------------------------------- */

export function MistakeRows({ mistakes }: Pick<FoodAreaData, "mistakes">) {
  return (
    <ul className="divide-y divide-ink/[0.08] overflow-hidden rounded-3xl border border-ink/[0.07] bg-white">
      {mistakes.map((m) => (
        <li key={m.title} className="grid gap-2.5 p-4 sm:p-6 md:grid-cols-[0.8fr_1fr_1fr] md:items-center md:gap-8">
          <h3 className="flex items-center gap-3 font-display text-[16px] font-bold leading-snug text-ink sm:text-[17px]">
            <Icon name={m.icon} className="h-5 w-5 shrink-0 text-brand-deep" />
            {m.title}
          </h3>
          <p className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink-muted">
            <X className="mt-1 h-4 w-4 shrink-0 text-[#D92D20]" strokeWidth={2.75} aria-hidden />
            {m.problem}
          </p>
          <p className="flex items-start gap-2.5 text-[14px] font-medium leading-relaxed text-ink">
            <Check className="mt-1 h-4 w-4 shrink-0 text-[#15803D]" strokeWidth={2.75} aria-hidden />
            {m.fix}
          </p>
        </li>
      ))}
    </ul>
  );
}

/* Costs: a quote sheet --------------------------------------------------- */

export function CostList({ costs }: Pick<FoodAreaData, "costs">) {
  return (
    <ul className="mx-auto max-w-4xl divide-y divide-dashed divide-ink/15 rounded-3xl border border-ink/[0.09] bg-white px-4 sm:px-8">
      {costs.map((c) => (
        <li key={c.title} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:gap-x-8 sm:py-6">
          <h3 className="font-display text-[16px] font-bold text-ink sm:text-[18px]">{c.title}</h3>
          <span className="text-[13px] font-semibold text-brand-hover sm:text-right sm:text-[15px]">{c.label}</span>
          <p className="text-[13.5px] leading-relaxed text-ink-muted sm:text-[15px]">{c.line}</p>
        </li>
      ))}
    </ul>
  );
}
