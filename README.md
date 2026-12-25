# Matelor

Prototype e-commerce responsive pour une sélection de mobilier Matelor, construit avec Next.js, React et TypeScript.

## Démarrer

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Vérifier

```bash
npm test
npm run lint
npm run build
npm run test:e2e
```

Les tests Playwright utilisent le canal Chrome installé localement.

## Structure

- `src/data/products.ts` : catalogue limité à deux articles.
- `src/components/atoms/` : éléments UI réutilisables.
- `src/components/molecules/` : cartes produits.
- `src/components/organisms/` : grille et expérience de boutique.
- `src/app/globals.css` : styles et design tokens.
- `tests/e2e/` : vérifications d’acceptation avec Playwright.

Sur mobile, les cartes produits se parcourent horizontalement. Sur ordinateur, elles apparaissent en grille. Les images zooment au survol et l’ajout au panier ouvre un récapitulatif de démonstration.
