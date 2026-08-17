import { useCountdown } from "../../hooks/useCountdown";
import { DOOMSDAY_DATE } from "../../data/movies";
import styles from "./Countdown.module.css";

const UNITS = [
  { key: "days", label: "Jours" },
  { key: "hours", label: "Heures" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Secondes" },
];

export function Countdown() {
  const timeLeft = useCountdown(DOOMSDAY_DATE);

  if (timeLeft.isPast) {
    return (
      <p className={styles.released}>
        Avengers: Doomsday est sorti — bon visionnage !
      </p>
    );
  }

  return (
    <div className={styles.countdown} role="timer" aria-live="off">
      {UNITS.map((unit) => (
        <div key={unit.key} className={styles.unit}>
          <span className={styles.value}>
            {String(timeLeft[unit.key]).padStart(2, "0")}
          </span>
          <span className={styles.label}>{unit.label}</span>
        </div>
      ))}
    </div>
  );
}
