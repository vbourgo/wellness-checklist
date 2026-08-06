// All UI copy, en/fr. Programme content lives in program.js.

const en = {
  code: 'en',
  nav: {
    programme: 'The programme',
    science: 'The science',
    blog: 'Blog',
    pricing: 'Pricing',
    faq: 'FAQ',
    start: 'Start free',
  },
  hero: {
    l1: 'So small',
    l2: "you can't say no.",
    sub: 'Eight weeks of tiny, science-backed habits — one at a time, never more than a few minutes each. Every habit here comes from peer-reviewed work at Harvard, Berkeley, Stanford and MGH, and every source is printed next to it.',
    cta: 'Start Week 1 — free',
    ctaAlt: 'See all eight weeks',
  },
  stats: [
    { n: '80', label: 'Years of Harvard adult development data' },
    { n: '43%', label: 'Fewer bad mental health days' },
    { n: '32', label: 'Tiny habits, four a week' },
    { n: '8', label: 'Weeks to measurable change' },
  ],
  programme: {
    kicker: 'The programme',
    h2: 'Two weeks open. Six waiting behind one tap.',
    sub: 'Every week is one job and four habits. Open any card to read the science and the habits inside it — weeks one and two you can start today, the rest unlock together.',
    habits: '4 habits',
    weekLabel: (n) => `Week ${n}`,
    free: 'Free',
    pro: 'Pro',
    sci: 'Sci',
    start: 'Start this week — free',
    unlock: (n) => `Unlock Week ${n}`,
    unlockBody:
      'The four habits, the how-to notes and the sources — with the other five locked weeks, from €7.99 a month.',
    trial: 'Start the 7-day free trial',
  },
  mechanics: [
    {
      h: 'One thing, then the next',
      p: 'The app opens on today, never on the library. Only the habit you have not done yet looks urgent.',
    },
    {
      h: 'Nothing you can lose',
      p: 'Eight circles, one per week, and they only ever fill. No streak to break and no guilt screen after a bad night.',
    },
    {
      h: 'Every habit shows its paper',
      p: 'Tap any one of the thirty-two for the mechanism in plain language and a link to the study it came from.',
    },
  ],
  science: {
    kicker: 'The science',
    h2: 'Every habit carries its receipt',
    p: 'Tap any habit and you get the mechanism in plain language, then the paper it came from, with a working link. Nothing here is a wellness maxim someone made up on a retreat.',
    sourcesLabel: 'A few of the sources',
  },
  quotes: [
    ['“Week three made me write a letter to my father. We talked for two hours. I did not expect a habit app to do that.”', '— Marie L., week six'],
    ['“I have tried every habit app there is. This is the only one where knowing the science changes how the habit feels.”', '— Thomas R., week eight'],
    ['“Missing a Friday used to end the whole thing for me. Here it just quietly did not matter.”', '— Anaïs P., week five'],
    ['“I recommend it to patients. The citations are real, and they are the right ones.”', '— Dr Camille D., Bordeaux'],
  ],
  appSection: {
    kicker: 'Try it now',
    h2: 'This is the actual app. Tap anything.',
    p: 'Nothing below is a picture. Check habits off, run the breathing timer, write your three good things — it saves on this device, so tomorrow it greets you like a returning user.',
    open: 'Open the app',
    fullscreen: 'Open full screen',
  },
  join: {
    h3: 'Weeks one and two are free, forever',
    p: 'No card to start. Pro is €7.99 a month for the remaining six weeks, the Science Coach and the Monday brief — and every week stays readable either way.',
    placeholder: 'you@example.com',
    cta: 'Start free',
    thanks: 'Thank you — check your inbox.',
  },
  footer: 'tinywell — science-backed tiny habits. Your record stays on this device.',
  app: {
    back: 'Back to the site',
    day: (n) => `Day ${n}`,
    tabs: { today: 'Today', weeks: 'Weeks', coach: 'Coach', you: 'You' },
    today: {
      kicker: (n, theme) => `Week ${n} · ${theme}`,
      headline: (left, total) => {
        if (left === 0) return 'Everything for today is done.';
        if (left === 1) return 'One small thing left today.';
        if (left === total) return `${['', 'One', 'Two', 'Three', 'Four', 'Five'][total] || total} small things today. Start anywhere.`;
        return `${['', 'One', 'Two', 'Three', 'Four', 'Five'][left] || left} small things left today.`;
      },
      circlesNote: (full) =>
        full === 0
          ? 'Eight weeks, eight circles. They only ever fill.'
          : `${full} of eight circles full. They only ever fill.`,
      carried: (n) => `Carried from Week ${n}`,
      start: 'Start · 2 min',
      markDone: 'Mark it done',
      scienceBtn: 'The science',
      doneLabel: 'done',
      eveningKicker: 'This evening · 21:30',
      eveningKickerDone: 'Recorded',
      eveningTitle: 'Three good things, before the light goes off.',
      eveningTitleDone: (n) => `Day ${n} is written down.`,
      eveningBody:
        'Five minutes with a pen — the most replicated exercise in the whole programme.',
      eveningBodyDone: 'Saved to your record.',
      eveningCta: 'Write them now',
      eveningCtaDone: 'Edit tonight’s entry',
      nudge: 'Remind me at 21:30',
      nudgeSet: 'Nudge set ✓',
      sevenLabel: 'Your last seven days',
      sevenNote: 'Partial days are fine — habit formation survives missed days (Lally, 2010).',
    },
    weeks: {
      title: 'Eight weeks',
      notePro: 'All eight are yours. Tap any week to open it.',
      noteFree: 'Every week is readable. Weeks 3–8 need Pro before you can record them.',
      full: (n) => `Week ${n} · full`,
      here: (n) => `Week ${n} · you are here`,
      lockedSub: (n) => `Week ${n} · readable, Pro to record`,
      plain: (n) => `Week ${n}`,
    },
    coach: {
      title: 'Science Coach',
      notePro: 'Answers cite the study they come from.',
      noteFree: 'A Pro feature — the questions below show what it does.',
      welcome: 'Ask me anything about the programme or the research behind it.',
    },
    you: {
      name: 'You',
      planFree: 'Free · weeks 1 and 2',
      planPro: 'Pro · all eight weeks',
      planShortFree: 'Free',
      planShortPro: 'Pro · €7.99/mo',
      daysIn: 'days in',
      kept: 'kept',
      circles: 'circles full',
      stackTitle: 'Your habit stack',
      stackSub: 'The five you keep once the eight weeks are over.',
      stackEmptyPro: 'Free — fills in Week 3',
      stackEmptyFree: 'Locked — Pro fills this one',
      daily: 'daily',
      nightly: 'nightly',
      cuesTitle: 'Cues',
      cues: {
        morning: ['Morning nudge', '07:00 · one line, never a badge count'],
        evening: ['Evening check-in', '21:30 · the one that brings people back'],
        brief: ['Monday science brief', 'by email'],
      },
      plan: 'Plan & billing',
      language: 'Language',
      languageValue: 'English',
      exportRow: 'Export my record',
      reset: 'Reset my record',
      resetConfirm: 'Erase every completion stored on this device?',
      note: 'No streak is ever lost here, and nothing you skip is counted against you.',
    },
    sheets: {
      close: 'Close',
      breath: {
        cycle: (n) => `Cycle ${n} of 4`,
        in: 'Breathe in',
        hold: 'Hold',
        out: 'Out, slowly',
        note: 'Let the count do the work. Nothing to get right.',
        stop: 'Stop',
      },
      evening: {
        title: 'Three good things',
        sub: 'Specific beats grand. “The second coffee” counts.',
        placeholders: ['One thing that went right', 'One person', 'One small pleasure'],
        save: 'Save the day',
        later: 'Not now',
      },
      sci: {
        kicker: 'Why it works',
        howTo: 'How to do it',
        got: 'Got it',
      },
      week: {
        lockTitle: 'Reading is free. Ticking is Pro.',
        lockBody:
          'Every habit and every source in all eight weeks stays open. Pro is what lets you record them.',
        lockCta: 'Fill all eight circles',
      },
      paywall: {
        kicker: 'Pro',
        title: 'Seven days, then €7.99 a month.',
        body: 'All eight weeks recordable, the Science Coach, and the Monday brief. Cancel in two taps.',
        start: 'Start the trial',
        later: 'Later',
        backToFree: 'Back to Free (demo)',
      },
    },
  },
};

