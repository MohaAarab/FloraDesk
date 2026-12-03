# 🌱 FloraDesk — Gestion de pépinière

FloraDesk est une application web de gestion d'inventaire destinée aux pépinières. Elle permet de gérer les plantes, de suivre les niveaux de stock, de consulter des indicateurs clés et d'obtenir des conseils d'entretien adaptés aux conditions météorologiques.

Ce projet a été réalisé dans le cadre de la formation Développeur Web et Web Mobile à **YouCode Safi**.

## Fonctionnalités

### Gestion de l'inventaire

- Affichage dynamique des plantes depuis une API REST.
- Ajout de nouvelles plantes.
- Modification des plantes existantes.
- Suppression avec confirmation.
- Persistance des données grâce à JSON Server.
- Badge « Stock critique » pour les plantes dont la quantité est inférieure ou égale à 5.

### Tableau de bord

- Nombre total de références.
- Nombre de références en stock critique.
- Quantité totale des plantes en stock.
- Valeur totale de l'inventaire en dirhams (DH).
- Actualisation automatique des indicateurs après chaque opération CRUD.

### Recherche, filtrage et pagination

- Recherche par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri croissant et décroissant par nom, prix et quantité.
- Combinaison simultanée de la recherche, du filtrage et du tri.
- Pagination dynamique de 12 plantes par page.
- Adaptation automatique de la pagination aux résultats.

### Météo agricole

- Recherche météorologique par ville.
- Géolocalisation des villes via l'API Geocoding d'Open-Meteo.
- Affichage de la température, de la vitesse du vent et des précipitations.
- Conseils d'entretien selon les conditions météorologiques.
- Chargement automatique de la météo de Safi au démarrage.

### Validation et expérience utilisateur

- Validation des formulaires avec des expressions régulières (Regex).
- Validation en temps réel et lors de la soumission.
- Messages d'erreur spécifiques à chaque champ.
- Prise en charge des prix avec un point ou une virgule décimale.
- Indicateurs de chargement.
- Gestion des erreurs avec possibilité de réessayer.
- Messages de confirmation des opérations.
- Gestion des résultats vides.
- Image par défaut pour les plantes sans image.
- Prévention des soumissions multiples.
- Interface responsive et accessible.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure sémantique de l'application |
| Tailwind CSS v4 | Mise en page et design responsive |
| JavaScript ES6+ | Logique métier et manipulation du DOM |
| JSON Server | API REST et persistance des données |
| Open-Meteo API | Données météorologiques |
| Open-Meteo Geocoding | Recherche des coordonnées géographiques |
| Lucide Icons | Icônes de l'interface |
| Node.js & npm | Gestion des dépendances et scripts |
| Git & GitHub | Gestion des versions |
| Jira | Planification et suivi des tâches |

## Installation

### Prérequis

- Node.js
- npm
- Git
- Un serveur HTTP local, comme Live Server

### Cloner le dépôt

```bash
git clone https://github.com/MohaAarab/FloraDesk.git
cd FloraDesk
```

### Installer les dépendances

```bash
npm install
```

## Lancement du projet

### 1. Compiler Tailwind CSS

Dans un premier terminal :

```bash
npm run dev
```

Cette commande permet de compiler automatiquement les styles Tailwind CSS pendant le développement.

Pour générer les styles sans mode surveillance :

```bash
npm run build
```

### 2. Démarrer JSON Server

Dans un deuxième terminal :

```bash
npm run api
```

L'API REST est accessible à l'adresse suivante :

http://localhost:3000/plants

### 3. Lancer l'application

Ouvrir le fichier `index.html` avec Live Server ou un autre serveur HTTP local.

JSON Server doit rester actif pendant l'utilisation de l'application.

## Architecture du projet

