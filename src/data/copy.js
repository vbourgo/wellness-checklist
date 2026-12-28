// All UI copy, en/fr. Programme content lives in program.js.

const en = {
  code: 'en',
  nav: {
    label: 'Site',
    programme: 'Programme',
    blog: 'Blog',
    faq: 'FAQ',
    start: 'Open the app',
    support: 'Support tinywell',
  },
  hero: {
    l1: 'So small',
    l2: "you can't say no.",
    sub: 'Thirty-two tiny habits in eight pillars. Start wherever you like.',
    cta: 'Open the app',
  },
  stats: [
    { n: '32', label: 'tiny habits, in 8 pillars of 4' },
    { n: '80 years', label: 'of Harvard data on adult life' },
    { n: '43%', label: 'fewer poor mental health days among people who exercise' },
    { n: 'Free', label: 'no account, no card' },
  ],
  carousel: {
    title: 'Eight pillars. No set order.',
    previous: 'Previous pillars',
    next: 'Next pillars',
  },
  footer: 'tinywell is not a medical product and does not replace professional advice.',
  app: {
    back: 'Back to the site',
    nav: 'App sections',
    language: 'Language',
    tabs: { programme: 'Programme', reglages: 'Settings' },
    done: 'Complete',
    count: (n) => `${n} of 4`,
    pillarsDone: (n) => (n === 0 ? 'Eight pillars, all open.' : `${n} of 8 pillars complete.`),
    hint: 'Tick a habit when it has become yours. Four ticks complete a pillar.',
    habit: {
      tick: (h) => `Adopted: ${h}`,
      adopt: 'I have adopted it',
      adopted: 'Adopted',
      undo: 'Untick',
      why: 'Why it works',
      how: 'How to do it',
      source: 'Source',
      breadcrumb: 'Breadcrumb',
    },
    breath: {
      title: 'Breathe with the timer',
      note: 'Four cycles, a little over a minute.',
      start: 'Start',
      stop: 'Stop',
      again: 'Start again',
      cycle: (n) => `Cycle ${n} of 4`,
      in: 'Breathe in',
      hold: 'Hold',
      out: 'Breathe out, slowly',
      done: 'Four cycles done.',
    },
    settings: {
      title: 'Settings',
      progress: 'Your progress',
      adoptedCount: (n) => `${n} of 32 habits adopted.`,
      exportRow: 'Export my progress',
      exportNote: 'CSV file, opens in Excel or Google Sheets',
      exportBtn: 'Download',
      csv: ['Pillar', 'Habit', 'Adopted', 'yes', 'no'],
      reset: 'Start over',
      resetNote: 'Unticks every habit and clears your sleep routine',
      resetBtn: 'Start over',
      resetConfirm: 'Untick every habit and clear your sleep routine? This cannot be undone.',
      support: 'Support tinywell',
      supportNote: 'The app is free. A donation helps keep it that way.',
      supportBtn: 'Make a donation',
      note: 'Your progress is stored in this browser only. Clearing its data erases it.',
    },
  },
};

