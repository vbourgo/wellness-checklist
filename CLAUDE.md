# CLAUDE.md — Wellness Checklist

Application React + Vite (tinywell) : un site de présentation et l'app, entièrement
gratuite. Pas de backend, pas de routeur, pas de framework CSS : styles inline
sur des variables CSS issues de `src/theme.js`.

## Structure

```
src/
  App.jsx            racine : thème, langue, routes par hash
  config.js          SUPPORT_URL (lien de don ; vide = aucun lien affiché)
  theme.js           tokens « Matin clair » (bleu ciel, soleil) → variables CSS
  index.css          fond global + @font-face auto-hébergés
  data/program.js    8 paliers × 4 habitudes (en + fr), sources et DOI
  data/copy.js       textes d'interface (en/fr) + questions affichées sur les fiches
  data/pages.js      contenu Blog / FAQ (en + fr)
  lib/store.js       état + localStorage (clé `tinywell.v2`, reprise de `tinywell.grove.v1`)
  lib/useMedia.js    media queries
  screens/           Landing, Blog, Faq, SiteChrome (nav + footer), webUi
  app/               TinyApp (coquille), MyList, Tiers, Settings, HabitDetail, HabitRow, BreathTimer, ui
  components/Icons.jsx  glyphes Lucide inlinés
public/fonts/        Onest (woff2, licence OFL)
```

Routes (juste le hash) : `` (accueil), `#/blog`, `#/faq`, `#/app/<list|tiers|settings>`,
puis un numéro de palier ou un id d'habitude : `#/app/tiers/3`, `#/app/list/w2h2`.
Une route inconnue renvoie à l'accueil. `navigate('', 'program')` revient à
l'accueil puis scrolle.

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
  - **tout est ouvert** : aucun palier n'est verrouillé, rien n'est payant ;
  - une coche est **définitive** (« adoptée ») jusqu'à ce qu'on la décoche ;
  - quatre coches valident un palier, sans rien ajouter automatiquement ;
  - retirer une habitude de sa liste ne la décoche pas.
- Les ids `w3h2` signifient palier 3, habitude 2. Ne pas les renommer : la progression enregistrée s'en sert.
- Ne promettre que ce que l'app fait : pas de faux avis ni de formulaire qui n'envoie rien.
- Contraste : le jaune ne sert qu'en aplat, avec du texte foncé. Texte courant 16 px, jamais moins de 14 px.
