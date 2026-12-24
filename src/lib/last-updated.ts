import schedule from "./publish-schedule.json";
import { licences, pillars } from "./routes";

/**
 * When each page's content last really changed, for the sitemap: the launch date from publish-schedule.json, or a later
 * date below. Add a page here only when its content changes (not for design or code changes), because search engines
 * stop trusting dates that move for no reason. A page with no known date gets none.
 */
const kundrathur = pillars.flatMap((p) => p.localities ?? []).filter((l) => l.path.endsWith("-in-kundrathur")).map((l) => l.path);

const contentUpdates: { date: string; paths: string[] }[] = [
  { date: "2026-12-24", paths: ["/", "/about", ...pillars.map((p) => p.path), ...licences.map((l) => l.path), ...kundrathur] },
];

const dates = new Map<string, string>();
const add = (path: string, date: string) => {
  if (date > (dates.get(path) ?? "")) dates.set(path, date);
};
for (const entry of schedule.log) if (entry.path) add(entry.path, entry.date);
for (const { date, paths } of contentUpdates) for (const path of paths) add(path, date);

export const lastUpdated = (path: string) => dates.get(path);
