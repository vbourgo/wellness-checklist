// Texts for "My ideal sleep routine", en/fr. The maths lives in lib/sleep.js.
// `h` turns minutes into a clock time, `d` into a duration.

const mod = (m) => ((m % 1440) + 1440) % 1440;
const two = (n) => String(n).padStart(2, '0');

const en = {
  h: (m) => `${two(Math.floor(mod(m) / 60))}:${two(mod(m) % 60)}`,
  d: (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${two(m % 60)}` : ''}`),
  title: 'My ideal routine for sleeping well',
  card: 'Ten questions to match your evenings and mornings to your chronotype.',
  cardDone: (lights, rise) => `Lights out at ${lights}, up at ${rise}.`,
  intro: 'Are you a morning person, an evening person, or in between? Answer ten questions and get your times, from your last coffee to lights out.',
  introNote: 'About two minutes. Your answers stay in this browser. Made for adults who sleep at night: it does not suit shift work.',
  begin: 'Start',
  resume: 'Carry on',
  progress: (n) => `Question ${n} of 10`,
  back: 'Previous question',
  next: 'Continue',
  see: 'See my routine',
  earlier: '15 minutes earlier',
  later: '15 minutes later',
  night: (d) => `That makes ${d} in all.`,
  badNight: (d) => `That makes ${d} in all. Check both times.`,
  noNight: 'You would wake up before falling asleep. Check both times.',
  questions: {
    onset: { q: 'On days off, what time do you fall asleep?', note: 'With nothing planned the next day. The time you fall asleep, not the time you go to bed.' },
    wake: { q: 'And what time do you wake up without an alarm?', note: 'Still on a day off.' },
    need: {
      q: 'How much sleep do you need to feel rested?',
      options: { 6: '6 hours or less', 7: '7 hours', 8: '8 hours', 9: '9 hours or more', unsure: "I don't know" },
    },
    peak: {
      q: 'When is your mind at its clearest?',
      options: { morning: 'In the morning', midday: 'In the middle of the day', evening: 'In the evening', unsure: 'It varies' },
    },
    start: {
      q: 'How do you feel in the half hour after waking?',
      options: { fresh: 'Awake straight away', slow: 'I need a little time', hard: 'Groggy, it is hard' },
    },
    alarm: { q: 'What is the latest you can get up on a working day?', note: 'Take your earliest day.', skip: 'I have no set time' },
    caffeine: {
      q: 'When do you have your last caffeine of the day?',
      note: 'Coffee, tea, cola, energy drinks.',
      options: { none: 'I never have any', morning: 'In the morning', afternoon: 'In the afternoon', evening: 'In the evening' },
    },
    lastHour: {
      q: 'What does your last hour before bed look like?',
      options: { screens: 'Phone, series or games', work: 'Work or things to sort out', active: 'Sport or going out', calm: 'Something calm' },
    },
    trouble: {
      q: 'What bothers you most about your sleep?',
      options: { falling: 'I take a long time to fall asleep', waking: 'I wake up in the night', early: 'I wake up too early', rising: 'I struggle to get up', none: 'Nothing in particular' },
    },
    bedroom: {
      q: 'What disturbs your bedroom most?',
      options: { light: 'Light', noise: 'Noise', heat: 'Heat', phone: 'My phone', none: 'Nothing, it is fine' },
    },
  },
  types: {
    early: { name: 'Morning type', text: 'Your body falls asleep and wakes up early. Your evenings are short: protect them.' },
    middle: { name: 'In-between type', text: 'You are neither an early bird nor a night owl. Regular hours are your best asset.' },
    late: { name: 'Evening type', text: 'Your body falls asleep and wakes up late. It is a rhythm, not laziness. Morning light helps to bring it forward.' },
  },
  lightsOut: 'Lights out',
  wakeUp: 'Wake up',
  aim: (d) => `${d} of sleep, plus about 15 minutes to drift off.`,
  raised: 'You said 6 hours or less. The routine aims for 7, the minimum recommended for adults.',
  earlierThanAlarm: (h) => `You could sleep until ${h}, but your body wakes up sooner. The routine follows it.`,
  shiftTitle: 'Get there in small steps',
  shift: (natural, from, lights) =>
    `Left to itself, your body falls asleep around ${natural}. Start by turning the light off at ${from}. Each time you fall asleep easily, move 15 minutes earlier, until you reach ${lights}.`,
  shiftBig: 'The gap is wide, and your nights will be short at first. If you can, get up later. If you feel drowsy, do not drive.',
  routine: 'Your routine',
  habit: 'Read the habit:',
  steps: {
    rise: { title: 'Get up', text: () => 'Keep this time on days off too. A steady wake-up time is what sets your clock.' },
    light: {
      title: 'Go out into the light',
      text: (r) =>
        `Ten minutes outside${r.type === 'late' ? ' or more' : ''}, even under clouds. If it is still dark, go as soon as day breaks.${r.type === 'late' ? ' For an evening type, this step matters a great deal.' : ''}`,
    },
    caffeine: {
      title: 'Last caffeine',
      text: (r, a, at) =>
        a.caffeine === 'morning' && mod(at) >= 720
          ? 'You already stop earlier than this. Keep going.'
          : `After this, switch to decaf or herbal tea.${a.caffeine === 'evening' && mod(at) < 1080 ? ' You have it later than this today: if you change only one thing, start here.' : ''}`,
    },
    shower: { title: 'Warm shower or bath', text: () => 'Ten minutes is enough. Your body cools down afterwards, which helps you fall asleep.' },
    dim: {
      title: 'Lower the lights',
      text: (r, a) =>
        ({
          screens: 'Turn off the big lights and put the screens away. Swap the last episode for a book, some music or a chat.',
          work: 'Turn off the big lights and close the computer. What is not finished can wait until tomorrow.',
          active: 'Turn off the big lights and slow down. Finish sport before this time.',
          calm: 'Turn off the big lights and keep your quiet hour. It is already a good habit.',
        })[a.lastHour],
    },
    note: { title: 'Empty your head on paper', text: () => "Take five minutes to write tomorrow's to-do list. The more specific, the better." },
    phone: { title: 'Leave your phone in another room', text: () => 'An ordinary alarm clock will wake you just as well.' },
    lights: { title: 'Lights out', text: (r) => `You are aiming to fall asleep around ${en.h(r.asleep)}. If it helps, try a few rounds of 4-7-8 breathing.` },
  },
  tipsTitle: 'For what bothers you',
  tips: {
    falling: { title: 'Taking a long time to fall asleep', text: 'Go to bed when you feel sleepy, not before. If you are still awake after about twenty minutes, get up, do something calm in dim light, and come back when sleep does.' },
    waking: { title: 'Waking in the night', text: 'Do not look at the time. If sleep does not return after about twenty minutes, get up for a while in dim light. Avoid alcohol in the evening: it helps you drop off, then breaks up the second half of the night.' },
    early: { title: 'Waking too early', text: 'Make the room fully dark, and do not go to bed earlier to catch up. Keep the same wake-up time for a while before judging.' },
    rising: { title: 'Struggling to get up', text: 'Put the alarm out of reach and open the curtains at once. If you sleep long enough and still wake up exhausted, talk to a doctor.' },
    light: { title: 'Light in the bedroom', text: 'Use blackout curtains or an eye mask, and cover the small lights on devices.' },
    noise: { title: 'Noise in the bedroom', text: 'Try earplugs, or a steady sound such as a fan to cover the rest.' },
    heat: { title: 'Heat in the bedroom', text: 'Air the room before bed, choose a lighter duvet, and close the shutters during the day in summer.' },
  },
  doctorTitle: 'When to see a doctor',
  doctor: 'If you sleep badly at least three nights a week for three months, or if you snore loudly and are sleepy during the day, see a doctor. There is an effective treatment for insomnia that does not rely on medicine.',
  howTitle: 'How it is worked out',
  how: (mid) =>
    `Your chronotype comes from the middle of your night on days off, here ${mid}, without counting catch-up sleep. Before 4:00 you are more of a morning type, after 5:00 more of an evening type. Your answers on energy and waking only tip the scales near a limit.`,
  limits: 'These limits come from studies in Europe and vary with age and country. This is a guide, not a medical test: nobody has validated this questionnaire. Some of the advice, on noise or heat for example, is common sense rather than taken from a study. If a time does not suit you, trust how you feel.',
  sourcesTitle: 'Sources',
  edit: 'Change my answers',
  programme: 'See the programme',
};