const fr = {
  code: 'fr',
  nav: {
    programme: 'Le programme',
    science: 'La science',
    blog: 'Blog',
    pricing: 'Tarifs',
    faq: 'FAQ',
    start: 'Commencer',
  },
  hero: {
    l1: 'Si petit',
    l2: 'que tu ne peux pas refuser.',
    sub: "Huit semaines de micro-habitudes fondées sur la science — une à la fois, jamais plus de quelques minutes. Chaque habitude vient de travaux évalués par les pairs à Harvard, Berkeley, Stanford et au MGH, et chaque source est indiquée à côté.",
    cta: 'Commencer la semaine 1 — gratuit',
    ctaAlt: 'Voir les huit semaines',
  },
  stats: [
    { n: '80', label: "Ans de données Harvard sur l'âge adulte" },
    { n: '43%', label: 'De mauvais jours de santé mentale en moins' },
    { n: '32', label: 'Micro-habitudes, quatre par semaine' },
    { n: '8', label: 'Semaines pour un changement mesurable' },
  ],
  programme: {
    kicker: 'Le programme',
    h2: 'Deux semaines ouvertes. Six derrière un seul geste.',
    sub: "Chaque semaine, un seul objectif et quatre habitudes. Ouvre n'importe quelle carte pour lire la science et les habitudes — les semaines une et deux sont accessibles aujourd'hui, les autres se débloquent ensemble.",
    habits: '4 habitudes',
    weekLabel: (n) => `Semaine ${n}`,
    free: 'Gratuit',
    pro: 'Pro',
    sci: 'Sci',
    start: 'Commencer cette semaine — gratuit',
    unlock: (n) => `Débloquer la semaine ${n}`,
    unlockBody:
      "Les quatre habitudes, les modes d'emploi et les sources — avec les cinq autres semaines verrouillées, à partir de 7,99 € par mois.",
    trial: "Démarrer l'essai gratuit de 7 jours",
  },
  mechanics: [
    {
      h: 'Une chose, puis la suivante',
      p: "L'app s'ouvre sur aujourd'hui, jamais sur la bibliothèque. Seule l'habitude non faite paraît urgente.",
    },
    {
      h: 'Rien à perdre',
      p: "Huit cercles, un par semaine, et ils ne font que se remplir. Aucune série à briser, aucun écran de culpabilité après une mauvaise nuit.",
    },
    {
      h: 'Chaque habitude montre son papier',
      p: "Touche l'une des trente-deux pour le mécanisme en langage clair et un lien vers l'étude d'origine.",
    },
  ],
  science: {
    kicker: 'La science',
    h2: 'Chaque habitude porte son reçu',
    p: "Touche une habitude et tu obtiens le mécanisme en langage clair, puis l'article dont il vient, avec un lien qui fonctionne. Rien ici n'est une maxime bien-être inventée en retraite.",
    sourcesLabel: 'Quelques-unes des sources',
  },
  quotes: [
    ['« La semaine trois m’a fait écrire une lettre à mon père. On a parlé deux heures. Je n’attendais pas ça d’une app d’habitudes. »', '— Marie L., semaine six'],
    ['« J’ai essayé toutes les apps d’habitudes. C’est la seule où connaître la science change ce qu’on ressent en la faisant. »', '— Thomas R., semaine huit'],
    ['« Rater un vendredi mettait fin à tout, avant. Ici, ça n’a tout simplement pas compté. »', '— Anaïs P., semaine cinq'],
    ['« Je le recommande à mes patients. Les citations sont réelles, et ce sont les bonnes. »', '— Dre Camille D., Bordeaux'],
  ],
  appSection: {
    kicker: 'Essaie maintenant',
    h2: "C'est la vraie app. Touche ce que tu veux.",
    p: "Rien ici n'est une image. Coche des habitudes, lance le minuteur de respiration, écris tes trois bonnes choses — tout est enregistré sur cet appareil.",
    open: "Ouvrir l'app",
    fullscreen: 'Ouvrir en plein écran',
  },
  join: {
    h3: 'Les semaines une et deux sont gratuites, pour toujours',
    p: "Pas de carte pour commencer. Pro coûte 7,99 € par mois pour les six semaines restantes, le Coach scientifique et le brief du lundi — et chaque semaine reste lisible dans tous les cas.",
    placeholder: 'toi@exemple.com',
    cta: 'Commencer',
    thanks: 'Merci — regarde ta boîte mail.',
  },
  footer: 'tinywell — des micro-habitudes fondées sur la science. Ton historique reste sur cet appareil.',
  app: {
    back: 'Retour au site',
    day: (n) => `Jour ${n}`,
    tabs: { today: "Aujourd'hui", weeks: 'Semaines', coach: 'Coach', you: 'Toi' },
    today: {
      kicker: (n, theme) => `Semaine ${n} · ${theme}`,
      headline: (left, total) => {
        const w = ['', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq'];
        if (left === 0) return "Tout est fait pour aujourd'hui.";
        if (left === 1) return 'Une petite chose reste aujourd’hui.';
        if (left === total) return `${w[total] || total} petites choses aujourd’hui. Commence où tu veux.`;
        return `${w[left] || left} petites choses restent aujourd’hui.`;
      },
      circlesNote: (full) =>
        full === 0
          ? 'Huit semaines, huit cercles. Ils ne font que se remplir.'
          : `${full} cercles sur huit remplis. Ils ne font que se remplir.`,
      carried: (n) => `Reprise de la semaine ${n}`,
      start: 'Démarrer · 2 min',
      markDone: 'C’est fait',
      scienceBtn: 'La science',
      doneLabel: 'fait',
      eveningKicker: 'Ce soir · 21h30',
      eveningKickerDone: 'Enregistré',
      eveningTitle: 'Trois bonnes choses, avant d’éteindre.',
      eveningTitleDone: (n) => `Le jour ${n} est écrit.`,
      eveningBody:
        'Cinq minutes avec un stylo — l’exercice le plus répliqué de tout le programme.',
      eveningBodyDone: 'Enregistré dans ton historique.',
      eveningCta: 'Les écrire maintenant',
      eveningCtaDone: 'Modifier l’entrée de ce soir',
      nudge: 'Me rappeler à 21h30',
      nudgeSet: 'Rappel activé ✓',
      sevenLabel: 'Tes sept derniers jours',
      sevenNote: 'Les jours partiels, c’est très bien — la formation d’habitudes survit aux jours manqués (Lally, 2010).',
    },
    weeks: {
      title: 'Huit semaines',
      notePro: 'Les huit sont à toi. Touche une semaine pour l’ouvrir.',
      noteFree: 'Chaque semaine est lisible. Les semaines 3 à 8 demandent Pro pour être cochées.',
      full: (n) => `Semaine ${n} · complète`,
      here: (n) => `Semaine ${n} · tu es ici`,
      lockedSub: (n) => `Semaine ${n} · lisible, Pro pour cocher`,
      plain: (n) => `Semaine ${n}`,
    },
    coach: {
      title: 'Coach scientifique',
      notePro: 'Chaque réponse cite l’étude dont elle vient.',
      noteFree: 'Une fonction Pro — les questions ci-dessous montrent ce qu’il fait.',
      welcome: 'Pose-moi n’importe quelle question sur le programme ou la recherche derrière.',
    },
    you: {
      name: 'Toi',
      planFree: 'Gratuit · semaines 1 et 2',
      planPro: 'Pro · les huit semaines',
      planShortFree: 'Gratuit',
      planShortPro: 'Pro · 7,99 €/mois',
      daysIn: 'jours',
      kept: 'tenu',
      circles: 'cercles pleins',
      stackTitle: 'Ta pile d’habitudes',
      stackSub: 'Les cinq que tu gardes une fois les huit semaines finies.',
      stackEmptyPro: 'Libre — se remplit en semaine 3',
      stackEmptyFree: 'Verrouillé — Pro remplit celle-ci',
      daily: 'chaque jour',
      nightly: 'chaque soir',
      cuesTitle: 'Rappels',
      cues: {
        morning: ['Rappel du matin', '07h00 · une ligne, jamais un compteur'],
        evening: ['Bilan du soir', '21h30 · celui qui fait revenir'],
        brief: ['Brief science du lundi', 'par e-mail'],
      },
      plan: 'Abonnement',
      language: 'Langue',
      languageValue: 'Français',
      exportRow: 'Exporter mon historique',
      reset: 'Effacer mon historique',
      resetConfirm: 'Effacer toutes les validations enregistrées sur cet appareil ?',
      note: 'Aucune série n’est jamais perdue ici, et rien de ce que tu sautes n’est compté contre toi.',
    },
    sheets: {
      close: 'Fermer',
      breath: {
        cycle: (n) => `Cycle ${n} sur 4`,
        in: 'Inspire',
        hold: 'Retiens',
        out: 'Expire, lentement',
        note: 'Laisse le décompte faire le travail. Rien à réussir.',
        stop: 'Arrêter',
      },
      evening: {
        title: 'Trois bonnes choses',
        sub: 'Le précis vaut mieux que le grandiose. « Le deuxième café » compte.',
        placeholders: ['Une chose qui s’est bien passée', 'Une personne', 'Un petit plaisir'],
        save: 'Enregistrer la journée',
        later: 'Pas maintenant',
      },
      sci: {
        kicker: 'Pourquoi ça marche',
        howTo: 'Comment faire',
        got: 'Compris',
      },
      week: {
        lockTitle: 'Lire est gratuit. Cocher est Pro.',
        lockBody:
          'Chaque habitude et chaque source des huit semaines reste ouverte. Pro sert à les enregistrer.',
        lockCta: 'Remplir les huit cercles',
      },
      paywall: {
        kicker: 'Pro',
        title: 'Sept jours, puis 7,99 € par mois.',
        body: 'Les huit semaines enregistrables, le Coach scientifique et le brief du lundi. Annulable en deux gestes.',
        start: "Démarrer l'essai",
        later: 'Plus tard',
        backToFree: 'Revenir au gratuit (démo)',
      },
    },
  },
};

export const COPY = { en, fr };
export const useCopy = (lang) => COPY[lang] || COPY.en;

// Four papers the landing links to directly. Real DOIs — they must stay live.
export const SOURCES = [
  { label: 'Brown & Gerbarg, <i>J Altern Complement Med</i>, 2005', href: 'https://doi.org/10.1089/acm.2005.11.189' },
  { label: 'Lally et al., <i>Eur J Soc Psychol</i>, 2010', href: 'https://doi.org/10.1002/ejsp.674' },
  { label: 'Leproult & Van Cauter, <i>Sleep</i>, 2010', href: 'https://doi.org/10.1093/sleep/33.5.645' },
  { label: 'Seligman et al., <i>Am Psychol</i>, 2005', href: 'https://doi.org/10.1037/0003-066X.60.5.410' },
];

export const PROMPTS = {
  en: [
    {
      q: 'Why does the walk have to be 20 minutes?',
      a: 'It does not, strictly. Twenty is where the Lancet Psychiatry data (Chekroud, 2018) shows returns start to plateau per minute spent. Ten minutes still moves the needle — the duration is a target, not a threshold.',
    },
    {
      q: 'I missed yesterday. Have I broken the habit?',
      a: 'No. Lally et al. (2010) tracked habit formation daily for 12 weeks and found a single missed day had no measurable effect on the automaticity curve. What predicts failure is stopping after the miss, not the miss.',
    },
    {
      q: 'Can I do Week 3 early?',
      a: 'You can read it now. I would not record it yet — Fogg’s Stanford data is unusually clear that stacking new habits before the previous ones are automatic is the main cause of relapse.',
    },
    {
      q: 'Does the morning light thing work through a window?',
      a: 'Weakly. Outdoor light on an overcast day is still 10–50× brighter than a lit room, and glass cuts a large part of that. Leproult & Van Cauter (Sleep, 2010) measured the circadian effect outdoors — step outside if you can, and give it 15–20 minutes when it is grey.',
    },
    {
      q: 'How do I start cold showers if I hate cold?',
      a: 'Keep the shower warm and make only the last 30 seconds cold. Shevchuk (Medical Hypotheses, 2008) describes the noradrenaline response, and it does not require immersion — consistency at 30 seconds beats a heroic three minutes once a week.',
    },
  ],
  fr: [
    {
      q: 'Pourquoi la marche doit-elle durer 20 minutes ?',
      a: 'Pas strictement. Vingt minutes, c’est là où les données du Lancet Psychiatry (Chekroud, 2018) montrent que le rendement par minute commence à plafonner. Dix minutes comptent déjà — la durée est une cible, pas un seuil.',
    },
    {
      q: 'J’ai sauté hier. Ai-je cassé l’habitude ?',
      a: 'Non. Lally et al. (2010) ont suivi la formation d’habitudes chaque jour pendant 12 semaines : un seul jour manqué n’a aucun effet mesurable sur la courbe d’automaticité. Ce qui prédit l’échec, c’est d’arrêter après, pas le jour manqué.',
    },
    {
      q: 'Puis-je faire la semaine 3 en avance ?',
      a: 'Tu peux la lire dès maintenant. Je ne l’enregistrerais pas encore — les données de Fogg (Stanford) sont très claires : empiler de nouvelles habitudes avant que les précédentes soient automatiques est la première cause de rechute.',
    },
    {
      q: 'La lumière du matin marche-t-elle à travers une fenêtre ?',
      a: 'Faiblement. Dehors, même par temps couvert, la lumière est 10 à 50 fois plus intense que dans une pièce éclairée, et le vitrage en coupe une grande part. Leproult & Van Cauter (Sleep, 2010) ont mesuré l’effet circadien en extérieur — sors si tu peux, et compte 15 à 20 minutes quand c’est gris.',
    },
    {
      q: 'Comment commencer les douches froides si je déteste le froid ?',
      a: 'Garde la douche chaude et ne passe au froid que les 30 dernières secondes. Shevchuk (Medical Hypotheses, 2008) décrit la réponse noradrénergique, et elle ne demande pas d’immersion — 30 secondes tous les jours valent mieux que trois minutes héroïques une fois par semaine.',
    },
  ],
};
