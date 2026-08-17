import { useMemo, useState } from "react";
import { useProgress } from "../context/ProgressContext";
import { DOOMSDAY_DATE, MOVIES } from "../data/movies";
import { MONTH_LABELS, WEEKDAY_LABELS, getMonthMatrix, toISODate } from "../utils/calendar";
import styles from "./Calendar.module.css";

const TODAY = new Date();
const TODAY_ISO = toISODate(TODAY);
const DOOMSDAY_ISO = DOOMSDAY_DATE.slice(0, 10);

export default function CalendarPage() {
  const { entries, setPlannedDate } = useProgress();
  const [cursor, setCursor] = useState(() => new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));

  const moviesByDate = useMemo(() => {
    const map = new Map();
    for (const movie of MOVIES) {
      const date = entries[movie.id]?.plannedDate;
      if (!date) continue;
      if (!map.has(date)) map.set(date, []);
      map.get(date).push(movie);
    }
    return map;
  }, [entries]);

  const unscheduled = useMemo(
    () =>
      MOVIES.filter(
        (movie) => !movie.upcoming && !entries[movie.id]?.watched && !entries[movie.id]?.plannedDate,
      ),
    [entries],
  );

  const cells = useMemo(() => getMonthMatrix(cursor.getFullYear(), cursor.getMonth()), [cursor]);

  const goToMonth = (offset) => {
    setCursor((prev) => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
  };

  return (
    <div className="container">
      <div className={styles.page}>
        <header className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Calendrier de visionnage</h1>
          <p className={styles.pageSubtitle}>
            Planifiez vous-même vos prochaines séances avant Avengers: Doomsday. Choisissez
            une date depuis la fiche de chaque film ou série sur la page d'accueil, elle
            apparaît ici automatiquement.
          </p>
        </header>

        <div className={styles.toolbar}>
          <button
            type="button"
            className={styles.navButton}
            onClick={() => goToMonth(-1)}
            aria-label="Mois précédent"
          >
            ←
          </button>
          <span className={styles.monthLabel}>
            {MONTH_LABELS[cursor.getMonth()]} {cursor.getFullYear()}
          </span>
          <button
            type="button"
            className={styles.navButton}
            onClick={() => goToMonth(1)}
            aria-label="Mois suivant"
          >
            →
          </button>
          <button
            type="button"
            className={styles.todayButton}
            onClick={() => setCursor(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1))}
          >
            Aujourd'hui
          </button>
        </div>

        <div className={styles.weekdays}>
          {WEEKDAY_LABELS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div className={styles.grid}>
          {cells.map((cell) => {
            const iso = toISODate(cell.date);
            const scheduled = moviesByDate.get(iso) ?? [];
            const cellClasses = [
              styles.cell,
              !cell.inMonth && styles.outside,
              iso === TODAY_ISO && styles.today,
              iso === DOOMSDAY_ISO && styles.doomsday,
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <div key={iso} className={cellClasses}>
                <span className={styles.dayNumber}>{cell.day}</span>
                {iso === DOOMSDAY_ISO && <span className={styles.doomsdayTag}>Doomsday</span>}
                <div className={styles.chips}>
                  {scheduled.map((movie) => {
                    const watched = Boolean(entries[movie.id]?.watched);
                    const overdue = !watched && iso < TODAY_ISO;
                    const chipClasses = [
                      styles.chip,
                      watched && styles.chipWatched,
                      overdue && styles.chipOverdue,
                    ]
                      .filter(Boolean)
                      .join(" ");

                    return (
                      <span key={movie.id} className={chipClasses} title={movie.title}>
                        <span className={styles.chipTitle}>{movie.title}</span>
                        <button
                          type="button"
                          className={styles.chipRemove}
                          aria-label={`Retirer ${movie.title} du calendrier`}
                          onClick={() => setPlannedDate(movie.id, "")}
                        >
                          ×
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {unscheduled.length > 0 && (
          <section className={styles.unscheduledSection}>
            <h2 className={styles.sectionTitle}>Pas encore planifiés ({unscheduled.length})</h2>
            <p className={styles.sectionHint}>
              Direction la page d'accueil pour leur choisir une date depuis leur fiche.
            </p>
            <div className={styles.unscheduledList}>
              {unscheduled.map((movie) => (
                <span key={movie.id} className={styles.unscheduledChip}>
                  {movie.title}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
