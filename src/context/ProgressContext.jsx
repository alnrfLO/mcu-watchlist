import { createContext, useCallback, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { TRACKABLE_MOVIES } from "../data/movies";

const STORAGE_KEY = "mcu-doomsday-tracker";
const STORAGE_VERSION = 1;
const EMPTY_ENTRY = { watched: false, rating: 0, review: "", plannedDate: "" };

function isValidIsoDate(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function createDefaultState() {
  return { version: STORAGE_VERSION, entries: {} };
}

function sanitizeEntries(entries) {
  const clean = {};
  if (!entries || typeof entries !== "object") return clean;
  for (const [id, entry] of Object.entries(entries)) {
    if (!entry || typeof entry !== "object") continue;
    clean[id] = {
      watched: Boolean(entry.watched),
      rating: Number.isFinite(entry.rating)
        ? Math.min(5, Math.max(0, Math.round(entry.rating)))
        : 0,
      review: typeof entry.review === "string" ? entry.review : "",
      plannedDate: isValidIsoDate(entry.plannedDate) ? entry.plannedDate : "",
    };
  }
  return clean;
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, setState] = useLocalStorage(STORAGE_KEY, createDefaultState());

  const getEntry = useCallback(
    (id) => (state.entries[id] ? { ...EMPTY_ENTRY, ...state.entries[id] } : EMPTY_ENTRY),
    [state.entries],
  );

  const updateEntry = useCallback(
    (id, patch) => {
      setState((prev) => ({
        ...prev,
        entries: {
          ...prev.entries,
          [id]: { ...EMPTY_ENTRY, ...prev.entries[id], ...patch },
        },
      }));
    },
    [setState],
  );

  const toggleWatched = useCallback(
    (id) => {
      const current = state.entries[id] ?? EMPTY_ENTRY;
      updateEntry(id, { watched: !current.watched });
    },
    [state.entries, updateEntry],
  );

  const setRating = useCallback(
    (id, rating) => updateEntry(id, { rating }),
    [updateEntry],
  );

  const setReview = useCallback(
    (id, review) => updateEntry(id, { review }),
    [updateEntry],
  );

  const setPlannedDate = useCallback(
    (id, plannedDate) => updateEntry(id, { plannedDate }),
    [updateEntry],
  );

  const resetData = useCallback(() => {
    setState(createDefaultState());
  }, [setState]);

  const exportData = useCallback(() => {
    const payload = { ...state, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const dateStr = new Date().toISOString().slice(0, 10);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mcu-doomsday-progression-${dateStr}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [state]);

  const importData = useCallback(
    (raw) => {
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        throw new Error("Ce fichier n'est pas un JSON valide.");
      }
      if (!parsed || typeof parsed !== "object" || typeof parsed.entries !== "object") {
        throw new Error(
          "Le format du fichier ne correspond pas à une sauvegarde MCU Watchlist.",
        );
      }
      setState({
        version: STORAGE_VERSION,
        entries: sanitizeEntries(parsed.entries),
      });
    },
    [setState],
  );

  const watchedCount = useMemo(
    () =>
      TRACKABLE_MOVIES.reduce(
        (count, movie) => count + (state.entries[movie.id]?.watched ? 1 : 0),
        0,
      ),
    [state.entries],
  );

  const value = useMemo(
    () => ({
      entries: state.entries,
      getEntry,
      toggleWatched,
      setRating,
      setReview,
      setPlannedDate,
      resetData,
      exportData,
      importData,
      watchedCount,
      totalCount: TRACKABLE_MOVIES.length,
    }),
    [
      state.entries,
      getEntry,
      toggleWatched,
      setRating,
      setReview,
      setPlannedDate,
      resetData,
      exportData,
      importData,
      watchedCount,
    ],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress doit être utilisé à l'intérieur de <ProgressProvider>.");
  }
  return ctx;
}
