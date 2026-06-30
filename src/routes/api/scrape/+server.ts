import type { RequestHandler } from './$types';
import { writeFileSync } from 'fs';
import { join } from 'path';

// ─── Known public list IDs from the Mecenat homepage ───────────────────────
// These are the curated lists shown on mecenat.com/se
const LIST_IDS = [
  '5ccd0f7e-478a-4208-b089-b460d50721a2', // Somriga studentrabatter ☀️
  '820c782c-0ee1-4695-a0d2-77d37c41d8e6', // Få timmar kvar ⏰
  '6218d53d-b966-4cd0-b0d3-c8f5858e7500', // Mat & annat gott
];

const BASE_URL = 'https://mecenat.com';
const TRENDING_URL = `${BASE_URL}/service/recommendr/v2/trending`;

// ─── Types ──────────────────────────────────────────────────────────────────
interface OfferItem {
  id: string;
  title: string;
  subtitle: string | null;
  brandName: string;
  brandLogo: string;
  brandPagePath: string;
  image: string | null;
  isCampaign: boolean;
  validFrom: string;
  validTo: string;
  url: string;
  partnerUrl: string | null;
}

interface ScrapedList {
  id: string;
  title: string;
  alias: string;
  description: string;
  validFrom: string;
  validTo: string;
  items: OfferItem[];
}

interface ScrapeResult {
  scrapedAt: string;
  source: string;
  totalOffers: number;
  lists: ScrapedList[];
  trending: OfferItem[];
}

// ─── Helper: fetch + normalize a single list ────────────────────────────────
async function fetchList(listId: string, itemLimit = 50): Promise<ScrapedList> {
  const url = `${BASE_URL}/service/listkeeper/v1/list/${listId}?public=1&itemlimit=${itemLimit}`;

  const res = await fetch(url, {
    headers: {
      'Accept': 'application/json',
      'User-Agent': 'Mozilla/5.0 (compatible; MecenatScraper/1.0)',
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch list ${listId}: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  const list = json.data;

  const items: OfferItem[] = (list.items ?? []).map((item: any) => ({
    id: item.id,
    title: item.data?.title ?? '',
    subtitle: item.data?.subtitle ?? null,
    brandName: item.data?.brandName ?? '',
    brandLogo: item.data?.brandLogo ?? '',
    brandPagePath: item.data?.brandPagePath ?? '',
    image: item.data?.image ?? null,
    isCampaign: item.data?.isCampaign ?? false,
    validFrom: item.validFrom,
    validTo: item.validTo,
    url: item.data?.url ? `${BASE_URL}${item.data.url}` : '',
    partnerUrl: item.data?.partnerUrl ?? null,
  }));

  return {
    id: list.id,
    title: list.title,
    alias: list.alias,
    description: list.description?.replace(/<[^>]*>/g, '').trim() ?? '',
    validFrom: list.validFrom,
    validTo: list.validTo,
    items,
  };
}

// ─── Helper: fetch trending offers ──────────────────────────────────────────
async function fetchTrending(): Promise<OfferItem[]> {
  try {
    const res = await fetch(TRENDING_URL, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; MecenatScraper/1.0)',
      },
    });

    if (!res.ok) return [];

    const json = await res.json();
    const items = json.data ?? json.items ?? [];

    return items.map((item: any) => ({
      id: item.id ?? '',
      title: item.title ?? item.data?.title ?? '',
      subtitle: item.subtitle ?? item.data?.subtitle ?? null,
      brandName: item.brandName ?? item.data?.brandName ?? '',
      brandLogo: item.brandLogo ?? item.data?.brandLogo ?? '',
      brandPagePath: item.brandPagePath ?? item.data?.brandPagePath ?? '',
      image: item.image ?? item.data?.image ?? null,
      isCampaign: item.isCampaign ?? item.data?.isCampaign ?? false,
      validFrom: item.validFrom ?? '',
      validTo: item.validTo ?? '',
      url: item.url ? `${BASE_URL}${item.url}` : '',
      partnerUrl: item.partnerUrl ?? item.data?.partnerUrl ?? null,
    }));
  } catch {
    return [];
  }
}

// ─── GET /api/scrape ─────────────────────────────────────────────────────────
export const GET: RequestHandler = async ({ url }: { url: URL }) => {
  const saveToFile = url.searchParams.get('save') === 'true';
    
  try {
    // Fetch all lists and trending in parallel
    const [lists, trending] = await Promise.all([
      Promise.all(LIST_IDS.map((id) => fetchList(id))),
      fetchTrending(),
    ]);

    const totalOffers = lists.reduce((sum, l) => sum + l.items.length, 0) + trending.length;

    const result: ScrapeResult = {
      scrapedAt: new Date().toISOString(),
      source: 'https://mecenat.com/se',
      totalOffers,
      lists,
      trending,
    };

    // Optionally write to file on the server
    if (saveToFile) {
      const outputPath = join(process.cwd(), 'mecenat_data.json');
      writeFileSync(outputPath, JSON.stringify(result, null, 2), 'utf-8');
    }

    return new Response(JSON.stringify(result, null, 2), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};