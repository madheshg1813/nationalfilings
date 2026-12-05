import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { trademarkMangaduPage as data } from "@/lib/clusters/tm-mangadu";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P5-A8 · Trademark Registration in Mangadu (locality page under the P5 pillar). Primary keyword: "trademark registration in mangadu".
const route = localityRoute(data.id);
const pillar = pillarRoute("P5");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "Trademark Registration in Mangadu",
  // Home › Trademark Registration › Mangadu (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Mangadu", path: route.path }],
  service: { name: "Trademark Registration in Mangadu", serviceType: "Trademark registration" },
});
export const metadata = page.metadata;

export default function MangaduTrademarkRegistrationPage() {
  return <LicencePage data={data} page={page} />;
}
