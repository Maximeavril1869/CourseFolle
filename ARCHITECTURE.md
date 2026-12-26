# Architecture de CourseFolle

Application web statique : HTML et JavaScript classique, sans compilation ni bibliothèque.

| Fichier | Rôle | Propre au jeu |
|---|---|---|
| `index.html` | structure, identité visuelle (bloc `<style>`), `APP_VERSION` | en partie |
| `jeu.js` | moteur pur, testable sous Node (`window.Jeu`) | oui |
| `vue.js` | affichage et règles (`window.Vue`) | oui |
| `outils.js` | échappement et attributs de clic | non |
| `noyau.js`, `noyau.css` | accueil, sauvegarde, ordinateurs, en ligne, plateau, mise en page | non |
| `en-ligne.js` | accès à Supabase, copie de Skyjo | non |
| `sw.js` | cache hors ligne ; `VERSION` identique à `APP_VERSION` | nom du cache |

Les fichiers communs sont identiques dans PlisPiquants, Complices, Bataillons, Triplette, CourseFolle, ListeEclair, SuiteMaudite, Couronne, TeteBeche et Glissade : toute correction est à reporter dans les dix dépôts.

## Contrat du moteur

- `newRound(G)` prépare `G.R` ; `attend(G)` donne les sièges qui doivent agir ; `act(G, siège, action)` applique un coup ou renvoie `false` sans rien changer ; `bot(G, siège)` propose un coup ; `winners(G)`.
- `G` est un objet JSON : sièges, options, totaux, manches, `G.R` (manche), `G.mem` (mémoire entre manches). `G.R.phase === 'over'` termine la manche, `G.over` la partie.
- `Vue.rend(contexte)` renvoie les zones HTML ; `data-a` joue une action, `data-s` change la sélection locale, `data-f` envoie un texte.

## Moteur de CourseFolle

G.mem : équipes et coureurs déjà utilisés. R.co : coureurs en course. Phases recrute | aligne | prep | avant | de | over. bouge() et arrete() déclenchent les pouvoirs, avec un plafond d'enchaînements (R.nb) contre les boucles.

Force mesurée sur parties simulées : Niveaux proches : la chance domine (Fort 43 % contre 2 Débutant, hasard 33 %).

## En ligne

Chaque coup est une action rejouable. L'écriture est refusée si la version distante a bougé : l'appareil relit l'état et rejoue ses coups en attente. L'hôte joue les ordinateurs. Les mains cachées sont dans les données partagées : le jeu repose sur la confiance.

## Données locales

`coursefolle_partie_v1`, `coursefolle_prefs_v1`, `coursefolle_online_v1`, et `foyer_session_v1` (connexion commune à tous les jeux).

## Identité visuelle

Mode sombre uniquement. Fond #140F2B, cartes #211A42, texte #F6F1FF, accent #FF7AB8. Haut d'écran : réglage de Plan du jour (zone sûre sur `#app`, 20 px au-dessus du titre).

## Tactile

Pas de zoom au double appui : style et garde dans le `<head>` de chaque page.
