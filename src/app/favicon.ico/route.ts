import { brandIcon } from "@/lib/brand-icon";

// /favicon.ico was a 404: browsers and Google request it even with an SVG icon declared. A 48px PNG is accepted at this path.
export const dynamic = "force-static";

export function GET() {
  return brandIcon(48);
}
