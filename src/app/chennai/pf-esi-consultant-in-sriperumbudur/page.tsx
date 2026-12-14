import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiSriperumbudurPage as data } from "@/lib/clusters/pf-sriperumbudur";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A12 · PF and ESI Consultant in Sriperumbudur (locality page under the P6 pillar). Primary keyword: "pf esi consultant in sriperumbudur".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Sriperumbudur",
  // Home › PF & ESI Services › Sriperumbudur (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Sriperumbudur", path: route.path }],
  service: { name: "PF and ESI Consultant in Sriperumbudur", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function SriperumbudurPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
