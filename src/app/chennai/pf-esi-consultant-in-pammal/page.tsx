import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiPammalPage as data } from "@/lib/clusters/pf-pammal";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A3 · PF and ESI Consultant in Pammal (locality page under the P6 pillar). Primary keyword: "pf esi consultant in pammal".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Pammal",
  // Home › PF & ESI Services › Pammal (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Pammal", path: route.path }],
  service: { name: "PF and ESI Consultant in Pammal", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function PammalPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