const fr = {
  code: 'fr',
  nav: {
    label: 'Site',
    programme: 'Programme',
    blog: 'Blog',
    faq: 'FAQ',
    start: "Ouvrir l'app",
    support: 'Soutenir tinywell',
  },
  hero: {
    l1: 'Si petit',
    l2: 'que tu ne peux pas refuser.',
    sub: 'Trente-deux micro-habitudes en huit piliers. Commence où tu veux.',
    cta: "Ouvrir l'app",
  },
  stats: [
    { n: '32', label: 'micro-habitudes, en 8 piliers de 4' },
    { n: '80 ans', label: 'de données de Harvard sur la vie adulte' },
    { n: '43 %', label: "de mauvais jours de santé mentale en moins chez les personnes qui font de l'exercice" },
    { n: 'Gratuit', label: 'sans compte ni carte bancaire' },
  ],
  carousel: {
    title: 'Huit piliers. Aucun ordre imposé.',
    previous: 'Piliers précédents',
    next: 'Piliers suivants',
  },
  footer: 'tinywell n’est pas un produit médical et ne remplace pas l’avis d’un professionnel.',
  app: {
    back: 'Retour au site',
    nav: "Rubriques de l'app",
    language: 'Langue',
    tabs: { programme: 'Programme', reglages: 'Réglages' },
    done: 'Validé',
    count: (n) => `${n} sur 4`,
    pillarsDone: (n) =>
      n === 0 ? 'Huit piliers, tous ouverts.' : n === 1 ? '1 pilier validé sur 8.' : `${n} piliers validés sur 8.`,
    hint: 'Coche une habitude quand elle est devenue la tienne. Quatre coches valident un pilier.',
    habit: {
      tick: (h) => `Adoptée : ${h}`,
      adopt: "Je l'ai adoptée",
      adopted: 'Adoptée',
      undo: 'Décocher',
      why: 'Pourquoi ça marche',
      how: 'Comment faire',
      source: 'Source',
      breadcrumb: "Fil d'Ariane",
    },
    breath: {
      title: 'Respire avec le minuteur',
      note: 'Quatre cycles, un peu plus d’une minute.',
      start: 'Démarrer',
      stop: 'Arrêter',
      again: 'Recommencer',
      cycle: (n) => `Cycle ${n} sur 4`,
      in: 'Inspire',
      hold: 'Retiens',
      out: 'Expire, lentement',
      done: 'Quatre cycles terminés.',
    },
    settings: {
      title: 'Réglages',
      progress: 'Ta progression',
      adoptedCount: (n) => (n < 2 ? `${n} habitude adoptée sur 32.` : `${n} habitudes adoptées sur 32.`),
      exportRow: 'Exporter ma progression',
      exportNote: "Fichier CSV, s'ouvre dans Excel ou Google Sheets",
      exportBtn: 'Télécharger',
      csv: ['Pilier', 'Habitude', 'Adoptée', 'oui', 'non'],
      reset: 'Repartir de zéro',
      resetNote: 'Décoche toutes les habitudes et efface ta routine de sommeil',
      resetBtn: 'Repartir de zéro',
      resetConfirm: 'Décocher toutes les habitudes et effacer ta routine de sommeil ? Cette action est définitive.',
      support: 'Soutenir tinywell',
      supportNote: "L'app est gratuite. Un don aide à ce qu'elle le reste.",
      supportBtn: 'Faire un don',
      note: 'Ta progression est enregistrée dans ce navigateur uniquement. Effacer ses données la supprime.',
    },
  },
};

export const COPY = { en, fr };
export const useCopy = (lang) => COPY[lang] || COPY.en;

// Questions shown on the habit they are about, keyed by habit id.
export const QUESTIONS = {
  "en": {
    "w1h1": {
      "q": "Does it work through a window?",
      "a": "Less well. Outdoor light on an overcast day is still far brighter than a lit room, and glass takes away part of it. If you cannot go out, sit right next to an open window, and stay a little longer when it is grey."
    },
    "w2h4": {
      "q": "Does it have to be 20 minutes?",
      "a": "No. In the study by Paluch et al. (2022), the biggest gap was between people who walked very little and those who walked a bit more. Ten minutes already counts: the duration is a target, not a threshold."
    },
    "w6h2": {
      "q": "How do I start if I hate the cold?",
      "a": "Keep your shower warm and make only the last few seconds cold. In the trial by Buijze et al. (2016), 30 seconds did as well as 90, so there is no need to push yourself. And if you still hate it, choose another habit."
    }
  },
  "fr": {
    "w1h1": {
      "q": "Est-ce que ça marche à travers une fenêtre ?",
      "a": "Moins bien. Dehors, même par temps couvert, la lumière est bien plus intense que dans une pièce éclairée, et le vitrage en retire une partie. Si tu ne peux pas sortir, installe-toi tout près d'une fenêtre ouverte, et reste un peu plus longtemps quand c'est gris."
    },
    "w2h4": {
      "q": "Est-ce que ça doit durer 20 minutes ?",
      "a": "Non. Dans l'étude de Paluch et al. (2022), le plus grand écart se trouvait entre les personnes qui marchaient très peu et celles qui marchaient un peu plus. Dix minutes comptent déjà : la durée est une cible, pas un seuil."
    },
    "w6h2": {
      "q": "Comment commencer si je déteste le froid ?",
      "a": "Garde ta douche chaude et ne passe au froid que les dernières secondes. Dans l'essai de Buijze et al. (2016), 30 secondes faisaient aussi bien que 90 : inutile de te forcer. Et si tu détestes toujours ça, choisis une autre habitude."
    }
  }
};
