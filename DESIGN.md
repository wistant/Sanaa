---
version: alpha
name: Sanaa
description: >-
  Application mobile de suivi d'abonnements (Expo, React Native, NativeWind).
  Papier chaud, bleu ndop, une seule touche de menthe. Interface en français, montants en FCFA.
colors:
  primary: "#1B2464"
  on-primary: "#FFFFFF"
  accent: "#00C896"
  accent-ink: "#00785A"
  background: "#F7F5F0"
  foreground: "#0A1128"
  card: "#FFFFFF"
  muted: "#EDEBF2"
  muted-foreground: "rgba(10, 17, 40, 0.65)"
  placeholder: "rgba(10, 17, 40, 0.6)"
  border: "rgba(27, 36, 100, 0.14)"
  subscription: "#BDF2E3"
  success: "#127A52"
  destructive: "#CE2B1E"
typography:
  amount-xl:
    fontFamily: Outfit
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.01em
    fontFeature: '"tnum"'
  headline-lg:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Outfit
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  title:
    fontFamily: Outfit
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
  body-lg:
    fontFamily: Outfit
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.4
  body-md:
    fontFamily: Outfit
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
  label-lg:
    fontFamily: Outfit
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.3
  label-md:
    fontFamily: Outfit
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.3
  caption:
    fontFamily: Outfit
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.35
  amount-md:
    fontFamily: Outfit
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.3
    fontFeature: '"tnum"'
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  xxl: 24px
  xxxl: 32px
  screen-margin: 20px
rounded:
  sm: 8px
  md: 14px
  lg: 16px
  xl: 24px
  full: 9999px
motion:
  state-change:
    duration: 150ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    timingFunction: ease-out
  surface-exit:
    duration: 180ms
    timingFunction: ease-in
components:
  screen:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.foreground}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: 14px
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: 14px
  balance-card:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.amount-xl}"
    rounded: "{rounded.xl}"
    padding: 20px
  subscription-row:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 12px
  subscription-row-expanded:
    backgroundColor: "{colors.subscription}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 12px
  subscription-shape:
    backgroundColor: "{colors.subscription}"
    textColor: "{colors.primary}"
    typography: "{typography.title}"
    size: 38px
  status-paid:
    backgroundColor: "{colors.card}"
    textColor: "{colors.success}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
  status-late:
    backgroundColor: "{colors.card}"
    textColor: "{colors.destructive}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.md}"
    padding: 14px
  input-placeholder:
    backgroundColor: "{colors.card}"
    textColor: "{colors.placeholder}"
    typography: "{typography.body-lg}"
  text-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.muted-foreground}"
    typography: "{typography.caption}"
  card-border:
    backgroundColor: "{colors.border}"
    height: 1px
  surface-muted:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
---

# Sanaa — DESIGN.md

## Overview

Sanaa (swahili : art, artisanat) aide à garder la main sur ses abonnements. L'interface doit donner une
impression de **papier bien tenu** : calme, lisible, fiable, un peu artisanale, jamais froide ni « banque ».

- **Public** : particuliers au Cameroun et en Afrique francophone qui paient plusieurs abonnements, souvent en
  Mobile Money, en FCFA.
- **Intention** : « Tes abonnements, sous contrôle. » (slogan provisoire). Le ton rassure, il ne presse pas.
- **Idée graphique** : chaque abonnement est une **forme découpée** (papier découpé) portant son initiale, à la
  place du logo de la marque tierce.
- **Règle des couleurs 60-30-10** : papier (60 %), bleu ndop (30 %), menthe en accent (10 %). Le bleu vient du
  tissu ndop des Grassfields camerounais. **Ni jaune ni orange** : ce sont les couleurs de MTN MoMo et d'Orange
  Money, dominantes au Cameroun, et l'app ne doit pas leur ressembler.
- **Une seule chose marquée par écran** : les titres (typographie) ou le bouton menthe, pas les deux en
  concurrence.

