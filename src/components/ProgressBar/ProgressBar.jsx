import styles from "./ProgressBar.module.css";

export function ProgressBar({ watched, total, label = "Votre progression", compact = false }) {
  const percent = total > 0 ? Math.round((watched / total) * 100) : 0;

  return (
    <div className={`${styles.wrapper} ${compact ? styles.compact : ""}`}>
      <div className={styles.labelRow}>
        <span className={styles.label}>{label}</span>
        <span className={styles.count}>
          {watched}/{total} vus — {percent}%
        </span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progression : ${label}`}
      >
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
