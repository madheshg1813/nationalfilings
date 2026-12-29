import type { IconName } from "@/components/ui/LucideByName";
import { builtPages } from "./pages.generated";

/**
 * Chennai page map, from "National_Filings_SEO_Site_Architecture_v2".
 * One registry so every link (city hub, footer, sitemap, future pillar pages) uses the same path and title.
 * A page is live when its folder exists in src/app at build time (see scripts/gen-pages.mjs), so links,
 * sitemap and breadcrumbs follow what is deployed with no flags to flip.
 */

export type ServicePage = { id: string; title: string; path: string };

const built = new Set(builtPages.map((p) => p.path));

/** True when an internal link's page exists in this build. Anchors on built pages and external links count as built. */
export function isBuilt(href: string): boolean {
  if (!href.startsWith("/")) return true;
  return built.has(href.split(/[?#]/)[0] || "/");
}

export type Pillar = ServicePage & {
  /** Short nav label (the page's H1 is the full title) */
  label: string;
  /** Mid-sentence form for "Explore …" links (acronyms stay uppercase) */
  short: string;
  icon: IconName;
  blurb: string;
  clusters: ServicePage[];
  /** Area pages for this service around our Kundrathur office (/chennai/company-registration-in-kundrathur...). Kept out of
   * `clusters` so they don't fill the homepage and related-service lists; linked from the pillar and from each other. */
  localities?: ServicePage[];
};

const c = (id: string, title: string, slug: string): ServicePage => ({ id, title, path: `/chennai/${slug}` });

export const pillars: Pillar[] = [
  {
    id: "P1",
    label: "Company Registration",
    short: "company registration",
    title: "Company Registration Service in Chennai",
    path: "/chennai/company-registration",
    icon: "Building2",
    blurb: "Private limited, LLP, OPC, partnership and proprietorship, plus ongoing ROC compliance.",
    clusters: [
      c("P1-C1", "LLP Registration", "llp-registration-service"),
      c("P1-C6", "Private Limited Registration", "private-limited-registration-service"),
      c("P1-C2", "OPC Registration", "one-person-company-registration-service"),
      c("P1-C3", "Partnership Registration", "partnership-firm-registration-service"),
      c("P1-C4", "Proprietorship Registration", "proprietorship-registration-service"),
      c("P1-C5", "ROC Compliance", "roc-compliance-service"),
    ],
    localities: [
      c("P1-A1", "Company Registration in Kundrathur", "company-registration-in-kundrathur"),
      c("P1-A2", "Company Registration in Pallavaram", "company-registration-in-pallavaram"),
      c("P1-A3", "Company Registration in Pammal", "company-registration-in-pammal"),
      c("P1-A4", "Company Registration in Anakaputhur", "company-registration-in-anakaputhur"),
      c("P1-A5", "Company Registration in Chromepet", "company-registration-in-chromepet"),
      c("P1-A6", "Company Registration in Tambaram", "company-registration-in-tambaram"),
      c("P1-A7", "Company Registration in Porur", "company-registration-in-porur"),
      c("P1-A8", "Company Registration in Mangadu", "company-registration-in-mangadu"),
      c("P1-A9", "Company Registration in Poonamallee", "company-registration-in-poonamallee"),
      c("P1-A10", "Company Registration in Gerugambakkam", "company-registration-in-gerugambakkam"),
      c("P1-A11", "Company Registration in Iyyappanthangal", "company-registration-in-iyyappanthangal"),
      c("P1-A12", "Company Registration in Sriperumbudur", "company-registration-in-sriperumbudur"),
    ],
  },
  {
    id: "P2",
    label: "GST Services",
    short: "GST services",
    title: "GST Consultant in Chennai",
    path: "/chennai/gst-consultant-service",
    icon: "ReceiptIndianRupee",
    blurb: "Registration, monthly and quarterly returns, cancellation and replies to GST notices.",
    clusters: [
      c("P2-C1", "GST Registration", "gst-registration-service"),
      c("P2-C2", "GST Return Filing", "gst-return-filing-service"),
      c("P2-C3", "GST Cancellation", "gst-cancellation-service"),
      c("P2-C4", "GST Notice Reply", "gst-notice-reply-service"),
    ],
    localities: [
      c("P2-A1", "GST Consultant in Kundrathur", "gst-consultant-in-kundrathur"),
      c("P2-A2", "GST Consultant in Pallavaram", "gst-consultant-in-pallavaram"),
      c("P2-A3", "GST Consultant in Pammal", "gst-consultant-in-pammal"),
      c("P2-A4", "GST Consultant in Anakaputhur", "gst-consultant-in-anakaputhur"),
      c("P2-A5", "GST Consultant in Chromepet", "gst-consultant-in-chromepet"),
      c("P2-A6", "GST Consultant in Tambaram", "gst-consultant-in-tambaram"),
      c("P2-A7", "GST Consultant in Porur", "gst-consultant-in-porur"),
      c("P2-A8", "GST Consultant in Mangadu", "gst-consultant-in-mangadu"),
      c("P2-A9", "GST Consultant in Poonamallee", "gst-consultant-in-poonamallee"),
      c("P2-A10", "GST Consultant in Gerugambakkam", "gst-consultant-in-gerugambakkam"),
      c("P2-A11", "GST Consultant in Iyyappanthangal", "gst-consultant-in-iyyappanthangal"),
      c("P2-A12", "GST Consultant in Sriperumbudur", "gst-consultant-in-sriperumbudur"),
    ],
  },
  {
    id: "P3",
    label: "Income Tax Services",
    short: "income tax services",
    title: "Income Tax Consultant in Chennai",
    path: "/chennai/income-tax-consultant", // the brief's URL (the architecture PDF used "-service")
    icon: "IndianRupee",
    blurb: "Income tax returns, TDS returns, tax planning and help with notices and refunds.",
    clusters: [
      c("P3-C1", "Income Tax Return Filing", "income-tax-return-filing-service"),
      c("P3-C2", "TDS Return Filing", "tds-return-filing-service"),
    ],
    localities: [
      c("P3-A1", "Income Tax Consultant in Kundrathur", "income-tax-consultant-in-kundrathur"),
      c("P3-A2", "Income Tax Consultant in Pallavaram", "income-tax-consultant-in-pallavaram"),
      c("P3-A3", "Income Tax Consultant in Pammal", "income-tax-consultant-in-pammal"),
      c("P3-A4", "Income Tax Consultant in Anakaputhur", "income-tax-consultant-in-anakaputhur"),
      c("P3-A5", "Income Tax Consultant in Chromepet", "income-tax-consultant-in-chromepet"),
      c("P3-A6", "Income Tax Consultant in Tambaram", "income-tax-consultant-in-tambaram"),
      c("P3-A7", "Income Tax Consultant in Porur", "income-tax-consultant-in-porur"),
      c("P3-A8", "Income Tax Consultant in Mangadu", "income-tax-consultant-in-mangadu"),
      c("P3-A9", "Income Tax Consultant in Poonamallee", "income-tax-consultant-in-poonamallee"),
      c("P3-A10", "Income Tax Consultant in Gerugambakkam", "income-tax-consultant-in-gerugambakkam"),
      c("P3-A11", "Income Tax Consultant in Iyyappanthangal", "income-tax-consultant-in-iyyappanthangal"),
      c("P3-A12", "Income Tax Consultant in Sriperumbudur", "income-tax-consultant-in-sriperumbudur"),
    ],
  },
  {
    id: "P4",
    label: "NGO Registration",
    short: "NGO registration",
    title: "NGO Registration in Chennai",
    path: "/chennai/ngo-registration", // the user's URL (the architecture PDF used "-service")
    icon: "HeartHandshake",
    blurb: "Trusts, societies and Section 8 companies, with 12A and 80G tax exemptions.",
    clusters: [
      c("P4-C1", "Trust Registration", "trust-registration-service"),
      c("P4-C2", "Society Registration", "society-registration-service"),
      c("P4-C3", "Section 8 Registration", "section-8-company-registration-service"),
      c("P4-C4", "12A & 80G Registration", "12a-80g-registration-service"),
    ],
    localities: [
      c("P4-A1", "NGO Registration in Kundrathur", "ngo-registration-in-kundrathur"),
      c("P4-A2", "NGO Registration in Pallavaram", "ngo-registration-in-pallavaram"),
      c("P4-A3", "NGO Registration in Pammal", "ngo-registration-in-pammal"),
      c("P4-A4", "NGO Registration in Anakaputhur", "ngo-registration-in-anakaputhur"),
      c("P4-A5", "NGO Registration in Chromepet", "ngo-registration-in-chromepet"),
      c("P4-A6", "NGO Registration in Tambaram", "ngo-registration-in-tambaram"),
      c("P4-A7", "NGO Registration in Porur", "ngo-registration-in-porur"),
      c("P4-A8", "NGO Registration in Mangadu", "ngo-registration-in-mangadu"),
      c("P4-A9", "NGO Registration in Poonamallee", "ngo-registration-in-poonamallee"),
      c("P4-A10", "NGO Registration in Gerugambakkam", "ngo-registration-in-gerugambakkam"),
      c("P4-A11", "NGO Registration in Iyyappanthangal", "ngo-registration-in-iyyappanthangal"),
      c("P4-A12", "NGO Registration in Sriperumbudur", "ngo-registration-in-sriperumbudur"),
    ],
  },
  {
    id: "P5",
    label: "Trademark Registration",
    short: "trademark registration",
    title: "Trademark Registration Service in Chennai",
    path: "/chennai/trademark-registration", // the brief's URL (the architecture PDF used "-service")
    icon: "ShieldCheck",
    blurb: "Protect your brand name and logo, reply to objections, and register copyright.",
    clusters: [c("P5-C1", "Copyright Registration", "copyright-registration-service")],
    localities: [
      c("P5-A1", "Trademark Registration in Kundrathur", "trademark-registration-in-kundrathur"),
      c("P5-A2", "Trademark Registration in Pallavaram", "trademark-registration-in-pallavaram"),
      c("P5-A3", "Trademark Registration in Pammal", "trademark-registration-in-pammal"),
      c("P5-A4", "Trademark Registration in Anakaputhur", "trademark-registration-in-anakaputhur"),
      c("P5-A5", "Trademark Registration in Chromepet", "trademark-registration-in-chromepet"),
      c("P5-A6", "Trademark Registration in Tambaram", "trademark-registration-in-tambaram"),
      c("P5-A7", "Trademark Registration in Porur", "trademark-registration-in-porur"),
      c("P5-A8", "Trademark Registration in Mangadu", "trademark-registration-in-mangadu"),
      c("P5-A9", "Trademark Registration in Poonamallee", "trademark-registration-in-poonamallee"),
      c("P5-A10", "Trademark Registration in Gerugambakkam", "trademark-registration-in-gerugambakkam"),
      c("P5-A11", "Trademark Registration in Iyyappanthangal", "trademark-registration-in-iyyappanthangal"),
      c("P5-A12", "Trademark Registration in Sriperumbudur", "trademark-registration-in-sriperumbudur"),
    ],
  },
  {
    id: "P6",
    label: "PF & ESI Services",
    short: "PF & ESI services",
    title: "PF and ESI Consultant in Chennai",
    path: "/chennai/pf-esi-consultant", // the brief's URL (the architecture PDF used "-service")
    icon: "Users",
    blurb: "PF and ESI registration for employers, and monthly contribution filings.",
    clusters: [c("P6-C1", "PF Registration", "pf-esi-registration-service")],
    localities: [
      c("P6-A1", "PF and ESI Consultant in Kundrathur", "pf-esi-consultant-in-kundrathur"),
      c("P6-A2", "PF and ESI Consultant in Pallavaram", "pf-esi-consultant-in-pallavaram"),
      c("P6-A3", "PF and ESI Consultant in Pammal", "pf-esi-consultant-in-pammal"),
      c("P6-A4", "PF and ESI Consultant in Anakaputhur", "pf-esi-consultant-in-anakaputhur"),
      c("P6-A5", "PF and ESI Consultant in Chromepet", "pf-esi-consultant-in-chromepet"),
      c("P6-A6", "PF and ESI Consultant in Tambaram", "pf-esi-consultant-in-tambaram"),
      c("P6-A7", "PF and ESI Consultant in Porur", "pf-esi-consultant-in-porur"),
      c("P6-A8", "PF and ESI Consultant in Mangadu", "pf-esi-consultant-in-mangadu"),
      c("P6-A9", "PF and ESI Consultant in Poonamallee", "pf-esi-consultant-in-poonamallee"),
      c("P6-A10", "PF and ESI Consultant in Gerugambakkam", "pf-esi-consultant-in-gerugambakkam"),
      c("P6-A11", "PF and ESI Consultant in Iyyappanthangal", "pf-esi-consultant-in-iyyappanthangal"),
      c("P6-A12", "PF and ESI Consultant in Sriperumbudur", "pf-esi-consultant-in-sriperumbudur"),
    ],
  },
];

export type Licence = ServicePage & { label: string; icon: IconName; blurb: string; /** Area pages, as on the pillars */ localities?: ServicePage[] };

// Licence, registration and certification pages. Paths follow the user's briefs (no "-service" suffix).
export const licences: Licence[] = [
  { id: "L1", label: "MSME Registration", title: "MSME / Udyam Registration in Chennai", path: "/chennai/msme-registration", icon: "Factory", blurb: "Udyam certificate for loans, subsidies and schemes." },
  { id: "L2", label: "FSSAI Registration", title: "FSSAI Registration in Chennai", path: "/chennai/fssai-registration", icon: "UtensilsCrossed", blurb: "Food licence for restaurants, kitchens and sellers.",
    localities: [
      c("L2-A1", "FSSAI Registration in Kundrathur", "fssai-registration-in-kundrathur"),
      c("L2-A2", "FSSAI Registration in Pallavaram", "fssai-registration-in-pallavaram"),
      c("L2-A3", "FSSAI Registration in Pammal", "fssai-registration-in-pammal"),
      c("L2-A4", "FSSAI Registration in Anakaputhur", "fssai-registration-in-anakaputhur"),
      c("L2-A5", "FSSAI Registration in Chromepet", "fssai-registration-in-chromepet"),
      c("L2-A6", "FSSAI Registration in Tambaram", "fssai-registration-in-tambaram"),
      c("L2-A7", "FSSAI Registration in Porur", "fssai-registration-in-porur"),
      c("L2-A8", "FSSAI Registration in Mangadu", "fssai-registration-in-mangadu"),
      c("L2-A9", "FSSAI Registration in Poonamallee", "fssai-registration-in-poonamallee"),
      c("L2-A10", "FSSAI Registration in Gerugambakkam", "fssai-registration-in-gerugambakkam"),
      c("L2-A11", "FSSAI Registration in Iyyappanthangal", "fssai-registration-in-iyyappanthangal"),
      c("L2-A12", "FSSAI Registration in Sriperumbudur", "fssai-registration-in-sriperumbudur"),
    ],
  },
  { id: "L3", label: "Trade License", title: "Trade License in Chennai", path: "/chennai/trade-license", icon: "ScrollText", blurb: "Local authority permission to run your trade." },
  { id: "L4", label: "Shop & Establishment", title: "Shop and Establishment Registration in Chennai", path: "/chennai/shop-establishment-registration", icon: "Store", blurb: "State registration for shops, offices and outlets." },
  { id: "L5", label: "IEC Registration", title: "IEC Registration in Chennai", path: "/chennai/iec-registration", icon: "Globe", blurb: "Import Export Code for international trade." },
  { id: "L6", label: "Digital Signature Certificate", title: "Digital Signature Certificate in Chennai", path: "/chennai/digital-signature-certificate", icon: "KeyRound", blurb: "DSC for MCA, GST and government filings." },
  { id: "L7", label: "ISO Certification", title: "ISO Certification in Chennai", path: "/chennai/iso-certification", icon: "BadgeCheck", blurb: "ISO certification to raise business standards." },
];

/** Every service that can have area pages */
export const areaServices: (ServicePage & { label: string; localities?: ServicePage[] })[] = [...pillars, ...licences];

/**
 * Where a service card links on the live site: the page once it's in the build (published), otherwise "" (no link).
 * Cards never open WhatsApp (the user's rule): with "" a card renders as a plain card and becomes a link
 * automatically on its page's publish date. Only CTA buttons open WhatsApp.
 */
export function serviceHref(p: ServicePage): string {
  // Local development: every card links to its intended page so the interlinking can be previewed (unbuilt ones 404 locally).
  // Production builds (the live site): only published pages are linked.
  if (process.env.NODE_ENV !== "production") return p.path;
  return isBuilt(p.path) ? p.path : "";
}

/** Extra <a> props so off-site links (WhatsApp) open in a new tab */
export const linkTarget = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

