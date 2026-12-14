import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiMangaduPage as data } from "@/lib/clusters/pf-mangadu";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A8 · PF and ESI Consultant in Mangadu (locality page under the P6 pillar). Primary keyword: "pf esi consultant in mangadu".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Mangadu",
  // Home › PF & ESI Services › Mangadu (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Mangadu", path: route.path }],
  service: { name: "PF and ESI Consultant in Mangadu", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function MangaduPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
