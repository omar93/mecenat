import type { PageServerLoad } from './$types';
import { readFileSync } from 'fs';
import { join } from 'path';

interface OfferItem {
  id: string;
  title: string;
  subtitle: string | null;
  brandName: string;
  brandLogo: string;
  image: string | null;
  isCampaign: boolean;
  url: string;
  [key: string]: unknown;
}

interface OfferList {
  id: string;
  title: string;
  items: OfferItem[];
  [key: string]: unknown;
}

// Read the scraped data straight from mecenat_data.json (written by /api/scrape?save=true).
export const load: PageServerLoad = async () => {
  try {
    const raw = readFileSync(join(process.cwd(), 'mecenat_data.json'), 'utf-8');
    const data = JSON.parse(raw);

    // The scrape sometimes yields duplicate lists (same id) — keep the first of each.
    const seen = new Set<string>();
    const lists: OfferList[] = (data.lists ?? []).filter((l: OfferList) => {
      if (!l?.id || seen.has(l.id)) return false;
      seen.add(l.id);
      return true;
    });

    return {
      banner: data.banner ?? null,
      lists,
      trending: (data.trending ?? []) as OfferItem[],
    };
  } catch {
    return { banner: null, lists: [] as OfferList[], trending: [] as OfferItem[] };
  }
};
