# boutique-react

Mini-boutique en React et TypeScript : catalogue, recherche, filtre et panier.

## Lancer le projet

```bash
npm install
npm run dev
```

## Comparaison des deux ateliers

### 1. Combien de fois fallait-il écrire afficherPanier() ou afficherCatalogue() ?

Dans l'atelier 1, j'écrivais afficherPanier() 3 fois. afficherCatalogue() était appelée 1 fois directement et passée 2 fois à un écouteur d'événement. Dans l'atelier 2, je ne les écris plus : React met la page à jour quand l'état change.

### 2. Quels fichiers sont identiques, et pourquoi ?

types.ts, catalogue.ts, outils.ts et panier.ts sont identiques. Ils contiennent des types, des données et des calculs, sans manipuler la page.

### 3. Un avantage de React et une difficulté

Avantage : l'affichage se met à jour automatiquement quand le panier change.
Difficulté : transmettre les fonctions en props d'un composant à l'autre.