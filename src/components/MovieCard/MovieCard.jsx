import { PHASE_LABELS, TYPE_LABELS, getDurationMinutes } from "../../data/movies";
import { StarRating } from "../StarRating/StarRating";
import { useProgress } from "../../context/ProgressContext";
import { useTmdbPoster } from "../../hooks/useTmdbPoster";
import { getLocalPosterUrl } from "../../utils/localPosters";
import { formatMinutes } from "../../utils/stats";
import { toISODate } from "../../utils/calendar";
import styles from "./MovieCard.module.css";

const POSTER_THEMES = [
  "linear-gradient(155deg, #3a0709 0%, #0a0a0a 75%)",
  "linear-gradient(155deg, #5c0f14 0%, #140600 75%)",
  "linear-gradient(155deg, #7a1418 0%, #0a0a0a 70%)",
  "linear-gradient(155deg, #43310a 0%, #0a0a0a 75%)",
  "linear-gradient(155deg, #6b1116 0%, #1a0f02 75%)",
  "linear-gradient(155deg, #8a1418 0%, #050505 65%)",
];

function getInitials(title) {
  const words = title.split(/[\s\-:!*.']+/).filter(Boolean);
  const letters = words
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .filter(Boolean);
  return letters.join("") || "?";
}

function formatRuntime(movie) {
  if (movie.upcoming) return "Durée inconnue";
  if (movie.type === "serie") {
    return `${movie.episodes} épisodes (~${movie.episodeDuration} min/ép. · ${formatMinutes(getDurationMinutes(movie))} au total)`;
  }
  return `${movie.duration} min`;
}

function Poster({ movie }) {
  // La présence d'une affiche locale est connue de façon synchrone (résolue au
  // build par import.meta.glob, voir utils/localPosters.js) : aucune requête
  // réseau n'est nécessaire pour le savoir, contrairement à un <img onError>
  // qui, multiplié par ~54 cartes montées d'un coup, saturerait le pool de
  // connexions du navigateur et retarderait l'affichage de tout le monde.
  const localUrl = getLocalPosterUrl(movie.id);
  const tmdbUrl = useTmdbPoster(movie, !localUrl);
  const theme = POSTER_THEMES[(movie.phase - 1) % POSTER_THEMES.length];

  const imageUrl = localUrl ?? tmdbUrl;
  const showGenerated = !imageUrl;

  return (
    <div
      className={styles.poster}
      style={showGenerated ? { backgroundImage: theme } : undefined}
    >
      {imageUrl && (
        <img src={imageUrl} alt="" className={styles.posterImage} loading="lazy" />
      )}
      <span className={styles.posterType}>{TYPE_LABELS[movie.type]}</span>
      {showGenerated && (
        <span className={styles.posterInitials} aria-hidden="true">
          {getInitials(movie.title)}
        </span>
      )}
      {movie.upcoming && <span className={styles.posterUpcoming}>Bientôt</span>}
    </div>
  );
}

export function MovieCard({ movie, orderIndex }) {
  const { getEntry, toggleWatched, setRating, setReview, setPlannedDate } = useProgress();
  const entry = getEntry(movie.id);
  const directorLabel = movie.type === "serie" ? "Showrunner" : "Réalisateur";
  const todayISO = toISODate(new Date());

  return (
    <article className={`${styles.card} ${entry.watched ? styles.watched : ""}`}>
      {orderIndex ? <span className={styles.orderBadge}>#{orderIndex}</span> : null}
      <Poster movie={movie} />

      <div className={styles.body}>
        <span className={styles.phaseBadge}>{PHASE_LABELS[movie.phase]}</span>
        <h3 className={styles.title}>{movie.title}</h3>
        <p className={styles.meta}>
          {movie.year} · {directorLabel} : {movie.director}
        </p>
        <p className={styles.meta}>{formatRuntime(movie)}</p>

        <p className={styles.synopsis}>{movie.synopsis}</p>

        {movie.upcoming ? (
          <p className={styles.upcomingNote}>Bientôt au cinéma</p>
        ) : (
          <>
            <button
              type="button"
              className={`${styles.watchButton} ${entry.watched ? styles.watchButtonActive : ""}`}
              aria-pressed={entry.watched}
              onClick={() => toggleWatched(movie.id)}
            >
              {entry.watched ? "Vu" : "Pas vu"}
            </button>

            {entry.watched ? (
              <div className={styles.reviewZone}>
                <StarRating
                  value={entry.rating}
                  onChange={(rating) => setRating(movie.id, rating)}
                />
                <textarea
                  className={styles.reviewInput}
                  placeholder="Votre avis sur ce film / cette série..."
                  value={entry.review}
                  onChange={(event) => setReview(movie.id, event.target.value)}
                  rows={3}
                />
              </div>
            ) : (
              <div className={styles.planZone}>
                <label className={styles.planLabel} htmlFor={`plan-${movie.id}`}>
                  Prévoir une séance
                </label>
                <div className={styles.planRow}>
                  <input
                    id={`plan-${movie.id}`}
                    type="date"
                    className={styles.planInput}
                    min={todayISO}
                    value={entry.plannedDate}
                    onChange={(event) => setPlannedDate(movie.id, event.target.value)}
                  />
                  {entry.plannedDate && (
                    <button
                      type="button"
                      className={styles.planClear}
                      aria-label="Retirer cette date du calendrier"
                      onClick={() => setPlannedDate(movie.id, "")}
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
