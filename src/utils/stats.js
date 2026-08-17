import { TRACKABLE_MOVIES, getDurationMinutes } from "../data/movies";

export function formatMinutes(totalMinutes) {
  if (!totalMinutes) return "0 min";
  const hours = Math.floor(totalMinutes / 60);
  const minutes = Math.round(totalMinutes % 60);
  if (hours === 0) return `${minutes} min`;
  if (minutes === 0) return `${hours} h`;
  return `${hours} h ${String(minutes).padStart(2, "0")}`;
}

export function computeStats(entries) {
  const watchedMovies = TRACKABLE_MOVIES.filter((m) => entries[m.id]?.watched);
  const unwatchedMovies = TRACKABLE_MOVIES.filter((m) => !entries[m.id]?.watched);

  const ratings = watchedMovies
    .map((m) => entries[m.id]?.rating || 0)
    .filter((r) => r > 0);

  const averageRating = ratings.length
    ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length
    : null;

  const favoriteMovie = watchedMovies.reduce((best, movie) => {
    const rating = entries[movie.id]?.rating || 0;
    if (rating === 0) return best;
    if (!best || rating > (entries[best.id]?.rating || 0)) return movie;
    return best;
  }, null);

  const watchedMinutes = watchedMovies.reduce(
    (sum, movie) => sum + getDurationMinutes(movie),
    0,
  );
  const remainingMinutes = unwatchedMovies.reduce(
    (sum, movie) => sum + getDurationMinutes(movie),
    0,
  );

  const phaseBreakdown = Array.from(
    TRACKABLE_MOVIES.reduce((map, movie) => {
      const stat = map.get(movie.phase) ?? {
        phase: movie.phase,
        total: 0,
        watched: 0,
      };
      stat.total += 1;
      if (entries[movie.id]?.watched) stat.watched += 1;
      map.set(movie.phase, stat);
      return map;
    }, new Map()).values(),
  ).sort((a, b) => a.phase - b.phase);

  return {
    watchedCount: watchedMovies.length,
    totalCount: TRACKABLE_MOVIES.length,
    averageRating,
    favoriteMovie,
    watchedMinutes,
    remainingMinutes,
    phaseBreakdown,
  };
}