const fr = {
  h: (m) => `${Math.floor(mod(m) / 60)} h ${two(mod(m) % 60)}`,
  d: (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${two(m % 60)}` : ''}`),
  title: 'Ma routine idéale pour bien dormir',
  card: 'Dix questions pour accorder tes soirées et tes matins à ton chronotype.',
  cardDone: (lights, rise) => `Extinction à ${lights}, lever à ${rise}.`,
  intro: "Es-tu du matin, du soir ou entre les deux ? Réponds à dix questions et obtiens tes horaires, du dernier café à l'extinction de la lumière.",
  introNote: 'Environ deux minutes. Tes réponses restent dans ce navigateur. Pensé pour les adultes qui dorment la nuit : ne convient pas au travail de nuit ou en horaires décalés.',
  begin: 'Commencer',
  resume: 'Reprendre',
  progress: (n) => `Question ${n} sur 10`,
  back: 'Question précédente',
  next: 'Continuer',
  see: 'Voir ma routine',
  earlier: '15 minutes plus tôt',
  later: '15 minutes plus tard',
  night: (d) => `Cela fait ${d} en tout.`,
  badNight: (d) => `Cela fait ${d} en tout. Vérifie les deux heures.`,
  noNight: "Tu te réveillerais avant de t'endormir. Vérifie les deux heures.",
  questions: {
    onset: { q: "Les jours libres, à quelle heure t'endors-tu ?", note: "Quand rien n'est prévu le lendemain. L'heure où tu t'endors, pas celle où tu te couches." },
    wake: { q: 'Et à quelle heure te réveilles-tu sans réveil ?', note: 'Toujours un jour libre.' },
    need: {
      q: 'De combien de sommeil as-tu besoin pour te sentir en forme ?',
      options: { 6: '6 heures ou moins', 7: '7 heures', 8: '8 heures', 9: '9 heures ou plus', unsure: 'Je ne sais pas' },
    },
    peak: {
      q: "À quel moment as-tu l'esprit le plus clair ?",
      options: { morning: 'Le matin', midday: 'En milieu de journée', evening: 'Le soir', unsure: 'Cela varie' },
    },
    start: {
      q: 'Comment te sens-tu dans la demi-heure après le réveil ?',
      options: { fresh: 'En forme tout de suite', slow: "J'ai besoin d'un peu de temps", hard: "Dans le brouillard, c'est dur" },
    },
    alarm: { q: 'Les jours chargés, à quelle heure dois-tu te lever au plus tard ?', note: 'Prends ton jour le plus matinal.', skip: "Je n'ai pas d'heure imposée" },
    caffeine: {
      q: 'Quand prends-tu ta dernière caféine de la journée ?',
      note: 'Café, thé, cola, boisson énergisante.',
      options: { none: "Je n'en prends jamais", morning: 'Le matin', afternoon: "L'après-midi", evening: 'Le soir' },
    },
    lastHour: {
      q: 'À quoi ressemble ta dernière heure avant de dormir ?',
      options: { screens: 'Téléphone, séries ou jeux', work: 'Travail ou choses à régler', active: 'Sport ou sorties', calm: 'Une activité calme' },
    },
    trouble: {
      q: "Qu'est-ce qui te gêne le plus dans ton sommeil ?",
      options: { falling: "Je mets longtemps à m'endormir", waking: 'Je me réveille la nuit', early: 'Je me réveille trop tôt', rising: "J'ai du mal à me lever", none: 'Rien de particulier' },
    },
    bedroom: {
      q: "Qu'est-ce qui perturbe le plus ta chambre ?",
      options: { light: 'La lumière', noise: 'Le bruit', heat: 'La chaleur', phone: 'Mon téléphone', none: 'Rien, elle est bien' },
    },
  },
  types: {
    early: { name: 'Plutôt du matin', text: "Ton corps s'endort et se réveille tôt. Tes soirées sont courtes : protège-les." },
    middle: { name: 'Entre les deux', text: "Tu n'es ni lève-tôt ni couche-tard. Des horaires réguliers sont ton meilleur atout." },
    late: { name: 'Plutôt du soir', text: "Ton corps s'endort et se réveille tard. C'est un rythme, pas de la paresse. La lumière du matin aide à l'avancer." },
  },
  lightsOut: 'Extinction',
  wakeUp: 'Lever',
  aim: (d) => `${d} de sommeil, plus environ 15 minutes pour t'endormir.`,
  raised: 'Tu as répondu 6 heures ou moins. La routine en vise 7, le minimum recommandé pour les adultes.',
  earlierThanAlarm: (h) => `Tu pourrais dormir jusqu'à ${h}, mais ton corps se réveille plus tôt. La routine le suit.`,
  shiftTitle: 'Avance par petites étapes',
  shift: (natural, from, lights) =>
    `Livré à lui-même, ton corps s'endort vers ${natural}. Commence par éteindre à ${from}. Chaque fois que tu t'endors facilement, avance de 15 minutes, jusqu'à ${lights}.`,
  shiftBig: "L'écart est grand, et tes nuits seront courtes au début. Si tu peux, lève-toi plus tard. En cas de somnolence, ne prends pas le volant.",
  routine: 'Ta routine',
  habit: "Lire l'habitude :",
  steps: {
    rise: { title: 'Lève-toi', text: () => "Garde cette heure les jours libres aussi. C'est la régularité du lever qui règle ton horloge." },
    light: {
      title: 'Sors à la lumière',
      text: (r) =>
        `Dix minutes dehors${r.type === 'late' ? ' ou plus' : ''}, même sous les nuages. S'il fait encore nuit, sors dès que le jour se lève.${r.type === 'late' ? ' Quand on est du soir, cette étape compte beaucoup.' : ''}`,
    },
    caffeine: {
      title: 'Dernière caféine',
      text: (r, a, at) =>
        a.caffeine === 'morning' && mod(at) >= 720
          ? "Tu t'arrêtes déjà plus tôt. Continue."
          : `Ensuite, passe au déca ou à la tisane.${a.caffeine === 'evening' && mod(at) < 1080 ? " Aujourd'hui, tu en prends plus tard : si tu ne changes qu'une chose, commence par là." : ''}`,
    },
    shower: { title: 'Douche ou bain chaud', text: () => "Dix minutes suffisent. Ton corps se refroidit ensuite, ce qui aide à s'endormir." },
    dim: {
      title: 'Baisse les lumières',
      text: (r, a) =>
        ({
          screens: 'Éteins les grandes lampes et range les écrans. Remplace le dernier épisode par un livre, de la musique ou une discussion.',
          work: "Éteins les grandes lampes et ferme l'ordinateur. Ce qui n'est pas fini attendra demain.",
          active: 'Éteins les grandes lampes et ralentis. Termine le sport avant cette heure.',
          calm: "Éteins les grandes lampes et garde ton heure calme. C'est déjà une bonne habitude.",
        })[a.lastHour],
    },
    note: { title: 'Vide ta tête sur papier', text: () => "Prends cinq minutes pour écrire ce que tu as à faire demain. Plus c'est précis, mieux c'est." },
    phone: { title: 'Laisse ton téléphone dans une autre pièce', text: () => 'Un simple réveil fera aussi bien le travail.' },
    lights: { title: 'Éteins la lumière', text: (r) => `Tu vises de t'endormir vers ${fr.h(r.asleep)}. Si cela t'aide, essaie quelques cycles de respiration 4-7-8.` },
  },
  tipsTitle: 'Pour ce qui te gêne',
  tips: {
    falling: { title: "Endormissement long", text: "Couche-toi quand tu as sommeil, pas avant. Si tu ne dors pas au bout d'une vingtaine de minutes, lève-toi, fais une chose calme sous une lumière douce, et reviens quand le sommeil arrive." },
    waking: { title: 'Réveils la nuit', text: "Ne regarde pas l'heure. Si le sommeil ne revient pas au bout d'une vingtaine de minutes, lève-toi un moment sous une lumière douce. Évite l'alcool le soir : il aide à s'endormir, puis il perturbe la seconde moitié de la nuit." },
    early: { title: 'Réveil trop tôt', text: 'Fais le noir complet dans la chambre, et ne te couche pas plus tôt pour compenser. Garde la même heure de lever un moment avant de juger.' },
    rising: { title: 'Lever difficile', text: 'Pose le réveil hors de portée et ouvre les rideaux tout de suite. Si tu dors assez et te réveilles quand même sans énergie, parles-en à un médecin.' },
    light: { title: 'Lumière dans la chambre', text: 'Installe des rideaux occultants ou porte un masque, et couvre les petites lumières des appareils.' },
    noise: { title: 'Bruit dans la chambre', text: "Essaie des bouchons d'oreilles, ou un son régulier, comme un ventilateur, pour couvrir le reste." },
    heat: { title: 'Chaleur dans la chambre', text: "Aère avant de te coucher, choisis une couette plus légère, et ferme les volets la journée en été." },
  },
  doctorTitle: 'Quand consulter',
  doctor: "Si tu dors mal au moins trois nuits par semaine depuis trois mois, ou si tu ronfles fort et somnoles en journée, parles-en à un médecin. Il existe contre l'insomnie un traitement efficace qui ne repose pas sur les médicaments.",
  howTitle: "Comment c'est calculé",
  how: (mid) =>
    `Ton chronotype vient du milieu de ta nuit les jours libres, ici ${mid}, sans compter le sommeil de rattrapage. Avant 4 h, tu es plutôt du matin ; après 5 h, plutôt du soir. Tes réponses sur ta forme et ton réveil ne font pencher la balance que près d'une limite.`,
  limits: "Ces limites viennent d'études menées en Europe et varient selon l'âge et le pays. C'est un repère, pas un test médical : ce questionnaire n'a pas été validé. Certains conseils, sur le bruit ou la chaleur par exemple, relèvent du bon sens et non d'une étude. Si un horaire ne te convient pas, fie-toi à ce que tu ressens.",
  sourcesTitle: 'Sources',
  edit: 'Modifier mes réponses',
  programme: 'Voir le programme',
};

