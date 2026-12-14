import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiGerugambakkamPage as data } from "@/lib/clusters/pf-gerugambakkam";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A10 · PF and ESI Consultant in Gerugambakkam (locality page under the P6 pillar). Primary keyword: "pf esi consultant in gerugambakkam".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Gerugambakkam",
  // Home › PF & ESI Services › Gerugambakkam (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Gerugambakkam", path: route.path }],
  service: { name: "PF and ESI Consultant in Gerugambakkam", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function GerugambakkamPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
