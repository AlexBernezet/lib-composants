# @cookies/ui

Librairie de composants **Vue 3 + TypeScript** du site Alexander Pâtisserie (pré-commande de cookies, retrait le weekend).
Package npm indépendant : le site l'installe comme n'importe quelle dépendance.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Planche des composants (`playground/`) sur http://localhost:5174 |
| `npm run build` | Type-check puis build dans `dist/` (ESM, UMD, `.d.ts`, CSS) |
| `npm run build:watch` | Rebuild à chaque modification (pour développer le site en parallèle) |
| `npm test` | Tests unitaires (Vitest + Vue Test Utils) |
| `npm run typecheck` | Vérification TypeScript (`vue-tsc`) |

## Installation

```bash
npm install @cookies/ui
```

Avant la publication, depuis le dossier du site : `npm install ../cookies-ui` (lien local ; lancer `npm run build:watch` ici).
Le site doit alors dédupliquer Vue (`resolve.dedupe: ['vue']` dans sa config Vite), sinon deux copies de Vue sont chargées.

```ts
// main.ts du site
import { createApp } from 'vue'
import CookiesUI from '@cookies/ui'
import '@cookies/ui/style.css'

createApp(App).use(CookiesUI).mount('#app') // enregistrement global, typé
```

Ou import à la carte : `import { CkButton, CkOrderRow } from '@cookies/ui'`.

## Publication

1. Monter la version : `npm version patch|minor|major`.
2. `npm publish` (lance les tests et le build via `prepublishOnly` ; seul `dist/` est publié).

Le scope `@cookies` doit appartenir au compte ou à l'organisation npm qui publie ; sinon, renommer le package.

## Thème — charte « Alexander Pâtisserie »

Les valeurs viennent de la maquette Figma et vivent dans `src/styles/tokens.css`, en variables CSS préfixées `--ck-` :
crème `#fbf5ec`, papier `#fffdf9`, sable `#f3e7d6`, cacao `#3b2418`, caramel `#d9964a`, prix/liens `#8a4b14`, focus `#b8681f`.
Pour ajuster la charte, modifier ces variables, jamais les composants.

### Polices

