# Affiches (surcharge optionnelle)

Depuis que l'API TMDB est branchée (voir le README principal), ce dossier n'est
plus l'étape principale pour obtenir de vraies affiches — elle sont récupérées
automatiquement. Il reste utile pour **forcer une affiche précise** sur un titre
donné (si le résultat TMDB ne te plaît pas, ou pour un titre introuvable).

## Convention de nommage

Dépose ton image à `src/assets/posters/<id>.jpg` (uniquement ce format et cette
extension). La détection se fait au démarrage de Vite (`import.meta.glob`), pas
par des requêtes réseau à l'affichage : aucun risque de ralentir le chargement
des ~54 cartes, mais **redémarre `npm run dev`** après avoir ajouté un fichier
pour qu'il soit pris en compte (un fichier ajouté pendant que le serveur tourne
n'apparaît qu'au prochain démarrage). Dès qu'un fichier existe pour un `id`
donné, il est utilisé en priorité, avant même TMDB. En son absence, TMDB prend
le relais, puis l'affiche générée en tout dernier recours.

Format recommandé : portrait, ratio ~2:3 (ex. 500×750px), en `.jpg`.

## Liste des 54 fichiers attendus

### Phase 1

| Fichier attendu | Titre | Année | Type |
|---|---|---|---|
| `iron-man.jpg` | Iron Man | 2008 | Film |
| `incredible-hulk.jpg` | L'Incroyable Hulk | 2008 | Film |
| `iron-man-2.jpg` | Iron Man 2 | 2010 | Film |
| `thor.jpg` | Thor | 2011 | Film |
| `captain-america-first-avenger.jpg` | Captain America: First Avenger | 2011 | Film |
| `avengers.jpg` | Avengers | 2012 | Film |

### Phase 2

| Fichier attendu | Titre | Année | Type |
|---|---|---|---|
| `iron-man-3.jpg` | Iron Man 3 | 2013 | Film |
| `thor-dark-world.jpg` | Thor: Le Monde des ténèbres | 2013 | Film |
| `captain-america-winter-soldier.jpg` | Captain America: Le Soldat de l'hiver | 2014 | Film |
| `guardians-of-the-galaxy.jpg` | Les Gardiens de la Galaxie | 2014 | Film |
| `avengers-age-of-ultron.jpg` | Avengers: L'Ère d'Ultron | 2015 | Film |
| `ant-man.jpg` | Ant-Man | 2015 | Film |

### Phase 3

| Fichier attendu | Titre | Année | Type |
|---|---|---|---|
| `captain-america-civil-war.jpg` | Captain America: Civil War | 2016 | Film |
| `doctor-strange.jpg` | Doctor Strange | 2016 | Film |
| `guardians-of-the-galaxy-vol-2.jpg` | Les Gardiens de la Galaxie Vol. 2 | 2017 | Film |
| `spider-man-homecoming.jpg` | Spider-Man: Homecoming | 2017 | Film |
| `thor-ragnarok.jpg` | Thor: Ragnarok | 2017 | Film |
| `black-panther.jpg` | Black Panther | 2018 | Film |
| `avengers-infinity-war.jpg` | Avengers: Infinity War | 2018 | Film |
| `ant-man-and-the-wasp.jpg` | Ant-Man et la Guêpe | 2018 | Film |
| `captain-marvel.jpg` | Captain Marvel | 2019 | Film |
| `avengers-endgame.jpg` | Avengers: Endgame | 2019 | Film |
| `spider-man-far-from-home.jpg` | Spider-Man: Far From Home | 2019 | Film |

### Phase 4

| Fichier attendu | Titre | Année | Type |
|---|---|---|---|
| `wandavision.jpg` | WandaVision | 2021 | Série |
| `falcon-winter-soldier.jpg` | Falcon et le Soldat de l'Hiver | 2021 | Série |
| `loki-s1.jpg` | Loki (Saison 1) | 2021 | Série |
| `black-widow.jpg` | Black Widow | 2021 | Film |
| `what-if-s1.jpg` | What If...? (Saison 1) | 2021 | Série |
| `shang-chi.jpg` | Shang-Chi et la Légende des Dix Anneaux | 2021 | Film |
| `eternals.jpg` | Eternals | 2021 | Film |
| `hawkeye.jpg` | Hawkeye | 2021 | Série |
| `spider-man-no-way-home.jpg` | Spider-Man: No Way Home | 2021 | Film |
| `moon-knight.jpg` | Moon Knight | 2022 | Série |
| `doctor-strange-multiverse-of-madness.jpg` | Doctor Strange in the Multiverse of Madness | 2022 | Film |
| `ms-marvel.jpg` | Ms. Marvel | 2022 | Série |
| `thor-love-and-thunder.jpg` | Thor: Love and Thunder | 2022 | Film |
| `she-hulk.jpg` | She-Hulk: Avocate | 2022 | Série |
| `werewolf-by-night.jpg` | Werewolf by Night | 2022 | Spécial |
| `black-panther-wakanda-forever.jpg` | Black Panther: Wakanda Forever | 2022 | Film |
| `guardians-holiday-special.jpg` | Les Gardiens de la Galaxie: Le Holiday Special | 2022 | Spécial |

### Phase 5

| Fichier attendu | Titre | Année | Type |
|---|---|---|---|
| `ant-man-quantumania.jpg` | Ant-Man et la Guêpe: Quantumania | 2023 | Film |
| `secret-invasion.jpg` | Secret Invasion | 2023 | Série |
| `guardians-of-the-galaxy-vol-3.jpg` | Les Gardiens de la Galaxie Vol. 3 | 2023 | Film |
| `loki-s2.jpg` | Loki (Saison 2) | 2023 | Série |
| `the-marvels.jpg` | The Marvels | 2023 | Film |
| `echo.jpg` | Echo | 2024 | Série |
| `agatha-all-along.jpg` | Agatha All Along | 2024 | Série |
| `daredevil-born-again.jpg` | Daredevil: Born Again | 2025 | Série |
| `captain-america-brave-new-world.jpg` | Captain America: Brave New World | 2025 | Film |
| `thunderbolts.jpg` | Thunderbolts* | 2025 | Film |
| `ironheart.jpg` | Ironheart | 2025 | Série |
| `deadpool-and-wolverine.jpg` | Deadpool & Wolverine | 2024 | Film |

### Phase 6

| Fichier attendu | Titre | Année | Type |
|---|---|---|---|
| `fantastic-four-first-steps.jpg` | Fantastic Four: First Steps | 2025 | Film |
| `avengers-doomsday.jpg` | Avengers: Doomsday | 2026 | Film |
