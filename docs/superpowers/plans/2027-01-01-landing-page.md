# Landing page – plán

**Cíl:** nahradit `/` landing page podle
[návrhu](../specs/2027-01-01-landing-page-design.md).
**Technologie:** Vue 3, Tailwind 4, vue-router, stávající `Button`. Žádné nové závislosti.

## 1. Screenshoty
- [x] Kopie backendu mimo repozitář, vlastní `.env`, prázdná SQLite, demo data
- [x] `src/assets/landing/{dashboard,project,tasks,school}.webp`, stejné rozměry

## 2. Stránka
- [x] `src/components/landing/LandingNav.vue`, `LandingFeature.vue`
  (props `title`, `text`, `image`, `alt`, `reverse?`), `src/views/HomeView.vue`
- [x] `src/router/index.ts`: `scrollBehavior` (uložená pozice, kotva, jinak nahoru)
- [x] `index.html`: `lang="cs"`, titulek, popis

## 3. Ověření
- [x] type-check, eslint na změněných souborech, `build-only`
- [x] Prohlížeč 360, 768 a 1440 px: žádné vodorovné posouvání, obrázky načtené
- [x] Kotvy neschovají nadpis pod navbar; přímé otevření `/#kontakt` funguje
- [x] Odkazy vedou na správné cíle, fokus z klávesnice je vidět
- [x] Nefunkční API stránku nerozbije ani nepřesměruje na login
