import { useEffect, useState } from "react";
import { getTmdbPosterUrl, hasTmdbKey, peekTmdbPosterUrl } from "../utils/tmdb";

export function useTmdbPoster(movie, enabled) {
  const [url, setUrl] = useState(() => peekTmdbPosterUrl(movie.id) ?? null);

  useEffect(() => {
    if (!enabled || !hasTmdbKey()) return;
    if (peekTmdbPosterUrl(movie.id) !== undefined) return;

    let cancelled = false;
    getTmdbPosterUrl(movie).then((resolved) => {
      if (!cancelled) setUrl(resolved);
    });
    return () => {
      cancelled = true;
    };
  }, [movie, enabled]);

  return url;
}
