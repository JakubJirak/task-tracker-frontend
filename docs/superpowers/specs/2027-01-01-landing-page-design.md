# Landing page

## Záměr

Na `/` jsou dnes jen tři tlačítka (Register, Login, Dashboard). Nahradí je jednoduchá
česká landing page, která ukáže, co Task Tracker je: osobní task tracker, který umí
sledovat i celé projekty. Hlavní akce návštěvníka je registrace.

## Přístupy

- **A) Střídavé sekce textu a screenshotů – vybráno.** Aplikace je dobře vidět, každá
  funkce má prostor. Cena: delší stránka a víc screenshotů.
- B) Hero a mřížka karet. Kratší, ale šablonovité a z aplikace je vidět málo.
- C) Přepínač záložek s jedním náhledem. Kompaktní, ale většina lidí záložky neprokliká.

## Obsah stránky

1. **Navbar** (drží se nahoře): „Task Tracker“, odkazy Domů / Funkce / Kontakt,
   vpravo tlačítko „Přihlásit se“. Na mobilu zůstane jen název a přihlášení.
2. **Domů**: motto „Úkoly i celé projekty na jednom místě.“ a pod ním „Task Tracker“
   akcentní barvou, krátká věta, tlačítko „Zaregistrovat se“, screenshot dashboardu.
3. **Funkce**, střídavě text a screenshot:
   - Projekty: podprojekty a úkoly uvnitř projektu
   - Úkoly a události: rozdělené podle toho, kdy na ně dojde
   - Škola a tagy: školní termíny zvlášť, vlastní barevné tagy
4. **Kontakt**: GitHub (`https://github.com/JakubJirak`) a e-mail (`jakub@jirak.dev`).
5. **Footer**: „Jakub Jirák“ s odkazem na `https://jakub.jirak.dev`.

## Rozhodnutí při návrhu

- Zůstává tmavý režim, systémové písmo a stávající komponenta `Button`.
- Akcent je fialová z `--primary` (odstín 283). Pro text se přidá světlejší varianta jen
  pro landing page. Barvy v aplikaci se nemění.
- Texty popisují jen to, co v aplikaci opravdu funguje.
- Odkaz na Dashboard z úvodní stránky zmizí. Přihlášený stav se nezjišťuje: dotaz na
  `/user` by nepřihlášeného návštěvníka kvůli ošetření chyby 401 přesměroval na login.
- Odkazy v navbaru plynule posouvají na sekce; při omezených animacích skočí rovnou.
- `index.html` dostane `lang="cs"`, čitelný titulek a popis.

## Screenshoty

- Backend poběží lokálně s dočasnou SQLite databází mimo repozitář. Databáze z jeho
  `.env` (vzdálená, produkční režim) se nepoužije a `.env` se nemění.
- Demo účet s vymyšlenými českými daty, žádné skutečné údaje.
- Čtyři záběry: dashboard, detail projektu, úkoly, škola. WebP v `src/assets/landing/`,
  s `alt` popisem a pevnými rozměry, obrázky mimo úvod se načítají až při posunu.

## Mimo rozsah

Kontaktní formulář, ceník, reference, světlý režim, angličtina, kalendář a statistiky
(v aplikaci jsou zatím prázdné), změny backendu a zbytku aplikace.

## Ověření

Projekt nemá testy. Projde type-check, lint a build; v prohlížeči se zkontroluje mobil
a desktop, všechny odkazy a ovládání klávesnicí.
