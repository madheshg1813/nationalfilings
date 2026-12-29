import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { MobileCtaBar } from "@/components/sections/MobileCtaBar";
import { Faq } from "@/components/sections/Faq";
import { PageSchema } from "@/components/PageSchema";
import { PillarHero } from "@/components/blocks/PillarHero";
import { PillarSection } from "@/components/blocks/PillarSection";
import { InlineCta } from "@/components/blocks/InlineCta";
import { HeroTrust } from "@/components/blocks/HeroTrust";
import { TrustSection } from "@/components/blocks/TrustSection";
import { LeadCta } from "@/components/blocks/LeadCta";
import { LicenceIllustration } from "./LicenceIllustration";
import { AreaLinks, CostCards, DocumentCards, DocumentsNote, HorizontalTimeline, MistakeCards, ReasonCards } from "./Sections";
import { AlsoCovered, ChangesCompare, ChangesNotes, CostList, DocumentChecklist, MistakeRows, PhotoCards, PhotoTiles, ProcessCards, TypeScale, TypeTable, WhyPanel } from "./FoodAreaSections";
import { getGoogleReviews } from "@/lib/google-reviews";
import { licenceHref, localityHref } from "@/lib/clusters/shared";
import type { Page } from "@/lib/page";
import type { FoodAreaData } from "@/lib/clusters/fssai/types";

/**
 * FSSAI area pages. Order: hero, why us, how it works, then who needs it, types, 2026 changes, documents, mistakes, fees, FAQs.
 * Layout of each section comes from `data.layouts`; the hero, FAQ, contact form and area links are the same on every page.
 */
export async function FoodAreaPage({ data: d, page }: { data: FoodAreaData; page: Page }) {
  const google = await getGoogleReviews();
  const l = d.layouts;
  const areaNo = d.id.split("-")[1];
  const area = page.trail!.at(-1)!.name;

  const alsoLinks = [
    { label: "FSSAI registration in Chennai", href: licenceHref("L2") },
    { label: `GST consultant in ${area}`, href: localityHref(`P2-${areaNo}`) },
    { label: `Trademark registration in ${area}`, href: localityHref(`P5-${areaNo}`) },
    { label: "Trade license in Chennai", href: licenceHref("L3") },
  ].filter((x) => x.href);

  const catalogue = {
    "@type": "Service",
    "@id": `${page.url}#service`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: page.headline ?? page.title,
      itemListElement: d.catalogue.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };

  return (
    <>
      <PageSchema page={page} extra={[catalogue]} />
      <Header />
      <main>
        <PillarHero
          trail={page.trail!}
          headline={d.hero.headline}
          sub={d.hero.sub}
          badges={d.hero.badges}
          whatsapp={d.hero.whatsapp}
          visual={<LicenceIllustration data={d.illustration} />}
          proof={<HeroTrust google={google} />}
        />
        <TrustSection />

        <PillarSection id="why-us" eyebrow="Why National Filings" title={d.why.title} lead={d.why.lead} cta={<InlineCta {...d.why.cta} whatsappLabel="WhatsApp us" />}>
          {l.why === "icons" ? <ReasonCards reasons={d.why.items} /> : <WhyPanel items={d.why.items} area={area} chat={d.why.chat} />}
        </PillarSection>

        <PillarSection id="process" tone="cream" eyebrow="How it works" title={d.process.title} lead={d.process.lead}>
          {l.process === "timeline" ? <HorizontalTimeline steps={d.steps} processNote={d.processNote} /> : <ProcessCards steps={d.steps} note={d.processNote} />}
        </PillarSection>

        <PillarSection id="who-should-apply" eyebrow="Who needs it" title={d.who.title} lead={d.who.lead}>
          {l.who === "tiles" ? <PhotoTiles photos={d.who.photos} /> : <PhotoCards photos={d.who.photos} />}
          <AlsoCovered text={d.who.also} links={alsoLinks} />
        </PillarSection>

        <PillarSection id="types" tone="cream" eyebrow="FSSAI types" title={d.types.title} lead={d.types.lead} cta={<InlineCta {...d.types.cta} />}>
          {l.types === "scale" ? <TypeScale items={d.types.items} note={d.types.note} /> : <TypeTable items={d.types.items} note={d.types.note} />}
        </PillarSection>

        <PillarSection id="changes" eyebrow="2026 rules" title={d.changes.title} lead={d.changes.lead}>
          {l.changes === "compare" ? <ChangesCompare items={d.changes.items} /> : <ChangesNotes items={d.changes.items} />}
        </PillarSection>

        <PillarSection id="documents" tone="cream" eyebrow="Documents" title={d.documentsSection.title} lead={d.documentsSection.lead}>
          {l.documents === "cards" ? (
            <DocumentCards documents={d.documents} documentsNote={d.documentsNote} />
          ) : (
            <>
              <DocumentChecklist documents={d.documents} />
              <DocumentsNote documentsNote={d.documentsNote} />
            </>
          )}
        </PillarSection>

        <PillarSection id="mistakes" eyebrow="Common mistakes" title={d.mistakesSection.title} lead={d.mistakesSection.lead}>
          {l.mistakes === "cards" ? <MistakeCards mistakes={d.mistakes} /> : <MistakeRows mistakes={d.mistakes} />}
        </PillarSection>

        <PillarSection id="cost" tone="cream" eyebrow="Fees" title={d.costSection.title} lead={d.costSection.lead} cta={<InlineCta {...d.costSection.cta} />}>
          {l.costs === "cards" ? <CostCards costs={d.costs} /> : <CostList costs={d.costs} />}
        </PillarSection>

        <Faq items={d.faqs} title={d.faqTitle} message={d.final.message} className="border-t border-ink/[0.06]" collapseOnPhone />

        <LeadCta title={d.final.title} sub={d.final.sub} message={d.final.message} service={d.service} page={page.path} google={google} />

        <PillarSection id="areas" tone="cream" eyebrow={d.service} title="Areas we serve">
          <AreaLinks related={d.related} />
        </PillarSection>
      </main>
      <Footer />
      <MobileCtaBar callLabel="Talk to an expert" message={d.hero.whatsapp} />
    </>
  );
}