Sources de vérité : `design/tokens.json` (valeurs de couleurs, synchronisées dans le code par
`scripts/sync-tokens.mjs`) et `design/BRAND.md` (charte détaillée, logo, contrastes mesurés).

## Colors

Les valeurs ci-dessus sont normatives. Contrastes mesurés (WCAG 2) :

| Token | Rôle | Mesure |
| :-- | :-- | :-- |
| `background` `#F7F5F0` | fond de tous les écrans (60 %) | texte `foreground` dessus : 16:1 |
| `card` `#FFFFFF` | cartes, lignes, champs | **1,09:1 avec le fond** : toujours ajouter `border` |
| `primary` `#1B2464` | identité, carte de solde, icône d'app (30 %) | blanc dessus 14,2:1 ; 13:1 sur le papier |
| `accent` `#00C896` | **fond de bouton uniquement** (10 %) | texte `foreground` dessus : 8,6:1 |
| `accent-ink` `#00785A` | texte et icônes menthe sur fond clair | 5,0:1 sur papier, 5,5:1 sur blanc |
| `foreground` `#0A1128` | texte | |
| `muted-foreground` | texte secondaire (encre à 65 %) | 5,7:1 |
| `placeholder` | texte de champ vide (encre à 60 %) | 4,8:1 |
| `success` `#127A52` | « Payé » | 4,9:1 sur papier |
| `destructive` `#CE2B1E` | « En retard » | 4,8:1 sur papier |
| `subscription` `#BDF2E3` | carte d'abonnement dépliée, forme découpée | texte `primary` dessus : 11,4:1 |

Règles qui découlent des mesures :

- La menthe `accent` **ne sert jamais de texte ni de contour sur fond clair** (2:1). Pour un texte ou une icône
  menthe sur clair, utiliser `accent-ink`.
- Le **texte blanc sur menthe est interdit** (1,9:1). Sur le bouton menthe, le texte est `foreground`.
- `success` et `destructive` ne sont **jamais seuls** : toujours une icône (✓ ou !) et le mot (« Payé »,
  « En retard »), pour les personnes daltoniennes.
- Mode sombre : **non défini**. Ne pas en inventer un ; voir « Points ouverts ».

## Typography

<!-- À CONFIRMER : direction A (Outfit seule) retenue par défaut. Si la direction B ou C est choisie, remplacer
les familles de ce bloc et du front matter ; les tailles restent valables. -->

Police unique : **Outfit** (licence OFL). Son « a » à un étage reprend le dessin du logo. Titres en 600, texte en
400, étiquettes en 500.

- **Chiffres** : toujours tabulaires (`fontFeature: "tnum"`) pour que les montants s'alignent en colonne.
- **Montants** : séparateur de milliers = espace insécable fine (U+202F), espace avant « FCFA » : `47 500 FCFA`.
- **Tailles minimales** : texte courant 15 px minimum, rien sous 13 px. La hauteur d'x d'Outfit est basse (0,68,
  mesuré), donc ne pas réduire davantage.
- **Confusion I / l / 1** : mesurée à 0,93 à petite taille. Éviter les identifiants et codes courts en police
  proportionnelle.
- **Le mot « sanaa » du logo n'est jamais composé en police** : c'est un dessin (voir Components).
- React Native ne gère pas les graisses d'une famille variable : charger une police par graisse
  (`Outfit_400Regular`, `Outfit_500Medium`, `Outfit_600SemiBold` via `@expo-google-fonts/outfit`) et choisir la
  police selon la graisse du token.

Usage des niveaux :

| Token | Où |
| :-- | :-- |
| `amount-xl` | le total du mois sur la carte de solde |
| `headline-lg`, `headline-md` | titres d'écran, slogan |
| `title` | initiale dans la forme découpée, titres de carte |
| `body-lg` | champs de saisie |
| `body-md` | texte courant, noms d'abonnements |
| `label-lg` | boutons |
| `label-md` | pastilles de statut, onglets |
| `caption` | dates (« le 12 déc. », « dans 3 jours »), textes d'aide |
| `amount-md` | montants des lignes de liste |

