import { useMemo, useState } from "react";
import { Hero } from "../components/Hero/Hero";
import { ProgressBar } from "../components/ProgressBar/ProgressBar";
import { FilterBar } from "../components/FilterBar/FilterBar";
import { MovieCard } from "../components/MovieCard/MovieCard";
import { useProgress } from "../context/ProgressContext";
import { MOVIES, PHASE_LABELS, SAGA_LABELS } from "../data/movies";
import { DEFAULT_FILTERS, filterAndSortMovies, groupByPhase } from "../utils/filterSort";
import styles from "./Home.module.css";

export default function Home() {
  const { entries, watchedCount, totalCount } = useProgress();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const results = useMemo(
    () => filterAndSortMovies(MOVIES, entries, filters),
    [entries, filters],
  );

  const showGroups = filters.orderMode === "release" && filters.sortBy === "order";
  const groups = useMemo(
    () => (showGroups ? groupByPhase(results) : null),
    [showGroups, results],
  );

  return (
    <>
      <Hero />
      <div className="container">
        <ProgressBar watched={watchedCount} total={totalCount} />
        <FilterBar filters={filters} onChange={setFilters} />

        {results.length === 0 && (
          <p className={styles.empty}>Aucun film ou série ne correspond à ces critères.</p>
        )}

        {results.length > 0 && groups && (
          <div className={styles.groups}>
            {groups.map(({ phase, items }) => (
              <section key={phase} className={styles.group}>
                <h2 className={styles.groupTitle}>
                  {PHASE_LABELS[phase]}
                  <span className={styles.groupSaga}>{SAGA_LABELS[items[0].saga]}</span>
                </h2>
                <div className={styles.grid}>
                  {items.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {results.length > 0 && !groups && (
          <div className={styles.flatWrapper}>
            <div className={styles.grid}>
              {results.map((movie, index) => (
                <MovieCard key={movie.id} movie={movie} orderIndex={index + 1} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
