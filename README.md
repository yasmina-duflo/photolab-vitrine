# Grille d'articles vedette filtrable – Photolab Guadeloupe (réinterprétation)

> **Projet d'étude non officiel – réinterprétation pédagogique.** Aucun achat, paiement ni collecte de données.

Démo en ligne : https://yasmina-duflo.github.io/photolab-vitrine/
Dépôt : https://github.com/yasmina-duflo/photolab-vitrine

## Contexte
Entreprise visée : Photolab est une entreprise guadeloupéenne spécialisée dans l'impression photo, la création de livres photo, les tirages grand format, les objets personnalisés et les cadeaux personnalisés. J'ai choisi Photolab car l'entreprise m'intéresse : j'ai d'ailleurs postulé chez eux pour une alternance.
Section réintégrée : « Nos articles vedette ». Objectif : une grille de cartes plus accessible, plus lisible sur mobile et plus légère, en gardant l'univers coloré de la marque (sans logo ni photos d'origine).

## Ce que j'ai fait
- Intégration mobile first (Grid / Flexbox, variables CSS), testée de 320 à 1280 px sans défilement horizontal.
- Interaction JS natif : filtres Tous / Décoration / Mugs + tri par prix (liste déroulante native), avec annonce du nombre d'articles et du tri (`aria-live`) ; l'ordre du DOM suit l'ordre visuel ; menu mobile fermable à la touche Échap avec retour du focus.
- Accessibilité : navigation clavier, `:focus-visible`, skip-link, contrastes AA (min. 4,63:1 mesuré), cibles tactiles de 44 px, liens explicites (nom du produit + « nouvel onglet »), décor masqué aux lecteurs d'écran.
- Performance : polices en `<link>` + `preconnect` (plus de `@import` bloquant), images compressées (30 à 80 Ko), `width`/`height` et `loading="lazy"`, aucun JS externe.
- Scores Lighthouse (mobile) : voir le tableau ci-dessous.

## Avant / après
**Section d'origine (site Photolab)**

<img width="1896" height="926" alt="avant" src="https://github.com/user-attachments/assets/895936e2-7a10-403d-82be-70b88a7cd67a" />


**Ma version**

<img width="1897" height="922" alt="après" src="https://github.com/user-attachments/assets/25043729-8961-41c7-bd15-d4f435cc3ccd" />


### Défauts constatés sur la section d'origine
1. **Contenu masqué par le bouton WhatsApp flottant.** Sur mobile, il recouvre le titre « Nos articles vedette » et le bouton « Voir tous les produits ». *Conséquence : des clientes ne voient pas le titre ni le bouton qui mène à la boutique.*
2. **Cartes trop petites et libellés de liens identiques.** Sur mobile, les cartes sont affichées sur 2 colonnes, avec des images minuscules et des boutons « Voir cet article » en petite police sur 2 lignes ; la troisième carte reste seule à gauche. Les trois liens ont le même intitulé, et Lighthouse signale des cibles tactiles trop petites ou trop proches sur la page. *Conséquence : boutons difficiles à toucher, liens peu compréhensibles pour un lecteur d'écran.*
3. **Page lourde et visuels hétérogènes.** Lighthouse signale 99 Kio de JavaScript et 117 Kio de CSS inutilisés, des ressources qui bloquent l'affichage et 181 Kio d'images à optimiser. Les visuels mélangent fonds blancs et gris, avec du texte incrusté dans l'image (« IMPRESSION RECTO/VERSO ») illisible en petit et invisible pour un lecteur d'écran. *Conséquence : un chargement lent et une section peu lisible avant même de voir les produits.*

### Comment je les ai corrigés
1. Aucun élément flottant ne recouvre le contenu.
2. Grille en une colonne sur mobile, boutons et liens de 44 px minimum, chaque lien nomme son produit (« Voir l'article Mug bicolore (nouvel onglet) »).
3. Aucun JavaScript externe, images légères avec dimensions déclarées et chargement différé, visuels homogènes et textes en HTML (pas incrustés dans les images).

### Mesures Lighthouse (mode mobile)

| Mesure | Avant (site d'origine) | Après (ma version) |
|---|---|---|
| Lighthouse Performance | 58 / 100 | 99 / 100 |
| Lighthouse Accessibilité | 92 / 100 | 96 / 100 |
| Lighthouse Bonnes pratiques | 96 / 100 | 100 / 100 |
| Lighthouse SEO | 92 / 100 | 100 / 100 |

*Limite de la comparaison : l'« avant » est mesuré sur la page d'accueil entière du site d'origine, l'« après » sur un composant isolé. Les scores ne sont donc pas strictement comparables : ce qui compte, ce sont les causes corrigées ci-dessus.*

## Intégrer le composant
Copier le bloc `<section id="vedettes">` de `index.html`, les règles `.featured-section`, `.filter-*`, `.product-*` de `css/style.css` et la partie « filtres » de `js/main.js`.
Variables CSS : `--plum`, `--magenta`, `--cream`, `--ink`, `--muted`. Chaque carte porte `data-category="deco|mug"` et `data-price="34.90"` ; le bouton de filtre correspondant porte `data-filter`, et la liste `#sort` pilote le tri. Aucune dépendance.

## Crédits images

| Fichier | Source | Lien |
|---|---|---|
| `boule_de_neige.jpg` |<img width="780" height="537" alt="photoglobe-carrousel6 jpg" src="https://github.com/user-attachments/assets/f3c8917d-08cc-4390-97b2-c5f02ab569e7" /> |(https://www.smartphoto.fr/cadeaux-photo/boule-a-neige)|
| `mug_photo.jpg`  |<img width="736" height="410" alt="mug_photo" src="https://github.com/user-attachments/assets/27561e83-be24-4827-a54d-3c7740850e6e" /> |Image générée par IA (ChatGPT) |
| `photo_mug.jpg` | <img width="612" height="702" alt="slide-1" src="https://github.com/user-attachments/assets/fd778122-c3da-4a8e-946e-e3f8f3aeb82c" /> |(https://www.canvaschamp.co.uk/custom-tea-coffee-mugs) |

## Compétences mobilisées
HTML sémantique, CSS responsive, JavaScript DOM, accessibilité (RGAA / WCAG 2.2 AA), mesure de performance, Git.

## Limites connues et pistes d'amélioration
- Les prix et liens produits viennent du site public de Photolab (relevés à titre d'exemple) : à vérifier si le projet est montré à l'entreprise.
- Les images sont recadrées en CSS (`object-fit: cover`) : elles ne correspondent pas toujours au modèle exact de l'article.
- Ajouter plus de catégories et de produits (Tirage, Pro) pour que filtre et tri prennent tout leur sens ; synchroniser filtre et tri avec l'URL.
- Convertir les images en WebP pour gagner encore en poids.

## Structure
`index.html` · `mentions-legales.html` · `css/style.css` · `js/main.js` · `assets/images/` · `docs/`