## Layout

<!-- Valeurs issues de la maquette DA, à rapprocher des classes existantes de global.css avant de les imposer. -->

- Échelle de 4 px (`spacing`). Marge d'écran : `screen-margin` (20 px). Unités en dp côté React Native :
  utiliser les nombres sans « px ».
- Un écran = une colonne. La carte de solde ouvre l'écran d'accueil, la liste d'abonnements suit, le bouton
  « Ajouter un abonnement » ferme la liste.
- Entre deux lignes de liste : 9 à 12 px. Dans une ligne : forme découpée, puis nom et date, puis montant aligné
  à droite.
- Le montant ne passe jamais à la ligne ; c'est le nom qui se tronque.

## Elevation & Depth

Interface **plate**, sans ombres portées. La hiérarchie se fait par le ton et la bordure :

- une surface blanche (`card`) sur le papier **doit** avoir la bordure `border` (contraste 1,09:1 sinon) ;
- la carte de solde se détache par son fond `primary`, sans bordure ;
- l'élément sélectionné ou déplié change de fond (`subscription`), il ne gagne pas d'ombre.

## Shapes

Coins arrondis francs, sans excès (`rounded`) : 24 px pour la carte de solde, 16 px pour les lignes, 14 px pour
boutons et champs, 8 px pour les petits éléments, pastille complète pour les statuts.

