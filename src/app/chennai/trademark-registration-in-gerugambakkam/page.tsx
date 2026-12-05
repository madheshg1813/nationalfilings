import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { trademarkGerugambakkamPage as data } from "@/lib/clusters/tm-gerugambakkam";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P5-A10 · Trademark Registration in Gerugambakkam (locality page under the P5 pillar). Primary keyword: "trademark registration in gerugambakkam".
const route = localityRoute(data.id);
const pillar = pillarRoute("P5");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "Trademark Registration in Gerugambakkam",
  // Home › Trademark Registration › Gerugambakkam (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Gerugambakkam", path: route.path }],
  service: { name: "Trademark Registration in Gerugambakkam", serviceType: "Trademark registration" },
});
export const metadata = page.metadata;

export default function GerugambakkamTrademarkRegistrationPage() {
  return <LicencePage data={data} page={page} />;
}
