import { Countdown } from "../Countdown/Countdown";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.eyebrow}>Avant la fin de la Saga du Multivers</p>
        <h1 className={styles.title}>
          Préparez-vous pour <span className={styles.highlight}>Avengers: Doomsday</span>
        </h1>
        <p className={styles.subtitle}>
          Suivez votre progression à travers l'intégralité du Marvel Cinematic Universe,
          notez chaque film et série, et comptez les jours avant le prochain grand
          rassemblement.
        </p>
        <Countdown />
      </div>
    </section>
  );
}