Fraunces (titres), DM Sans (texte) et DM Mono (code : `CkCodeBlock`, stacks techniques, `CkTextarea variant="code"`). La librairie ne les charge pas : c'est au site de le faire. Recommandé : auto-hébergement avec `@fontsource-variable/fraunces/opsz.css`, `@fontsource-variable/dm-sans/opsz.css` et `@fontsource/dm-mono` (les tokens acceptent les noms « Fraunces Variable » et « DM Sans Variable »). À défaut, Google Fonts :

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap" />
```

## Composants

Mobile d'abord : chaque composant suit les maquettes mobile (390px) et desktop (1440px). Points de rupture : 640px (cartes saveur), 768px (la plupart), 900px (ligne commande), 1024px (grille bento).

### Base

| Composant | Maquette | Usage |
| --- | --- | --- |
| `CkButton` | Bouton | `variant` primary / accent / outline / ghost, `size`, `arrow`, `icon`, `block` (`true` ou `'mobile'`), `collapse` (icône seule en mobile), `loading`, `href` |
| `CkIcon` | — | `name` : arrow-right, check, calendar, calendar-check, pin, phone, info, logout, chevron-down/right, card, cookie, close |
| `CkHeading` | — | `level` (h1–h4) et `size` display / page / section / card, tailles fluides |
| `CkBadge` / `CkStatusBadge` | Badge de statut | tons + `dot` ; `status` pending / ready / collected / cancelled, ou statut libre `tone` + `label` (« Publiée », « Brouillon »…) |
| `CkCard` / `CkModal` | — | carte (`sunken`) ; modale sur `<dialog>` natif |
| `CkContainer` / `CkStack` | — | mise en page |

### Formulaires et sélection

| Composant | Maquette | Usage |
| --- | --- | --- |
| `CkInput` / `CkTextarea` | Champ de formulaire | `v-model`, `label`, `hint`, `error`, `optional` ; compteur `maxlength` + `showCount` (+ `softLimit` : dépassement permis, compteur en erreur) ; `CkTextarea variant="code"` (fond sombre, DM Mono) |
| `CkSelect` | Liste déroulante | `<select>` natif habillé : `v-model`, `options` (`{ value, label, disabled? }`), `placeholder`, mêmes props que `CkInput` |
| `CkCheckbox` / `CkSwitch` | Saveurs en vente | `v-model` booléen ; `CkSwitch spread` |
| `CkQuantityStepper` | Sélecteur de quantité | `v-model` borné, flèches clavier |
| `CkDateTabs` | Onglet date | `v-model` + `DateTabItem[]` ; défile horizontalement en mobile |
| `CkSlotPicker` | Créneau de retrait | `v-model` + `SlotItem[]` (`remaining: 0` = complet) ; 2 colonnes en mobile |
| `CkSegmented` | Durée d'un créneau, filtres | `v-model` + `options` ; radios natifs ; `variant="segmented"` (pilule) ou `"pills"` (filtres) |
| `CkChip` | Puce allergène | `v-model` booléen, bouton `aria-pressed` |

### Site public

| Composant | Maquette | Usage |
| --- | --- | --- |
| `CkLogo` / `CkHeader` / `CkFooter` | Logo, En-tête, Pied de page | mascotte intégrée au bundle (`src/assets/alexander-patisserie-mascotte.webp`, 8 Ko), remplaçable par `src`, ou `mark="code"` (rond caramel à chevrons `</>`) ; pied : `infoLines` + `infoTitle` (alias génériques de `pickupLines` / « Retrait ») ; en-tête : `current` (lien `aria-current`), menu déroulant sous 768px, `tone="dark"` pour l'admin ; pied : adresse dans `<address>`, `links` (pages du site), `bottomLinks` |
| `CkBreadcrumb` | Fil d'Ariane | `items` (`{ label, href? }`), dernier élément `aria-current="page"` |
| `CkFaqItem` | Question FAQ | `<details>` natif : `question`, `answer` ou slot, `open` |
| `CkCheckList` | Hero accueil | « ✓ Paiement au retrait · Sans compte · Fait main » |
| `CkPickupCard` | Hero accueil | carte « Prochain retrait » posée sur la photo |
| `CkWeekBand` | Ouvert seulement le weekend | jours « Lun… » en desktop, « L M M… » en mobile |
| `CkStepCard` | Comment ça marche | verticale en desktop, numéro à gauche en mobile |
| `CkFlavorTile` + `CkFlavorGrid` | Tuile saveur, Les saveurs du moment | bento en desktop (`featured` sur 2 rangées), carrousel à faire glisser en mobile |
| `CkFlavorCard` | Carte saveur + Ligne saveur (mobile) | `v-model:quantity`, `soldOut`, `layout` card / row / responsive (ligne sous 640px, par défaut) |
| `CkStepHeading` | Étapes de commande | pastille numérotée + titre + description |
| `CkInfoBox` | Encarts créneau / adresse | `icon`, `title`, `text` |
| `CkOrderLines` | Lignes de commande | `OrderLine[]` + total calculé |
| `CkOrderSummary` | Votre boîte | lignes, créneau, total, bouton (`@confirm`), état vide |
| `CkStickyBar` | Barre panier mobile | « 6 cookies · 22,00 € — Voir ma boîte », masquée au-delà de 768px |
| `CkTicket` | Confirmation | ticket à perforation ; `--ck-ticket-notch` = couleur du fond derrière |

### Admin

| Composant | Maquette | Usage |
| --- | --- | --- |
| `CkStatCard` | Chiffres clés | label, valeur, indication (masquée en mobile) |
| `CkPrepPanel` | À préparer samedi | jauges ; `collapsible` (`true` ou `'mobile'`), `v-model:open`, `hideEmpty` |
| `CkSlotGroup` | Groupe de créneau | « 10h – 10h30 · 24 / 24 cookies » + lignes |
| `CkOrderRow` | Ligne commande | `v-model:status` ; en mobile : téléphone cliquable, actions pleine largeur |
| `CkNavTabs` | Onglets admin | liens `NavTabItem[]` + `current` (`aria-current`) ; slot `end` (« Voir le site ») |
| `CkCalendarMonth` | Calendrier | `v-model:month` (« AAAA-MM »), `v-model:selected` ; `days` : état par date (`open`, `almost-full`, `full`, `closed`, `muted`) |
| `CkSlotEditRow` | Ligne créneau (édition) | réservés / capacité, jauge, `v-model:open` |
| `CkProductRow` | Ligne produit | photo, prix, `v-model:onSale`, `@edit`, `selected` |

### Site freelance (vitrine, études de cas)

| Composant | Usage |
| --- | --- |
| `CkCodeBlock` | extrait de code, thème « four éteint » : `code`, `language` (ts, js, vue, php, html, css), `filename`, `showTabs` ; tokenizer maison (`tokenize`), retour à la ligne sans débordement |
| `CkBrowserFrame` | capture dans un cadre de navigateur : `src`, `alt`, `url`, `ratio` (16/10), `device` desktop / phone, `loading` ; slot pour remplacer l'image |
| `CkCaseCard` | carte de réalisation : `variant` featured / compact / placeholder, `title`, `href` (toute la carte cliquable, un seul lien), `summary`, `tag`, `stack`, `imageSrc`, `imageAlt`, `url` |
| `CkCtaBand` | bandeau cacao : `title`, `text`, `ctaLabel` + `ctaHref` (bouton caramel), slot `actions`, `rounded` |
| `CkQuote` | citation : `quote`, `author`, `align` center / start |
| `CkFactGrid` | fiche de projet : `items` (`{ label, value, href?, mono? }`) dans un `<dl>` |
| `CkProse` | habille du HTML déjà nettoyé (`html`) ou un slot : titres, listes, liens, citations, code |

### Admin du site freelance

| Composant | Usage |
| --- | --- |
| `CkSidebarNav` | menu latéral cacao : `items` (`{ label, href, count? }`), `current`, `title`, `logoSrc` ou slot `header`, `footerLink` ; au-dessus du contenu en mobile, jamais fixe |
| `CkDataTable` | vrai `<table>` : `columns` (`{ key, label, width?, align?, hideLabel? }`), `rows`, `rowKey`, `caption`, `emptyText` ; slots `#cell-<clé>="{ row, value }"` ; défilement horizontal en mobile |
| `CkFileDrop` | dépôt d'image : `v-model` (`File`, URL existante ou `null`), `accept`, `maxSizeMb`, `ratio`, `label`, `hint` ; événement `error` ; vrai `input type="file"` |
| `CkSerpPreview` | aperçu de résultat de recherche : `title`, `description`, `url`, `fallbackTitle`, `fallbackDescription` ; coupe à 60 / 160 caractères |
| `CkRichTextEditor` | éditeur limité (gras, italique, H3, liste à puces, lien) : `v-model` HTML, `label`, `hint`, `placeholder`, `minHeight`. **Entrée séparée**, voir ci-dessous |

#### Éditeur riche (dépendance optionnelle)

`CkRichTextEditor` repose sur Tiptap, déclaré en dépendance optionnelle : il n'est **pas** dans l'index ni dans le plugin, pour ne pas alourdir les sites qui ne s'en servent pas. Ses styles sont déjà dans `style.css`.

```bash
npm install @tiptap/vue-3 @tiptap/starter-kit @tiptap/pm
```

```ts
import { CkRichTextEditor } from '@cookies/ui/rich-text-editor'
```

## Conventions

- Un dossier par composant : `src/components/CkXxx/{CkXxx.vue, index.ts, CkXxx.spec.ts}`.
- Classes CSS en BEM préfixé `ck-`, styles non scopés mais isolés par le préfixe, couleurs uniquement via tokens.
- Nouveau composant : créer son dossier, lancer `python3 scripts/generate-index.py .` (les composants à dépendance optionnelle, listés dans `SEPARATE_ENTRY`, sont exclus de l'index) (régénère `src/index.ts` : exports, plugin, `GlobalComponents`), ajouter un exemple dans la planche `playground/pages/Composants.vue`.
