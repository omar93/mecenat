import type { PageLoad } from './$types';

// Live-fetch the scraped Mecenat data from the internal API route on each load.
export const load: PageLoad = async ({ fetch }) => {
  try {
    const res = await fetch('/api/scrape');

    if (!res.ok) {
      return { lists: [], trending: [] };
    }

    const data = await res.json();
    return {
      lists: data.lists ?? [],
      trending: data.trending ?? [],
    };
  } catch {
    return { lists: [], trending: [] };
  }
};
