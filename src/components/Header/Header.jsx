import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <NavLink to="/" className={styles.logo}>
          <span className={styles.logoMark}>MCU</span>
          <span className={styles.logoSub}>Watchlist</span>
        </NavLink>
        <nav className={styles.nav} aria-label="Navigation principale">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}
          >
            Accueil
          </NavLink>
          <NavLink
            to="/calendrier"
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}
          >
            Calendrier
          </NavLink>
          <NavLink
            to="/stats"
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}
          >
            Stats
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
