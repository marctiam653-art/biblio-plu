# Tests et résultats

## Tests automatisés

- Unitaires (Vitest) : `npm run test:unit -- --run` → [4] tests réussis (BookCard, favoris, formulaire de contact).
- Responsive (Playwright) : `npx playwright test --project=chromium` → 3 tests réussis.

## Résultats des tests d'adaptation

| Page | Taille d'écran | Résultat | Correctif |
|---|---|---|---|
| Accueil | 375 px (mobile) | [OK / problème constaté] | [correctif appliqué, ou « aucun »] |
| Accueil | 768 px (tablette) | | |
| Accueil | 1440 px (desktop) | | |
| Catalogue | 375 px | | |
| Fiche livre + modale | 375 px | | |
| Contact | 375 px | | |

## Améliorations mobiles proposées

1. [Proposition 1, d'après vos observations]
2. [Proposition 2]