const COPY = { en, fr };
export const sleepCopy = (lang) => COPY[lang] || en;

export const SLEEP_SOURCES = [
  { label: 'Roenneberg et al., Journal of Biological Rhythms 2003', url: 'https://doi.org/10.1177/0748730402239679', en: 'chronotype', fr: 'chronotype' },
  { label: 'Watson et al., SLEEP 2015', url: 'https://doi.org/10.5665/sleep.4716', en: 'hours of sleep', fr: 'durée de sommeil' },
  { label: 'Facer-Childs et al., Sleep Medicine 2019', url: 'https://doi.org/10.1016/j.sleep.2019.05.001', en: 'moving a late rhythm earlier, 22 people', fr: 'avancer un rythme tardif, 22 personnes', only: (r) => r.type === 'late' || r.shift },
  { label: 'Gardiner et al., Sleep Medicine Reviews 2023', url: 'https://doi.org/10.1016/j.smrv.2023.101764', en: 'caffeine, about 9 hours before bed', fr: 'caféine, environ 9 heures avant de dormir', only: (r) => r.steps.some((s) => s.id === 'caffeine') },
  { label: 'Haghayegh et al., Sleep Medicine Reviews 2019', url: 'https://doi.org/10.1016/j.smrv.2019.04.008', en: 'warm shower or bath', fr: 'douche ou bain chaud', only: (r) => r.steps.some((s) => s.id === 'shower') },
  { label: 'Scullin et al., Journal of Experimental Psychology: General 2018', url: 'https://doi.org/10.1037/xge0000374', en: 'to-do list, 57 young adults', fr: 'liste du lendemain, 57 jeunes adultes', only: (r) => r.steps.some((s) => s.id === 'note') },
  { label: 'Ebrahim et al., Alcoholism: Clinical and Experimental Research 2013', url: 'https://doi.org/10.1111/acer.12006', en: 'alcohol', fr: 'alcool', only: (r) => r.tips.includes('waking') },
  { label: 'Riemann et al., Journal of Sleep Research 2023', url: 'https://doi.org/10.1111/jsr.14035', en: 'insomnia', fr: 'insomnie' },
];
