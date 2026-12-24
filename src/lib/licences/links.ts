import { licences, pillars, serviceHref } from "../routes";

/** Card link for any pillar (P1...), service page under a pillar (P1-C3...) or licence (L1...) page: its path once published, "" (plain card) until then */
export function link(id: string): string {
  const page = [...pillars, ...pillars.flatMap((p) => p.clusters), ...licences].find((p) => p.id === id);
  if (!page) throw new Error(`link: unknown page id ${id}`);
  return serviceHref(page);
}
