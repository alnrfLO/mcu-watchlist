# MCU Watchlist — Avant Avengers: Doomsday

Site de fan (non officiel) pour suivre sa progression de visionnage à travers le
Marvel Cinematic Universe avant la sortie d'*Avengers: Doomsday*. Toutes les
données (films vus, notes, avis) sont stockées uniquement dans le navigateur
(`localStorage`) — aucun compte, aucun backend.

## Installation

```bash
npm install
npm run dev
```

Le site est alors disponible sur `http://localhost:5173`.

```bash
npm run build    # build de production dans dist/
npm run preview  # sert le build de production en local
npm run lint      # vérifie le code avec oxlint
```

## Stack technique

- [React](https://react.dev/) + [Vite](https://vite.dev/) (JavaScript, sans TypeScript)
- [react-router-dom](https://reactrouter.com/) pour les 3 pages (`/`, `/calendrier`, `/stats`)
- CSS Modules pour le style, aucune dépendance de design externe
- [`@fontsource/bebas-neue`](https://fontsource.org/) pour la typographie d'affiche, auto-hébergée (aucun appel réseau externe)
- Affiches réelles via l'API [TMDB](https://www.themoviedb.org/) (clé gratuite requise, voir ci-dessous), avec repli sur une affiche générée en CSS (dégradé + initiales) si aucune clé n'est configurée, si un titre n'est pas trouvé, ou hors ligne

## Structure des données

Le catalogue complet (films, séries, spéciaux) vit dans
[`src/data/movies.js`](src/data/movies.js) : environ 54 entrées, chacune avec un
ordre de sortie (`releaseOrder`) et un ordre chronologique interne (`chronoOrder`,
approximatif — la chronologie interne du MCU fait l'objet de débats entre fans sur
certaines séries qui se chevauchent).

*Avengers: Doomsday* apparaît en dernière entrée avec `upcoming: true` : elle est
affichée mais exclue du calcul de progression (pas encore sortie).

La progression de l'utilisateur (vu/pas vu, note, avis) est gérée par
[`src/context/ProgressContext.jsx`](src/context/ProgressContext.jsx) et persistée
dans `localStorage` sous la clé `mcu-doomsday-tracker`.

## Affiches

Chaque fiche essaie, dans l'ordre, jusqu'à trouver une image :

1. **Un fichier local** dans `src/assets/posters/<id>.jpg`, si tu veux forcer une
   affiche précise — convention de nommage complète dans
   [`src/assets/posters/README.md`](src/assets/posters/README.md). Optionnel et
   détecté au démarrage de Vite (redémarrer `npm run dev` après ajout d'un
   fichier), pas par requête réseau — pensé pour ne jamais ralentir le
   chargement des ~54 cartes.
2. **L'API TMDB**, automatique dès qu'une clé est configurée (voir ci-dessous) :
   recherche du film/de la série par titre, récupération de l'affiche officielle,
   mise en cache dans `localStorage` (`mcu-doomsday-tmdb-cache`) pour ne
   l'interroger qu'une seule fois par titre.
3. **L'affiche générée en CSS** (dégradé + initiales), en dernier recours si les
   deux étapes précédentes échouent ou si aucune clé TMDB n'est configurée.

### Configurer la clé TMDB

1. Crée un compte gratuit sur [themoviedb.org](https://www.themoviedb.org/) puis
   demande une clé API (Paramètres → API).
2. Copie le fichier `.env.local.example` en `.env.local` (déjà ignoré par git) et
   colle ta clé :
   ```
   VITE_TMDB_API_KEY=ta_clé_ici
   ```
3. Redémarre `npm run dev` si le serveur tournait déjà.

Sans clé, le site fonctionne normalement avec les affiches générées.

## Calendrier de visionnage

La page **Calendrier** (`/calendrier`) affiche une vue mensuelle sur laquelle
apparaissent les films/séries auxquels tu as attribué une date. On choisit
cette date depuis la fiche de chaque film sur la page d'accueil (section
« Prévoir une séance », visible tant qu'il n'est pas marqué vu) — le calendrier
est une vue en lecture, il ne fait qu'afficher ce qui a été planifié là-bas
(avec un retrait rapide possible directement sur chaque vignette du calendrier).
La date de sortie d'*Avengers: Doomsday* y est mise en évidence si elle tombe
dans le mois affiché.

## Changer la date de sortie d'Avengers: Doomsday

La date du compte à rebours est isolée dans une seule constante, en haut de
[`src/data/movies.js`](src/data/movies.js) :

```js
export const DOOMSDAY_DATE = "2026-12-18T00:00:00";
```

Il suffit de modifier cette valeur si la date officielle change.

## Réinitialisation / export / import

Le pied de page permet d'exporter la progression en JSON, de la réimporter (avec
confirmation si cela écrase des données existantes), et de tout réinitialiser
(avec confirmation).
