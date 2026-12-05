import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { trademarkPammalPage as data } from "@/lib/clusters/tm-pammal";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P5-A3 · Trademark Registration in Pammal (locality page under the P5 pillar). Primary keyword: "trademark registration in pammal".
const route = localityRoute(data.id);
const pillar = pillarRoute("P5");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "Trademark Registration in Pammal",
  // Home › Trademark Registration › Pammal (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Pammal", path: route.path }],
  service: { name: "Trademark Registration in Pammal", serviceType: "Trademark registration" },
});
export const metadata = page.metadata;

export default function PammalTrademarkRegistrationPage() {
  return <LicencePage data={data} page={page} />;
}
