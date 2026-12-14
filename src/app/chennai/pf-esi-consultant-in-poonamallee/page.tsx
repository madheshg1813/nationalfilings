import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiPoonamalleePage as data } from "@/lib/clusters/pf-poonamallee";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A9 · PF and ESI Consultant in Poonamallee (locality page under the P6 pillar). Primary keyword: "pf esi consultant in poonamallee".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Poonamallee",
  // Home › PF & ESI Services › Poonamallee (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Poonamallee", path: route.path }],
  service: { name: "PF and ESI Consultant in Poonamallee", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function PoonamalleePfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
