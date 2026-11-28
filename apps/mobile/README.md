# NOM_DU_PROJET

Application mobile de suivi d'abonnements (React Native, Expo, NativeWind, Clerk, PostHog).

## Démarrage

```bash
npm install
cp .env.example .env   # EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY, POSTHOG_PROJECT_TOKEN, POSTHOG_HOST
npx expo start
```

## Rebrand en une commande

```bash
npm run rebrand -- "Mon Nom" --bundle com.moi.monnom --tagline "Ma phrase"
```

Met à jour `design/brand.json` (lu par `app.config.js` et `constants/brand.ts`) et le nom du package.

## Direction artistique

- Couleurs : `design/tokens.json`, puis `npm run tokens` pour régénérer le bloc `@theme` de `global.css`.
- Brief et inventaire des assets à remplacer : `design/DA-BRIEF.md`.

Origine du code : voir `NOTICE.md`.