**Formes découpées** (identité de l'app) : chaque abonnement reçoit une forme de papier découpé avec son initiale
en `primary` sur `subscription`. Quatre gabarits, attribués de façon stable à partir du nom de l'abonnement :
feuille (rayons 50 % / 12 %), feuille inversée, cercle, encoche (4 px / 28 px). Pas de logos de marques tierces.

## Motion & Micro-interaction

<!-- Durées proposées par défaut : aucune animation existante n'a été relevée. -->

Mouvement discret, utilitaire :

- `state-change` : changement d'état d'un bouton, d'une pastille ;
- `surface-enter` / `surface-exit` : ouverture et fermeture d'une carte d'abonnement dépliée, d'une feuille ;
- animer `transform` et `opacity` uniquement ;
- respecter la préférence « réduire les animations » du système (`AccessibilityInfo`) : sans animation, le
  changement est instantané.

## Voice & Content Strategy

- **Langue** : français (l'interface actuelle du dépôt est encore en anglais). Tutoiement, phrases courtes,
  verbes d'action.
- **Ton** : clair, rassurant, concret. Pas de jargon financier, pas d'alarmisme.
- **Boutons** : verbe + objet. « Ajouter un abonnement », « Marquer comme payé ».
- **Statuts** : « Payé ✓ », « En retard ! », toujours le mot avec le symbole.
- **Montants** : `12 500 FCFA` (espace fine entre les milliers, espace avant FCFA). Devise : FCFA.
- **Dates** : « le 12 déc. », « dans 3 jours », « demain ». Pas de format numérique ambigu.
- **États vides, chargement, erreur** : dire ce qui se passe et quoi faire, sans reproche. Exemple d'état vide :
  « Aucun abonnement pour l'instant. Ajoute le premier. »
- **Données de démonstration** : noms génériques (« Streaming vidéo », « Musique », « Forfait internet »). Pas de
  noms ni de logos de marques tierces.

## Components

Les composants ci-dessus sont décrits dans le front matter. Précisions :

- **button-primary** : fond `accent`, texte `foreground`. Un seul bouton primaire par écran. Pas de contour menthe.
- **button-secondary** : fond `card` avec bordure `border`, texte `accent-ink`.
- **balance-card** : fond `primary`, texte blanc, montant en `amount-xl`. Libellé et sous-texte en blanc à
  environ 85 % d'opacité.
- **subscription-row** : fond `card` + bordure `border`. Dépliée : fond `subscription`, texte `primary`.
- **status-paid / status-late** : pastille avec icône et mot (voir Colors).
- **input / input-placeholder** : champ blanc avec bordure ; le texte de remplissage est en `placeholder`.
- **text-secondary** : dates, aides, sous-titres, en `muted-foreground` et `caption`.
- **card-border** : filet de 1 px en `border` (ou bordure de 1 px sur une carte).
- **surface-muted** : fond `muted` pour les zones discrètes (champ désactivé, bandeau). Usage exact à vérifier dans
  le code existant.
- **Pastille d'onglet active** : fond `accent`, icône et texte `foreground`. À vérifier à l'écran.
- **Logo** : fichiers dans `logo/` et `mark/`, jamais redessiné ni recomposé en police. Fond clair :
  `logo/sanaa-logo.svg` ; fond bleu ou sombre : `logo/sanaa-logo-sombre.svg` ; une couleur :
  `-mono-bleu` / `-mono-blanc`. En dessous de ~140 px de large, version `-compact` (sans filet).
  Zone de protection : au moins la largeur d'un fût du « n ». Détail : `design/BRAND.md`.
- **Icônes d'app** : dans `assets/images/` (sources vectorielles dans `app-icons/`). Fond d'icône et de splash :
  `primary`.

## Do's and Don'ts

**À faire**

- Utiliser les tokens (`bg-primary`, `text-foreground`, `text-accent-ink`…), jamais une valeur hexadécimale en dur.
- Bordure sur toute surface blanche posée sur le papier.
- Menthe en fond de bouton, texte encre dessus.
- Icône + mot pour chaque statut.
- Chiffres tabulaires pour tout montant.
- Forme découpée avec initiale pour représenter un abonnement.

**À ne pas faire**

- Pas de jaune ni d'orange dans l'interface.
- Pas de texte, d'icône ou de contour en `accent` (menthe vive) sur fond clair : utiliser `accent-ink`.
- Pas de texte blanc sur menthe.
- Pas d'ombre portée pour créer de la hiérarchie.
- Pas de logos de marques tierces (Spotify, Notion, etc.) dans l'app ni dans les données de démonstration.
- Ne pas redessiner, étirer, pivoter, contourner ni recomposer en police le logo « sanaa ».
- Ne pas inventer un mode sombre ni de nouvelles couleurs sans les ajouter d'abord à `design/tokens.json`.

## Implémentation (Expo, NativeWind)

- Les couleurs vivent dans `design/tokens.json` ; `scripts/sync-tokens.mjs` les reporte dans le code. Modifier
  le fichier de tokens, pas les classes une à une.
- Après une mise à jour du kit : `node scripts/apply-kit.mjs`. Il corrige notamment `home-balance-card` et
  `auth-logo-mark` (`bg-primary`), `auth-button-text` (`text-foreground`) et `auth-secondary-button-text`
  (`text-accent-ink`).
- Les couleurs de catégories de démonstration sont dans `categoryColors` de `tokens.json` (voir « Points
  ouverts »).
- Avant d'ajouter un écran, relire Colors, Elevation & Depth et Do's and Don'ts.

## Points ouverts

À ne pas deviner. À décider ou vérifier avec le propriétaire du projet :

1. **Typographie** : direction A (Outfit) en attente de confirmation. Alternatives étudiées : B (Young Serif pour
   les titres + Fira Sans), C (Archivo + DM Mono pour les montants).
2. **Couleurs de catégories** : `categoryColors` contient encore d'anciennes valeurs, dont `#f5c542` (jaune) et
   `#ff6b6b` (rouge-orangé), qui contredisent la règle « ni jaune ni orange ». À redéfinir.
3. **Mode sombre** : non défini.
4. **Tests sur appareil** : icônes (29 px iOS, thème Android), pastille d'onglet active, contraste en plein soleil.
5. **Valeurs de mise en page et de mouvement** : proposées d'après la maquette, à rapprocher du code existant.
6. **Traduction** : interface à passer en français, montants en FCFA.
