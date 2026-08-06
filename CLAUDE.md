# CLAUDE.md — Wellness Checklist

Application React + Vite (tinywell) : une landing marketing et l'app quotidienne
« Grove ». Pas de backend, pas de routeur, pas de framework CSS — styles inline
sur des variables CSS issues de `src/theme.js`.

## Structure

```
src/
  App.jsx            racine : thème, langue, routes par hash
  theme.js           tokens Grove (sauge sur sable) → variables CSS
  index.css          fond global + @font-face auto-hébergés
  data/program.js    8 semaines × 4 habitudes (en + fr), sources et DOI
  data/copy.js       tous les textes d'interface (en/fr)
  data/pages.js      contenu Tarifs / Blog / FAQ (en + fr)
  lib/store.js       état + persistance localStorage (clé `tinywell.grove.v1`)
  lib/useMedia.js    media queries
  screens/           Landing, Pricing, Blog, Faq, SiteChrome (nav + footer), webUi
  app/               TinyApp (shell), Today, Weeks, Coach, Account, Sheets
  components/Icons.jsx  glyphes Lucide inlinés
public/fonts/        Caprasimo + Figtree (woff2)
```

Routes (pas de routeur, juste le hash) : `` (landing), `#/pricing`, `#/blog`,
`#/faq`, `#/app`. Les ancres de la landing (`#program`, `#science`, `#join`)
restent des ancres : `navigate('', 'program')` revient à l'accueil puis scrolle.

## Commandes

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build de prod dans dist/
npm run preview
```

## Conventions

- Seul dépôt **public** du compte GitHub (vbourgo) : ne rien y committer de personnel ou de sensible.
- Garder le projet volontairement simple — pas de dépendances supplémentaires sans demander
  (les icônes Lucide sont inlinées plutôt qu'installées).
- Trois mécaniques à ne pas casser : l'app ouvre sur **Today**, les huit cercles
  **ne font que se remplir** (jamais de série perdue), et le bilan du soir est le
  point de retour. Les semaines verrouillées restent **lisibles** : seul
  l'enregistrement est payant.
- Contraste : un texte courant sur un aplat d'accent utilise le palier **700**
  comme fond, jamais la couleur de base.
