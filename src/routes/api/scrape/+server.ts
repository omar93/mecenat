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

interface Banner {
  title: string | null;
  subtitle: string | null;
  image: string | null;
  link: string | null;
  linkText: string | null;
  brandId: string | null;
  validFrom: string | null;
  validTo: string | null;
}

interface ScrapeResult {
  scrapedAt: string;
  source: string;
  totalOffers: number;
  banner: Banner | null;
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

// ─── Helper: scrape the homepage hero banner ─────────────────────────────────
// The hero banner is server-rendered into a `window.__nativemktherostate__`
// hydration blob on the homepage; parse the offer fields straight out of it.
async function fetchBanner(): Promise<Banner | null> {
  try {
    const res = await fetch(`${BASE_URL}/se`, {
      headers: {
        'Accept': 'text/html',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
      },
    });

    if (!res.ok) return null;

    const html = await res.text();
    const start = html.indexOf('window.__nativemktherostate__');
    if (start < 0) return null;

    const blob = html.slice(start, start + 4000);
    const field = (name: string): string | null => {
      // values are JS string literals with no embedded quotes (only \uXXXX escapes)
      const m = blob.match(new RegExp(name + ':"([^"]*)"'));
      if (!m) return null;
      try {
        return JSON.parse(`"${m[1]}"`);
      } catch {
        return m[1];
      }
    };

    const image = field('image');
    const title = field('title');
    if (!image && !title) return null;

    return {
      title,
      subtitle: field('subtitle'),
      image,
      link: field('link'),
      linkText: field('linkText'),
      brandId: field('brandId'),
      validFrom: field('validFrom'),
      validTo: field('validTo'),
    };
  } catch {
    return null;
  }
}

// ─── GET /api/scrape ─────────────────────────────────────────────────────────
export const GET: RequestHandler = async ({ url }: { url: URL }) => {
  const saveToFile = url.searchParams.get('save') === 'true';
    
  try {
    // Fetch all lists, trending and the hero banner in parallel
    const [lists, trending, banner] = await Promise.all([
      Promise.all(LIST_IDS.map((id) => fetchList(id))),
      fetchTrending(),
      fetchBanner(),
    ]);

    const totalOffers = lists.reduce((sum, l) => sum + l.items.length, 0) + trending.length;

    const result: ScrapeResult = {
      scrapedAt: new Date().toISOString(),
      source: 'https://mecenat.com/se',
      totalOffers,
      banner,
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