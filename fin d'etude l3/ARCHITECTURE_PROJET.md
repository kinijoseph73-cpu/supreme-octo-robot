# Architecture Applicative - ISPA Intelligence Numerique

## Positionnement

L'application est concue comme un systeme d'aide a la decision academique. Le dashboard n'est pas une fin en soi : il sert de point d'entree vers des modules metier actionnables.

## Modules realises

- `index.html` : dashboard global avec KPI, alertes et acces rapides.
- `students.html` : liste des etudiants, recherche et segmentation.
- `students-risk.html` : vue prioritaire des profils critiques et actions rapides.
- `student-detail.html` : fiche individuelle, historique, notes et recommandations.
- `programs.html` : comparaison des filieres.
- `program-detail.html` : detail d'un programme, etudiants associes et cours critiques.
- `analytics.html` : visualisations avancees et lecture executive.
- `departments.html` : comparaison inter-departements.
- `admin.html` : gestion des roles, utilisateurs et pipelines.

## Logique de navigation

- Sidebar commune sur toutes les pages.
- Etat actif de navigation.
- Navigation conditionnelle selon le role selectionne.
- KPI cliquables et passages contextuels vers les pages de detail.
- Conservation des filtres globaux via `localStorage` et query params.

## Choix techniques

- Prototype web statique, facilement presentable et demo-ready.
- Socle mutualise avec `assets/css/app.css` et `assets/js/app.js`.
- Jeu de donnees centralise dans `assets/js/data.js`.
- Visualisations avec Chart.js.

## Equivalence Laravel proposee

```php
Route::get('/dashboard', DashboardController::class);

Route::prefix('students')->group(function () {
    Route::get('/', [StudentController::class, 'index']);
    Route::get('/risk', [StudentController::class, 'risk']);
    Route::get('/{id}', [StudentController::class, 'show']);
});

Route::resource('programs', ProgramController::class);
Route::resource('departments', DepartmentController::class);
Route::get('/analytics', AnalyticsController::class);
Route::get('/admin', AdminController::class);
```

## Message de soutenance

- Le dashboard centralise la surveillance des KPI.
- Chaque indicateur est actionnable.
- Les modules autour couvrent l'analyse, la priorisation et l'action.
- Les filtres persistants garantissent une navigation professionnelle et coherente.
