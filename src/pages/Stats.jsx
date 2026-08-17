import { useMemo } from "react";
import { useProgress } from "../context/ProgressContext";
import { ProgressBar } from "../components/ProgressBar/ProgressBar";
import { StarRating } from "../components/StarRating/StarRating";
import { PHASE_LABELS } from "../data/movies";
import { computeStats, formatMinutes } from "../utils/stats";
import styles from "./Stats.module.css";

export default function Stats() {
  const { entries } = useProgress();
  const stats = useMemo(() => computeStats(entries), [entries]);

  const completion =
    stats.totalCount > 0 ? Math.round((stats.watchedCount / stats.totalCount) * 100) : 0;

  return (
    <div className="container">
      <div className={styles.page}>
        <header className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Vos statistiques</h1>
          <p className={styles.pageSubtitle}>
            Un aperçu de votre progression à travers le Marvel Cinematic Universe.
          </p>
        </header>

        <div className={styles.tiles}>
          <div className={styles.tile}>
            <span className={styles.tileLabel}>Films et séries vus</span>
            <span className={styles.tileValue}>
              {stats.watchedCount}
              <span className={styles.tileValueUnit}>/{stats.totalCount}</span>
            </span>
            <span className={styles.tileFoot}>{completion}% de l'univers complet</span>
          </div>

          <div className={styles.tile}>
            <span className={styles.tileLabel}>Note moyenne donnée</span>
            <span className={styles.tileValue}>
              {stats.averageRating ? stats.averageRating.toFixed(1) : "—"}
              <span className={styles.tileValueUnit}>/5</span>
            </span>
            <span className={styles.tileFoot}>
              {stats.averageRating ? "Basée sur vos films notés" : "Aucune note pour l'instant"}
            </span>
          </div>

          <div className={styles.tile}>
            <span className={styles.tileLabel}>Temps déjà visionné</span>
            <span className={styles.tileValue}>{formatMinutes(stats.watchedMinutes)}</span>
            <span className={styles.tileFoot}>Cumul des films et séries vus</span>
          </div>

          <div className={styles.tile}>
            <span className={styles.tileLabel}>Temps restant estimé</span>
            <span className={styles.tileValue}>{formatMinutes(stats.remainingMinutes)}</span>
            <span className={styles.tileFoot}>Avant d'avoir tout rattrapé</span>
          </div>

          <div className={`${styles.tile} ${styles.favoriteTile}`}>
            <span className={styles.tileLabel}>Film préféré</span>
            {stats.favoriteMovie ? (
              <>
                <span className={styles.favoriteTitle}>{stats.favoriteMovie.title}</span>
                <StarRating
                  value={entries[stats.favoriteMovie.id]?.rating ?? 0}
                  readOnly
                  size="sm"
                />
              </>
            ) : (
              <span className={styles.tileFoot}>Notez des films pour en révéler un</span>
            )}
          </div>
        </div>

        <section className={styles.phaseSection}>
          <h2 className={styles.sectionTitle}>Progression par phase</h2>
          <div className={styles.phaseList}>
            {stats.phaseBreakdown.map((stat) => (
              <ProgressBar
                key={stat.phase}
                watched={stat.watched}
                total={stat.total}
                label={PHASE_LABELS[stat.phase]}
                compact
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
