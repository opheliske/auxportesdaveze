# Aux Portes d'Avèze — Site web

Prototype statique complet (sans backend). Deux fichiers HTML autonomes, zéro dépendance npm.

## Ouvrir le projet

Double-cliquer sur `index.html` **ou** servir localement pour éviter les restrictions CORS sur les fonts :

```bash
# Python (si installé)
cd auxportesdaveze && python3 -m http.server 8080
# → http://localhost:8080
```

## Fichiers

| Fichier | Rôle |
|---------|------|
| `index.html` | Site public — vitrine + formulaire de réservation |
| `admin.html` | Console de gestion privée (login requis) |

## Login démo (admin.html)

| Champ | Valeur |
|-------|--------|
| Identifiant | `florence` |
| Mot de passe | `aveze` |

La session persiste dans `sessionStorage` (fermeture de l'onglet = déconnexion automatique).

## Communication index ↔ admin

Les demandes soumises via le formulaire public sont stockées dans `localStorage` sous la clé `apa_reservations`. La console admin les lit directement. Toutes les données vivent dans le navigateur :

| Clé localStorage | Contenu |
|-----------------|---------|
| `apa_reservations` | Tableau des demandes de réservation |
| `apa_blocked` | Dates bloquées par chambre |
| `apa_pricing` | Tarifs weekday / weekend par chambre |
| `apa_seasons` | Saisons & coefficients |
| `apa_options` | Options & suppléments |
| `apa_rules` | Règles de séjour (min nuits, horaires…) |
| `apa_seeded` | Flag : données de démo déjà injectées |

## Données de démo

Au premier chargement de `admin.html`, 5 demandes de démo (mix de statuts) et 1 date bloquée sont injectées automatiquement. Pour réinitialiser :

```javascript
// Dans la console DevTools
localStorage.clear()
```

## Préparer la migration backend

Toutes les lectures/écritures passent par les fonctions `loadX()` / `saveX()` dans `admin.html`. Pour basculer sur une API REST (Supabase, Node…), remplacer leur corps par des `fetch('/api/...')` sans toucher au reste du code.

## Évolutions prévues

- Authentification réelle (Supabase Auth)
- Notifications email client + hôtesse
- Synchro iCal (Booking / Airbnb)
- Acompte en ligne (Stripe)
