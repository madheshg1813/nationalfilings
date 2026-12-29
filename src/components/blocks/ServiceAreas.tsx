import { PillarSection } from "@/components/blocks/PillarSection";
import { AreaLinks } from "@/components/licence/Sections";
import { areaServices, serviceHref } from "@/lib/routes";

/**
 * "Areas we serve" for a main Chennai service page: links to every area page of that service, as the last block before
 * the footer (same compact boxes as on the area pages). Only published area pages are linked on the live site.
 */
export function ServiceAreas({ pillarId }: { pillarId: string }) {
  const p = areaServices.find((x) => x.id === pillarId);
  const related = (p?.localities ?? []).map((a) => ({ icon: "MapPinned", label: a.title, href: serviceHref(a) })).filter((a) => a.href);
  if (!p || !related.length) return null;
  return (
    <PillarSection id="areas" tone="cream" eyebrow={p.label} title="Areas we serve">
      <AreaLinks related={related} />
    </PillarSection>
  );
}
