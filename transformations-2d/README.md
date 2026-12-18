# Transformations matricielles en 2D

Roméo Duchesne

## Utilisation

Il n'y a rien a installer : ouvrir `index.html` dans un navigateur.

1. Entrer les points du polygone (minimum 3).
2. Choisir une transformation, remplir k ou (a, b) si il faut, et cliquer sur Appliquer.
3. Recommencer pour faire une composition.

"Annuler la dernière" enlève une transformation, "Réinitialiser" revient au polygone original.

## Les matrices

Un point est un vecteur-colonne (x, y, 1). Le 1 en plus permet d'écrire la translation avec une matrice (coordonnées homogènes), donc toutes les matrices sont en 3 x 3.

| Transformation | Ligne 1 | Ligne 2 | Ligne 3 | Résultat |
|---|---|---|---|---|
| Echelle horizontale | k 0 0 | 0 1 0 | 0 0 1 | (kx, y) |
| Echelle verticale | 1 0 0 | 0 k 0 | 0 0 1 | (x, ky) |
| Translation | 1 0 a | 0 1 b | 0 0 1 | (x + a, y + b) |
| Symétrie axe x | 1 0 0 | 0 -1 0 | 0 0 1 | (x, -y) |
| Symétrie axe y | -1 0 0 | 0 1 0 | 0 0 1 | (-x, y) |
| Rotation 90° | 0 -1 0 | 1 0 0 | 0 0 1 | (-y, x) |
| Rotation 180° | -1 0 0 | 0 -1 0 | 0 0 1 | (-x, -y) |
| Rotation 270° | 0 1 0 | -1 0 0 | 0 0 1 | (y, -x) |
| Homothétie | k 0 0 | 0 k 0 | 0 0 1 | (kx, ky) |

Chaque sommet est multiplié par la matrice : P' = M x P

## Composition

Si on aplique T1 puis T2, la matrice est M = T2 x T1. L'ordre est important.

Les exemples sont dans `exemples.md`, et aussi dans les boutons "Exemples" de l'application.

## Fichiers

- `js/matrices.js` : les calculs
- `js/affichage.js` : le dessin du repere
- `js/app.js` : l'interface
