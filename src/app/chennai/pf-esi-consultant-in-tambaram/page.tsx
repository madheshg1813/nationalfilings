import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiTambaramPage as data } from "@/lib/clusters/pf-tambaram";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A6 · PF and ESI Consultant in Tambaram (locality page under the P6 pillar). Primary keyword: "pf esi consultant in tambaram".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Tambaram",
  // Home › PF & ESI Services › Tambaram (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Tambaram", path: route.path }],
  service: { name: "PF and ESI Consultant in Tambaram", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function TambaramPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
