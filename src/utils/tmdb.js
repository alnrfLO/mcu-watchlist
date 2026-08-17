const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const CACHE_KEY = "mcu-doomsday-tmdb-cache";
const CACHE_VERSION = 1;

function loadPersistentCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed.version !== CACHE_VERSION || typeof parsed.entries !== "object") return {};
    return parsed.entries;
  } catch {
    return {};
  }
}

function savePersistentCache(entries) {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ version: CACHE_VERSION, entries }),
    );
  } catch {
    // Stockage indisponible ou quota dépassé : le cache reste seulement en mémoire.
  }
}

const persistentCache = loadPersistentCache();
const sessionCache = new Map();
const inFlight = new Map();

export function hasTmdbKey() {
  return Boolean(API_KEY);
}

export function peekTmdbPosterUrl(id) {
  if (sessionCache.has(id)) return sessionCache.get(id);
  if (id in persistentCache) return persistentCache[id];
  return undefined;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`TMDB request failed: ${response.status}`);
  return response.json();
}

async function resolvePosterPath(movie) {
  const searchType = movie.type === "serie" ? "tv" : "movie";
  const query = encodeURIComponent(movie.tmdbTitle ?? movie.title);
  // Pour une entrée qui cible une saison précise (ex. Loki S2), `movie.year` est
  // l'année de CETTE saison, pas la première année de diffusion de la série —
  // la filtrer par first_air_date_year exclurait alors la série elle-même.
  const yearParam = movie.tmdbSeason
    ? ""
    : searchType === "tv"
      ? `&first_air_date_year=${movie.year}`
      : `&year=${movie.year}`;
  const searchUrl = `https://api.themoviedb.org/3/search/${searchType}?api_key=${API_KEY}&language=fr-FR&query=${query}${yearParam}`;

  const searchData = await fetchJson(searchUrl);
  const result = searchData.results?.[0];
  if (!result) return null;

  if (searchType === "tv" && movie.tmdbSeason) {
    try {
      const seasonUrl = `https://api.themoviedb.org/3/tv/${result.id}/season/${movie.tmdbSeason}?api_key=${API_KEY}&language=fr-FR`;
      const seasonData = await fetchJson(seasonUrl);
      if (seasonData.poster_path) return seasonData.poster_path;
    } catch {
      // On retombe sur l'affiche générale de la série ci-dessous.
    }
  }

  return result.poster_path ?? null;
}

export async function getTmdbPosterUrl(movie) {
  if (!API_KEY) return null;

  const cached = peekTmdbPosterUrl(movie.id);
  if (cached !== undefined) return cached;

  if (inFlight.has(movie.id)) return inFlight.get(movie.id);

  const promise = resolvePosterPath(movie)
    .then((posterPath) => {
      const url = posterPath ? `${IMAGE_BASE}${posterPath}` : null;
      sessionCache.set(movie.id, url);
      if (url) {
        persistentCache[movie.id] = url;
        savePersistentCache(persistentCache);
      }
      return url;
    })
    .catch(() => {
      sessionCache.set(movie.id, null);
      return null;
    })
    .finally(() => {
      inFlight.delete(movie.id);
    });

  inFlight.set(movie.id, promise);
  return promise;
}
