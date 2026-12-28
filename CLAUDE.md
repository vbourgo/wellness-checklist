# CLAUDE.md — Wellness Checklist

Application React + Vite (tinywell) : un site de présentation et l'app, entièrement
gratuite. Pas de backend, pas de routeur, pas de framework CSS : styles inline
sur des variables CSS issues de `src/theme.js`.

## Structure

```
src/
  App.jsx            racine : thème, langue, routes par hash, position de défilement
  config.js          SUPPORT_URL (lien de don ; vide = aucun lien affiché)
  theme.js           tokens chauds (crème, terre cuite) → variables CSS, et les 8 couleurs de piliers (`pillarVars`)
  index.css          fond global, police, survols et animations
  data/program.js    8 piliers × 4 habitudes (en + fr), sources et liens
  data/copy.js       textes d'interface (en/fr) + questions affichées sur les fiches
  data/sleep.js      textes du module sommeil (en + fr) et ses sources
  data/pages.js      contenu Blog / FAQ (en + fr)
  lib/store.js       état + localStorage (clé `tinywell.v2`, reprise de `tinywell.grove.v1`)
  lib/sleep.js       10 questions → chronotype et routine (calcul pur, sans texte)
  lib/useMedia.js    media queries
  screens/           Landing, PillarCarousel, Blog, Faq, SiteChrome (nav + footer), webUi
  app/               TinyApp (coquille), Programme, Pillar, HabitRow, HabitDetail, BreathTimer, Sleep, Settings, ui
  components/        Icons (glyphes Lucide inlinés), PillarArt (8 illustrations SVG), Sunrise (haut de l'accueil), NightArt (module sommeil)
public/fonts/        Onest (woff2, licence OFL), hors appareils Apple
```

Routes (juste le hash) : `` (accueil), `#/blog`, `#/faq`, `#/app/<programme|reglages>`,
puis un numéro de pilier ou un id d'habitude : `#/app/programme/3`, `#/app/programme/w2h2`.
Module « Ma routine idéale pour bien dormir » : `#/app/sommeil` (entrée ou résultat), `#/app/sommeil/1` à `/10` (questions).
Les anciennes adresses (`list`, `tiers`, `settings`) sont redirigées. Une route inconnue
renvoie à l'accueil. `navigate('', 'program')` revient à l'accueil puis scrolle.

## Commandes

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build de prod dans dist/
npm run preview
```

## Conventions

- Seul dépôt **public** du compte GitHub (vbourgo) : ne rien y committer de personnel ou de sensible.
- Garder le projet volontairement simple : pas de dépendances supplémentaires sans demander
  (les icônes Lucide sont inlinées plutôt qu'installées).
- Règles du produit :
  - **aucun calendrier** : ni jour, ni semaine, ni série, ni rappel ;
  - **tout est ouvert** : aucun pilier n'est verrouillé, rien n'est payant ;
  - une coche est **définitive** (« adoptée ») jusqu'à ce qu'on la décoche ;
  - quatre coches valident un pilier ;
  - **pas de liste personnelle** : on part toujours du programme ;
  - le module sommeil donne des heures, jamais un suivi : ni rappel, ni nuit notée ;
  - les piliers sont de même importance : ne pas afficher leur numéro ni suggérer un ordre.
- Les ids `w3h2` signifient pilier 3, habitude 2. Ne pas les renommer : la progression enregistrée s'en sert.
- Ne promettre que ce que l'app fait : pas de faux avis ni de formulaire qui n'envoie rien.
- Sources : ne pas faire dire à une étude plus qu'elle ne dit ; écrire les limites sur la fiche.
- Couleurs : fond crème, jamais de grand aplat blanc ou gris ; actions en terre cuite ; les 8 couleurs viennent des piliers, et le prune (`duskVars`) est réservé au module sommeil.
- Contraste : texte sur fond teinté en `--p-ink`, aplats et coches en `--p-solid`. Texte courant 16 px, jamais moins de 14 px.
