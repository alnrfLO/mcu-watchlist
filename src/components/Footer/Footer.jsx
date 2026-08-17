import { useRef, useState } from "react";
import { useProgress } from "../../context/ProgressContext";
import { useToast } from "../Toast/ToastContext";
import { ConfirmModal } from "../ConfirmModal/ConfirmModal";
import styles from "./Footer.module.css";

export function Footer() {
  const { exportData, importData, resetData, watchedCount } = useProgress();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const [pendingImportText, setPendingImportText] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    exportData();
    showToast("Progression exportée avec succès.", "success");
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const applyImport = (text) => {
    try {
      importData(text);
      showToast("Progression importée avec succès.", "success");
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (watchedCount > 0) {
        setPendingImportText(reader.result);
      } else {
        applyImport(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleResetConfirmed = () => {
    resetData();
    setConfirmReset(false);
    showToast("Toutes les données ont été réinitialisées.", "success");
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.credits}>
          Site de fan non officiel dédié au Marvel Cinematic Universe. Toutes vos données
          restent stockées uniquement dans ce navigateur.
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.button} onClick={handleExport}>
            Exporter (JSON)
          </button>
          <button type="button" className={styles.button} onClick={handleImportClick}>
            Importer (JSON)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="visually-hidden"
            onChange={handleFileChange}
          />
          <button
            type="button"
            className={`${styles.button} ${styles.dangerButton}`}
            onClick={() => setConfirmReset(true)}
          >
            Réinitialiser
          </button>
        </div>
      </div>

      <ConfirmModal
        open={confirmReset}
        title="Réinitialiser toutes les données ?"
        message="Cette action effacera définitivement votre progression, vos notes et vos avis. Elle est irréversible."
        confirmLabel="Réinitialiser"
        danger
        onConfirm={handleResetConfirmed}
        onCancel={() => setConfirmReset(false)}
      />

      <ConfirmModal
        open={Boolean(pendingImportText)}
        title="Remplacer votre progression actuelle ?"
        message="Un import écrasera votre progression, vos notes et vos avis actuels par le contenu du fichier choisi."
        confirmLabel="Importer"
        danger
        onConfirm={() => {
          applyImport(pendingImportText);
          setPendingImportText(null);
        }}
        onCancel={() => setPendingImportText(null)}
      />
    </footer>
  );
}
