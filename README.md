# Grille d'articles vedette filtrable – Photolab Guadeloupe (réinterprétation)

> **Projet d'étude non officiel – réinterprétation pédagogique.** Aucun achat, paiement ni collecte de données.

Démo en ligne : [À COMPLÉTER : URL GitHub Pages / Netlify]
Dépôt : [À COMPLÉTER : URL du dépôt Git]

## Contexte
Entreprise visée : Photolab Guadeloupe (personnalisation d'objets avec photos), car [À COMPLÉTER : ta vraie raison, 1 phrase].
Section réintégrée : « Nos articles vedette ». Objectif : une grille de cartes plus accessible, plus lisible sur mobile et plus légère, en gardant l'univers coloré de la marque (sans logo ni photos d'origine).

## Ce que j'ai fait
- Intégration mobile first (Grid / Flexbox, variables CSS), testée de 320 à 1280 px sans défilement horizontal.
- Interaction JS natif : filtres Tous / Décoration / Mugs + tri par prix (liste déroulante native), avec annonce du nombre d'articles et du tri (`aria-live`) ; l'ordre du DOM suit l'ordre visuel, menu mobile fermable à la touche Échap avec retour du focus.
- Accessibilité : navigation clavier, `:focus-visible`, skip-link, contrastes AA (min. 4,63:1 mesuré), cibles tactiles de 44 px, liens explicites (nom du produit + « nouvel onglet »), décor masqué aux lecteurs d'écran.
- Performance : polices en `<link>` + `preconnect` (plus de `@import` bloquant), photos libres compressées (30 à 80 Ko), `width`/`height` et `loading="lazy"`, aucun JS externe.
- Score Lighthouse : voir ci-dessous.

## Avant / après
**Section d'origine** : [À COMPLÉTER : capture `docs/avant.png`]
Défauts constatés (à rédiger d'après TA capture, ne pas recopier d'exemple) :
1. [À COMPLÉTER]
2. [À COMPLÉTER]
3. [À COMPLÉTER]

| Mesure | Avant (site d'origine) | Après (ma version) |
|---|---|---|
| Lighthouse Performance | [mesure] | [mesure] |
| Lighthouse Accessibilité | [mesure] | [mesure] |
| Lighthouse Bonnes pratiques | [mesure] | [mesure] |
| Lighthouse SEO | [mesure] | [mesure] |
| Erreurs WAVE | [mesure] | [mesure] |

## Intégrer le composant
Copier le bloc `<section id="vedettes">` de `index.html`, les règles `.featured-section`, `.filter-*`, `.product-*` de `css/style.css` et la partie « filtres » de `js/main.js`.
Variables CSS : `--plum`, `--magenta`, `--cream`, `--ink`, `--muted`. Chaque carte porte `data-category="deco|mug"` et `data-price="34.90"` ; le bouton de filtre correspondant porte `data-filter`, et la liste `#sort` pilote le tri. Aucune dépendance.

## Crédits images
| Fichier | Auteur | Plateforme | Lien |
|---|---|---|---|
| `boule_de_neige.jpg` | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |
| `mug_photo.jpg` | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |
| `photo_mug.jpg` | [À COMPLÉTER] | [À COMPLÉTER] | [À COMPLÉTER] |

## Compétences mobilisées
HTML sémantique, CSS responsive, JavaScript DOM, accessibilité (RGAA / WCAG 2.2 AA), mesure de performance, Git.

## Limites connues et pistes d'amélioration
- Les prix et liens produits viennent du site public de Photolab (relevés à titre d'exemple) : à vérifier si le projet est montré à l'entreprise.
- Images : photos libres, de formats variés et recadrées en CSS (`object-fit: cover`) ; elles ne correspondent pas toujours au modèle exact de l'article.
- Ajouter plus de catégories et de produits (Tirage, Pro) pour que filtre et tri prennent tout leur sens ; synchroniser filtre et tri avec l'URL.

## Structure
`index.html` · `mentions-legales.html` · `css/style.css` · `js/main.js` · `assets/images/` · `docs/`
