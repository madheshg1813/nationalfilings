import { brandIcon } from "@/lib/brand-icon";

// Home-screen icon for iPhone and iPad (Next adds the <link rel="apple-touch-icon"> tag)
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return brandIcon(180);
}
