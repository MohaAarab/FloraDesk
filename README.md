# 🌱 FloraDesk — Gestion de pépinière

## Présentation

FloraDesk est une application web de gestion d'inventaire destinée aux pépinières. Elle permet de centraliser la gestion des plantes, de surveiller les niveaux de stock et d'adapter leur entretien aux conditions météorologiques.

Ce projet a été réalisé dans le cadre de la formation **Développeur Web et Web Mobile à YouCode Safi**.

## Objectifs

- Digitaliser la gestion quotidienne d'une pépinière.
- Simplifier le suivi des stocks et anticiper les ruptures.
- Faciliter la consultation et la modification de l'inventaire.
- Adapter l'entretien des plantes aux conditions météorologiques.

## Fonctionnalités

### Gestion de l'inventaire

- Chargement initial des données depuis un fichier JSON local.
- CRUD complet : ajout, consultation, modification et suppression.
- Manipulation des données en mémoire.
- Sauvegarde automatique avec localStorage.
- Alerte visuelle lorsque le stock est inférieur ou égal à 5 unités.

### Tableau de bord

- Nombre total de références.
- Nombre de références en stock critique.
- Quantité totale en stock.
- Valeur financière de l'inventaire en DH.
- Actualisation dynamique des indicateurs.

### Recherche et navigation

- Recherche par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri par nom, prix et quantité.
- Pagination dynamique.

### Météo agricole

- Consultation des conditions météorologiques par ville.
- Affichage de la température, du vent et des précipitations.
- Conseils d'entretien adaptés aux conditions météorologiques.
- Sauvegarde de la dernière ville sélectionnée.

### Expérience utilisateur

- Interface responsive et accessible.
- Validation des formulaires en temps réel avec Regex.
- Gestion des états de chargement, d'erreur et des résultats vides.
- Confirmation des opérations sensibles.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure sémantique |
| Tailwind CSS v4 | Design responsive |
| JavaScript ES6+ | Logique métier et manipulation du DOM |
| JSON | Source initiale des données |
| Fetch API | Chargement des données et consommation d'API |
| LocalStorage | Persistance des données |
| Open-Meteo API | Données météorologiques |
| Lucide Icons | Iconographie |
| Git & GitHub | Gestion des versions |
| Jira | Planification et suivi du projet |

## Architecture

L'application repose sur une architecture JavaScript modulaire séparant les responsabilités : gestion de l'état, opérations CRUD, validation, filtrage, pagination, calcul des indicateurs, stockage local et manipulation du DOM.

Les données initiales sont récupérées de manière asynchrone depuis `plants.json`, puis manipulées directement en mémoire. Les modifications sont conservées dans localStorage.

## Concepts techniques

- Manipulation du DOM et gestion des événements.
- Manipulation des tableaux et objets JavaScript.
- Méthodes `map()`, `filter()`, `reduce()`, `find()` et `sort()`.
- Programmation asynchrone avec `async/await`.
- Gestion des erreurs avec `try/catch`.
- Expressions régulières (Regex).
- Modules JavaScript ES6.
- Consommation d'API externes.

## Gestion du projet

Le développement suit une approche Agile avec une organisation en User Stories, un suivi des tâches sur Jira et un workflow Git basé sur des branches dédiées et des commits conventionnels.

**Planification :** [FloraDesk — Jira](https://mohamed-aarab.atlassian.net/jira/software/projects/FLORA/boards/34)

## Auteur

**Mohamed Aarab**  
Développeur Web et Web Mobile — YouCode Safi.

[GitHub](https://github.com/MohaAarab)

---

**FloraDesk — Une gestion plus simple pour une pépinière mieux organisée.**

Projet pédagogique — YouCode Maroc, 2026.