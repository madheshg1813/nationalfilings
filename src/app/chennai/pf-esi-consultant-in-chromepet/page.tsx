import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiChromepetPage as data } from "@/lib/clusters/pf-chromepet";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A5 · PF and ESI Consultant in Chromepet (locality page under the P6 pillar). Primary keyword: "pf esi consultant in chromepet".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Chromepet",
  // Home › PF & ESI Services › Chromepet (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Chromepet", path: route.path }],
  service: { name: "PF and ESI Consultant in Chromepet", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function ChromepetPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
