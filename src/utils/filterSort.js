export function normalizeText(str) {
  return str
    .normalize("NFD")
    .replace(/\p{Mn}/gu, "")
    .toLowerCase();
}

export const DEFAULT_FILTERS = {
  search: "",
  status: "all", // 'all' | 'watched' | 'unwatched'
  saga: "all", // 'all' | 'infinity' | 'multiverse'
  phase: "all", // 'all' | 1-6
  type: "all", // 'all' | 'film' | 'serie' | 'special'
  minRating: 0, // 0-5, 0 = pas de filtre
  sortBy: "order", // 'order' | 'rating' | 'title' | 'year'
  orderMode: "release", // 'release' | 'chrono'
};

export function filterAndSortMovies(movies, entries, filters) {
  const query = normalizeText(filters.search.trim());

  const filtered = movies.filter((movie) => {
    const entry = entries[movie.id];
    const watched = Boolean(entry?.watched);

    if (query && !normalizeText(movie.title).includes(query)) return false;
    if (filters.status === "watched" && !watched) return false;
    if (filters.status === "unwatched" && watched) return false;
    if (filters.saga !== "all" && movie.saga !== filters.saga) return false;
    if (filters.phase !== "all" && movie.phase !== Number(filters.phase)) {
      return false;
    }
    if (filters.type !== "all" && movie.type !== filters.type) return false;
    if (filters.minRating > 0 && (entry?.rating ?? 0) < filters.minRating) {
      return false;
    }
    return true;
  });

  const orderKey = filters.orderMode === "chrono" ? "chronoOrder" : "releaseOrder";

  const sorted = [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case "rating": {
        const ratingA = entries[a.id]?.rating ?? 0;
        const ratingB = entries[b.id]?.rating ?? 0;
        return ratingB - ratingA || a[orderKey] - b[orderKey];
      }
      case "title":
        return a.title.localeCompare(b.title, "fr");
      case "year":
        return a.year - b.year || a[orderKey] - b[orderKey];
      default:
        return a[orderKey] - b[orderKey];
    }
  });

  return sorted;
}

export function groupByPhase(movies) {
  const groups = new Map();
  for (const movie of movies) {
    if (!groups.has(movie.phase)) groups.set(movie.phase, []);
    groups.get(movie.phase).push(movie);
  }
  return [...groups.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([phase, items]) => ({ phase, items }));
}
