/**
 * Helpers for the generic area pages (/chennai/<service>-in-<area>). Each service has one builder that covers every kind of
 * client; the 12 area pages differ through their own titles, leads and FAQs and a different selection and order of cards,
 * so no two pages read the same. `v` is the area's index (A1 = 0 ... A12 = 11).
 */

/** The v-th phrasing, offset by `salt` so different sections of one page don't all use the same variant number */
export const vary = <T>(options: T[], v: number, salt = 0): T => options[(v + salt) % options.length];

/**
 * `n` items from a pool, starting at a different place for each area and stepping through the pool with `step`
 * (coprime with the pool size), so every area gets its own subset and order.
 */
export function pick<T>(pool: T[], v: number, n: number, step = 1): T[] {
  const out: T[] = [];
  const len = pool.length;
  for (let i = 0; i < len && out.length < n; i++) out.push(pool[(v * 3 + i * step) % len]);
  return out;
}

/** SEO title within the site's 50-60 character rule (lib/page.ts): the first candidate that fits */
export function fitTitle(service: string, area: string): string {
  const candidates = [
    `${service} in ${area}, Chennai | National Filings`,
    `${service} in ${area} | National Filings`,
    `${service} in ${area}, Chennai`,
  ];
  return candidates.find((t) => t.length >= 50 && t.length <= 60) ?? candidates[1];
}

const descExtras = [" Fees quoted upfront.", " Office in Kundrathur.", " Help on WhatsApp.", " Serving all of Chennai.", " Talk to an expert today.", " Clear advice, no jargon.", " Ask us.", " Call us today."];

/**
 * SEO description within the 140-150 character rule: starts from this area's base sentence and adds short closing phrases
 * until it fits, trying the other bases if needed.
 */
export function fitDescription(bases: string[], v: number): string {
  const ok = (d: string) => d.length >= 140 && d.length <= 150;
  for (let b = 0; b < bases.length; b++) {
    const base = bases[(v + b) % bases.length];
    if (ok(base)) return base;
    for (let i = 0; i < descExtras.length; i++) {
      const one = base + descExtras[(v + i) % descExtras.length];
      if (ok(one)) return one;
      for (let j = 0; j < descExtras.length; j++) {
        if (j === i) continue;
        const two = one + descExtras[(v + j) % descExtras.length];
        if (ok(two)) return two;
      }
    }
  }
  return bases[v % bases.length];
}

/** Area page parameters: everything that stays specific to the area */
export type AreaInput = {
  /** Route id, e.g. "P4-A8" */
  id: string;
  /** Area name as shown, e.g. "Mangadu" */
  area: string;
  /** Hero card kicker, e.g. "Mangadu, Kancheepuram district" */
  kicker: string;
  /** The hero paragraph (already unique per page) */
  sub: string;
};

/** Area index 0..11 from an id like "P4-A8" */
export const areaIndex = (id: string) => Number(id.split("-A")[1]) - 1;

/** Kundrathur is where our office is; every other area is served over WhatsApp, email and office visits */
export const isOfficeArea = (area: string) => area === "Kundrathur";

/** Short forms for hand-written area content (the Kundrathur pages) */
export const card = (icon: string, title: string, line: string) => ({ icon, title, line });
export const labelled = (icon: string, label: string, title: string, line: string, highlight = false) => ({ icon, label, title, line, highlight });
export const mistake = (icon: string, title: string, problem: string, fix: string) => ({ icon, title, problem, fix });
export const faq = (q: string, a: string) => ({ q, a });
