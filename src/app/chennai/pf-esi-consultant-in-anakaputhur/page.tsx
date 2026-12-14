import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiAnakaputhurPage as data } from "@/lib/clusters/pf-anakaputhur";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A4 · PF and ESI Consultant in Anakaputhur (locality page under the P6 pillar). Primary keyword: "pf esi consultant in anakaputhur".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Anakaputhur",
  // Home › PF & ESI Services › Anakaputhur (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Anakaputhur", path: route.path }],
  service: { name: "PF and ESI Consultant in Anakaputhur", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function AnakaputhurPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
