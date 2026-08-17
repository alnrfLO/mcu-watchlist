import { PHASE_LABELS, SAGA_LABELS } from "../../data/movies";
import { DEFAULT_FILTERS } from "../../utils/filterSort";
import styles from "./FilterBar.module.css";

const PHASES = [1, 2, 3, 4, 5, 6];
const RATINGS = [1, 2, 3, 4, 5];

export function FilterBar({ filters, onChange }) {
  const update = (patch) => onChange({ ...filters, ...patch });

  const hasActiveFilters =
    filters.search !== DEFAULT_FILTERS.search ||
    filters.status !== DEFAULT_FILTERS.status ||
    filters.saga !== DEFAULT_FILTERS.saga ||
    filters.phase !== DEFAULT_FILTERS.phase ||
    filters.type !== DEFAULT_FILTERS.type ||
    filters.minRating !== DEFAULT_FILTERS.minRating ||
    filters.sortBy !== DEFAULT_FILTERS.sortBy;

  return (
    <div className={styles.bar}>
      <div className={styles.searchRow}>
        <input
          type="search"
          className={styles.search}
          placeholder="Rechercher un titre..."
          value={filters.search}
          onChange={(event) => update({ search: event.target.value })}
          aria-label="Rechercher un film ou une série par titre"
        />

        <div className={styles.orderToggle} role="group" aria-label="Ordre d'affichage">
          <button
            type="button"
            className={filters.orderMode === "release" ? styles.toggleActive : styles.toggleButton}
            onClick={() => update({ orderMode: "release" })}
          >
            Ordre de sortie
          </button>
          <button
            type="button"
            className={filters.orderMode === "chrono" ? styles.toggleActive : styles.toggleButton}
            onClick={() => update({ orderMode: "chrono" })}
          >
            Ordre chronologique
          </button>
        </div>
      </div>

      <div className={styles.filtersRow}>
        <select
          className={styles.select}
          value={filters.status}
          onChange={(event) => update({ status: event.target.value })}
          aria-label="Filtrer par statut"
        >
          <option value="all">Tous les statuts</option>
          <option value="watched">Vus</option>
          <option value="unwatched">Non vus</option>
        </select>

        <select
          className={styles.select}
          value={filters.saga}
          onChange={(event) => update({ saga: event.target.value })}
          aria-label="Filtrer par saga"
        >
          <option value="all">Toutes les sagas</option>
          {Object.entries(SAGA_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <select
          className={styles.select}
          value={filters.phase}
          onChange={(event) => update({ phase: event.target.value })}
          aria-label="Filtrer par phase"
        >
          <option value="all">Toutes les phases</option>
          {PHASES.map((phase) => (
            <option key={phase} value={phase}>
              {PHASE_LABELS[phase]}
            </option>
          ))}
        </select>

        <select
          className={styles.select}
          value={filters.type}
          onChange={(event) => update({ type: event.target.value })}
          aria-label="Filtrer par type"
        >
          <option value="all">Tous les types</option>
          <option value="film">Films</option>
          <option value="serie">Séries</option>
          <option value="special">Spéciaux</option>
        </select>

        <select
          className={styles.select}
          value={filters.minRating}
          onChange={(event) => update({ minRating: Number(event.target.value) })}
          aria-label="Filtrer par note minimale"
        >
          <option value={0}>Toutes les notes</option>
          {RATINGS.map((rating) => (
            <option key={rating} value={rating}>
              {rating}+ étoiles
            </option>
          ))}
        </select>

        <select
          className={styles.select}
          value={filters.sortBy}
          onChange={(event) => update({ sortBy: event.target.value })}
          aria-label="Trier les résultats"
        >
          <option value="order">
            Trier : ordre {filters.orderMode === "chrono" ? "chronologique" : "de sortie"}
          </option>
          <option value="rating">Trier : note</option>
          <option value="title">Trier : titre (A-Z)</option>
          <option value="year">Trier : année</option>
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            className={styles.reset}
            onClick={() => onChange({ ...DEFAULT_FILTERS })}
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>
    </div>
  );
}
