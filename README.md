# CourseFolle

Un dé, une piste, et des pouvoirs qui ne respectent rien.

Application web (PWA) pour iPhone et iPad : quatre courses au dé, 36 coureurs à pouvoir. Mécanique inspirée de Athlètes de Compète / Magical Athlete (CMYK, Iello) ; nom, textes et visuels originaux, projet sans lien avec l'éditeur.

## Modes

- **Contre l'ordinateur**, trois niveaux.
- **En ligne** : deux humains, chacun sur son appareil, avec un code à 4 lettres et le même compte que les autres jeux.
- **Plateau** : un iPad affiche la partie sans y jouer.

## Écarts avec le jeu d'origine

- Coureurs renommés, pouvoirs repris de descriptions publiées.
- Piste de 30 cases et cases spéciales de la piste sauvage fixées ici : non publiées dans les sources trouvées.
- Le duel et le suivi du Rémora sont automatiques ; un seul duel par tour.
- La variante à 3 joueurs avec deux coureurs chacun n'est pas faite.

## Installer

Ouvrir l'adresse GitHub Pages dans Safari, puis Partager → « Sur l'écran d'accueil ». Fonctionne ensuite hors ligne.

## Tests

```
node --test tests/moteur.test.js
python3 tests/e2e/solo.py
python3 tests/e2e/en_ligne.py
```

Voir `ARCHITECTURE.md` et `CARNET_DE_BORD.md`.

## Licence

Tous droits réservés © Maximeavril1869. Code publié pour consultation uniquement. Voir `LICENSE`.
