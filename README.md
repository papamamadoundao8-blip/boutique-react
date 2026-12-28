# boutique-react

Mini-boutique en React et TypeScript : catalogue, recherche, filtre par catégorie et panier

## Lancer le projet

```
npm install
npm run dev
```

## Comparaison des deux ateliers

# Appels à afficherPanier() et afficherCatalogue()
Dans l'atelier 1, je les appelais plusieurs fois tandis que dans l'atelier 2 zéro fois :
quand un état change, React réaffiche automatiquement.

# Fichiers identiques
types.ts, catalogue.ts, outils.ts et panier.ts. Ils contiennent seulement
des données et des calculs, sans manipuler la page.

### 3. Un avantage et une difficulté
Avantage : je n'ai plus à mettre la page à jour moi-même.
Difficulté : comprendre useState et le passage des fonctions en props.