```text
FloraDesk/
├── data/
│   └── plants.json
├── dist/
│   └── output.css
├── src/
│   ├── assets/
│   │   ├── imgs/
│   │   └── icons/
│   ├── css/
│   │   └── input.css
│   └── js/
│       ├── main.js
│       ├── state.js
│       ├── inventory.js
│       ├── validation.js
│       ├── filters.js
│       ├── kpis.js
│       ├── weather.js
│       ├── pagination.js
│       ├── ui.js
│       └── storage.js
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

### Organisation des modules JavaScript

| Module | Responsabilité |
|---|---|
| `main.js` | Initialisation, événements et coordination des fonctionnalités |
| `state.js` | Gestion de l'état global de l'application |
| `inventory.js` | Communication avec l'API REST et opérations CRUD |
| `validation.js` | Validation des données du formulaire |
| `filters.js` | Recherche, filtrage et tri des plantes |
| `kpis.js` | Calcul des indicateurs clés |
| `weather.js` | Requêtes météorologiques et conseils d'entretien |
| `pagination.js` | Calcul des pages et extraction des résultats |
| `ui.js` | Manipulation du DOM et affichage dynamique |
| `storage.js` | Module réservé à la gestion du stockage local |

Cette architecture modulaire permet de séparer les responsabilités et facilite la maintenance, la réutilisation et l'évolution du code.

## API REST

L'application utilise JSON Server pour gérer les données de l'inventaire.

**URL de base :**

```text
http://localhost:3000
```

### Endpoints

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/plants` | Récupérer toutes les plantes |
| GET | `/plants/:id` | Récupérer une plante |
| POST | `/plants` | Ajouter une plante |
| PATCH | `/plants/:id` | Modifier une plante |
| DELETE | `/plants/:id` | Supprimer une plante |

### Exemple de données

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 24,
  "price": 15,
  "image": "https://example.com/menthe.jpg"
}
```

Les données sont enregistrées dans le fichier `data/plants.json`.

## API météorologique

FloraDesk utilise deux services d'Open-Meteo :

- **Geocoding API :** conversion du nom d'une ville en coordonnées géographiques.
- **Forecast API :** récupération des conditions météorologiques actuelles.

Aucune clé API n'est nécessaire pour cette utilisation non commerciale.

### Conseils d'entretien

| Condition météorologique | Conseil |
|---|---|
| Température ≥ 30 °C | Augmenter la fréquence d'arrosage |
| Température ≤ 5 °C | Protéger les plantes du froid |
| Vent ≥ 40 km/h | Mettre les plantes fragiles à l'abri |
| Précipitations > 0 mm | Réduire l'arrosage des plantes extérieures |
| Conditions normales | Maintenir un arrosage habituel |

Ces conseils constituent des recommandations générales basées sur les conditions météorologiques.

Documentation officielle :

- [Open-Meteo Weather API](https://open-meteo.com/en/docs)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

## Gestion de l'état

L'application utilise un objet centralisé pour gérer son état :

```js
export const state = {
  plants: [],
  search: "",
  category: "all",
  sort: "name-asc",
  editingId: null,
  city: "Safi",
  currentPage: 1,
  perPage: 12
};
```

La recherche, le filtrage, le tri et la pagination sont effectués côté client sans requêtes supplémentaires à l'API.

Les indicateurs du tableau de bord restent calculés sur l'ensemble de l'inventaire, indépendamment des filtres et de la pagination.

## Design responsive

L'interface est adaptée aux différentes tailles d'écran :

| Appareil | Résolution de référence |
|---|---:|
| Mobile | 375 px |
| Tablette | 768 px |
| Ordinateur | 1440 px |

Le design privilégie une identité visuelle naturelle, une palette de couleurs végétales et une navigation simple.

## Planification et gestion du projet

Le projet est organisé en User Stories et tâches suivies dans Jira.

**Tableau de planification :** [FloraDesk — Jira](https://mohamed-aarab.atlassian.net/browse/FLORA)

### Workflow Git

- `main` : version stable du projet.
- `develop` : branche d'intégration.
- `feature/FLORA-*` : branches dédiées aux fonctionnalités et corrections.

Chaque fonctionnalité est développée sur une branche dédiée, puis intégrée à `develop` à travers une Pull Request.

Les commits suivent la convention Conventional Commits et incluent les références des tickets Jira.

Exemples :

```text
feat: FLORA-4 implement plant creation
feat: FLORA-8 integrate weather API
fix: FLORA-11 improve form validation
feat: FLORA-15 implement inventory pagination
```

## Améliorations futures

- Sauvegarde de la dernière ville sélectionnée avec LocalStorage.
- Exportation de l'inventaire au format CSV.
- Déploiement de l'application et de son API REST.
- Amélioration des statistiques et des conseils agricoles.

## Auteur

**Mohamed Aarab**

Développeur Web et Web Mobile — YouCode Safi.

- planification : [FloraDesk](https://mohamed-aarab.atlassian.net/jira/software/projects/FLORA/boards/34?filter=&groupBy=none&atlOrigin=eyJpIjoiMzQxMTdlNjUxNmZiNDBlMWE3ZDhhZmQ4OTBiMDMwZDkiLCJwIjoiaiJ9)

---

**FloraDesk — Une gestion plus simple pour une pépinière mieux organisée.**

Projet pédagogique — YouCode Maroc, 2026.