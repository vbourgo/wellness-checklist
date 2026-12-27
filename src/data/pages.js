// Blog and FAQ content, in English and French.

const PAGES = {
  "en": {
    "blog": {
      "title": "Research, translated.",
      "sub": "The research behind the habits, written for humans, not academics.",
      "related": "Related habit",
      "posts": [
        {
          "id": 1,
          "title": "The 80-Year Study That Proved Relationships Beat Everything Else",
          "excerpt": "When Harvard researchers followed 724 men from 1938 to the end of their lives, they found that the quality of relationships at age 50 predicted health and happiness at 80 better than cholesterol levels, income or IQ.",
          "author": "Waldinger & Schulz, The Good Life, 2023",
          "related": "Level 4, Social Vitality: one deep conversation daily, the direct application of the Harvard Good Life findings.",
          "habitId": "w4h1"
        },
        {
          "id": 2,
          "title": "Why a Gratitude Letter Is the Highest-Return 20 Minutes of Your Week",
          "excerpt": "In Seligman's 2005 landmark study, the gratitude letter produced the largest and most durable increase in wellbeing of all positive psychology interventions tested — larger than meditation, larger than goal-setting.",
          "author": "Seligman et al., American Psychologist 2005",
          "related": "Level 3, Gratitude Architecture: write one gratitude letter, following the Seligman protocol step by step.",
          "habitId": "w3h2"
        },
        {
          "id": 3,
          "title": "Your Brain on Exercise: Why 20 Minutes Rivals Antidepressants",
          "excerpt": "A 2018 Lancet Psychiatry analysis of 1.2 million Americans found that people who exercised had 43% fewer bad mental health days per month — a stronger effect than socioeconomic factors.",
          "author": "Chekroud et al., The Lancet Psychiatry 2018",
          "related": "Level 6, Movement & Resilience: aerobic exercise 3x per week, designed around the Lancet dosage findings.",
          "habitId": "w6h1"
        },
        {
          "id": 4,
          "title": "The Free Habit That Resets Your Entire Biology in 10 Minutes",
          "excerpt": "Morning light exposure within 30 minutes of waking activates melanopsin-containing retinal cells, triggering a cortisol pulse that sets your circadian clock for the next 24 hours.",
          "author": "Huberman Lab / Leproult & Van Cauter, Sleep 2010",
          "related": "Level 1, Circadian Foundations: morning light in the first 30 minutes, at zero cost.",
          "habitId": "w1h1"
        }
      ]
    },
    "faq": {
      "title": "Frequently asked questions",
      "sub": "Everything you need to know about tinywell: how the levels work, where the science comes from and what happens to your data.",
      "categories": [
        {
          "id": "program",
          "label": "The programme",
          "faqs": [
            {
              "q": "What is tinywell and how does it work?",
              "a": "tinywell gathers 32 tiny habits, behaviours so small they need almost no motivation, into 8 levels of 4. Your list starts with level 1, and you add or remove whatever you like. When a habit has become yours, you tick it. Once the four habits of a level are ticked, the level is complete."
            },
            {
              "q": "How much time do the habits take?",
              "a": "Most habits take 2 to 15 minutes, spread across the day rather than in one block. Many replace something you already do, such as scrolling or commuting. You decide how many habits are on your list, so you decide how much time it takes."
            },
            {
              "q": "Can I go at my own pace, or skip ahead?",
              "a": "Yes. There is no calendar and no deadline, and all 8 levels are open from the start, in any order. One piece of advice: do not take on too much at once. BJ Fogg's work at Stanford favours a few very small habits, settled one after the other."
            },
            {
              "q": "What makes tinywell different from other habit-tracking apps?",
              "a": "Three things. Every habit names its source, and you can open it from the app. Every habit comes with an explanation and a step-by-step guide, not just a box to tick. And nothing pushes you: no streaks, no countdown, no reminders."
            },
            {
              "q": "Do I need any equipment or prior experience?",
              "a": "None. Every habit in the program is designed to work with what you already have: a bed, a window, a notebook, and 10 minutes. There is no gym, no meditation cushion, and no supplements required. The program is designed for people starting from zero."
            }
          ]
        },
        {
          "id": "science",
          "label": "The science",
          "faqs": [
            {
              "q": "Is the science behind tinywell genuinely peer-reviewed?",
              "a": "Mostly. Every habit names its source. Most are studies published in peer-reviewed journals such as Science Advances, The Lancet Psychiatry or PNAS. Others are books or practice guides by researchers, such as BJ Fogg, Sonja Lyubomirsky or the Greater Good Science Center at Berkeley. The source is printed on each habit so you can judge for yourself."
            },
            {
              "q": "What did the Harvard Study of Adult Development find?",
              "a": "The Harvard Study of Adult Development — the longest-running study of adult life ever conducted, following 724 men and then their families over 80 years — found that the quality of close relationships is the single strongest predictor of health and happiness in later life. It outperformed income, IQ, social class, and even physical health metrics. This is the scientific foundation of level 4, Social Vitality."
            },
            {
              "q": "What is GGIA Berkeley and why does tinywell use its research?",
              "a": "GGIA stands for the Greater Good in Action lab at UC Berkeley. It is one of the world's leading research centres on gratitude, awe, compassion, and prosocial behaviour. Its gratitude practices — including the gratitude letter and daily specific gratitudes — have been replicated dozens of times and produce effect sizes rivalling CBT for mild depression. Level 3 is built from GGIA's practices."
            },
            {
              "q": "How long does it take to form a new habit?",
              "a": "The popular claim that habits take 21 days is a myth with no scientific basis. The most cited study on habit formation (Lally et al., European Journal of Social Psychology, 2010) found that automaticity develops between 18 and 254 days, with a median around 66 days. That spread is why tinywell sets no deadline: you tick a habit when it feels settled to you. Missing the odd day did not prevent habits from forming."
            },
            {
              "q": "Can improving tiny daily habits really affect mental health?",
              "a": "Studies point that way, with limits. A 2018 analysis in The Lancet Psychiatry covering 1.2 million Americans found that people who exercised reported 43% fewer days of poor mental health. That is an association, not proof that exercise alone caused it. Emmons & McCullough (2003) found that regularly noting what you are grateful for improved wellbeing."
            }
          ]
        },
        {
          "id": "results",
          "label": "Results",
          "faqs": [
            {
              "q": "How quickly will I see results?",
              "a": "It varies from person to person and from habit to habit, so we promise no date. As a reference point, Lally et al. (2010) saw habits become automatic after 18 to 254 days, and Hölzel et al. (2011) measured brain changes after 8 weeks of daily meditation. Regularity matters more than intensity."
            },
            {
              "q": "What if I miss a day or stop for a while?",
              "a": "Nothing happens. The app does not count days, so there is nothing to lose. Lally et al. (2010) found that a single missed day had no measurable effect on how a habit forms. You simply carry on, and everything you ticked stays ticked."
            },
            {
              "q": "Can tinywell help with stress, anxiety or burnout?",
              "a": "Several habits, such as 4-7-8 breathing, meditation, time in nature and time away from screens, are drawn from research on stress. But tinywell is not a medical product and does not replace professional support. If anxiety or exhaustion is weighing on your life, talk to a doctor."
            },
            {
              "q": "I have tried habit apps before and they never stick. Why would this be different?",
              "a": "We cannot promise it will be. What we changed: the habits are tiny, each one explains why it matters, and there is no streak to break, so a bad patch does not wipe out what you have done."
            }
          ]
        },
        {
          "id": "data",
          "label": "Cost & data",
          "faqs": [
            {
              "q": "How much does tinywell cost?",
              "a": "Nothing. All 8 levels, all 32 habits and all the sources are open to everyone, with no account and no card."
            },
            {
              "q": "Where is my data kept?",
              "a": "In your browser, on your device. There is no account and nothing you tick is sent to us. The other side of that: if you clear your browser data or switch devices, your progress does not follow. You can export it as a CSV file from Settings."
            }
          ]
        }
      ],
      "ctaTitle": "Ready to try one?",
      "ctaSub": "Your list already holds the four habits of level 1. Keep them, or swap them.",
      "ctaBtn": "Open the app"
    }
  },
  "fr": {
    "blog": {
      "title": "La recherche, traduite.",
      "sub": "La recherche derrière les habitudes, écrite pour tout le monde, pas pour les spécialistes.",
      "related": "Habitude liée",
      "posts": [
        {
          "id": 1,
          "title": "L'étude de 80 ans qui a prouvé que les relations battent tout le reste",
          "excerpt": "Quand des chercheurs de Harvard ont suivi 724 hommes de 1938 jusqu'à la fin de leur vie, ils ont découvert que la qualité des relations à 50 ans prédisait mieux la santé et le bonheur à 80 ans que le cholestérol, le revenu ou le QI.",
          "author": "Waldinger & Schulz, The Good Life, 2023",
          "related": "Palier 4, Vitalité sociale : une vraie conversation chaque jour, l'application directe des conclusions de l'étude Harvard.",
          "habitId": "w4h1"
        },
        {
          "id": 2,
          "title": "Pourquoi une lettre de gratitude est les 20 minutes les plus rentables de ta semaine",
          "excerpt": "Dans l'étude phare de Seligman en 2005, la lettre de gratitude a produit la plus grande et la plus durable augmentation du bien-être de toutes les interventions testées — plus grande que la méditation et la pleine conscience.",
          "author": "Seligman et al., American Psychologist 2005",
          "related": "Palier 3, Architecture de la gratitude : écrire une lettre de gratitude, en suivant pas à pas le protocole de Seligman.",
          "habitId": "w3h2"
        },
        {
          "id": 3,
          "title": "Ton cerveau à l'exercice : pourquoi 20 minutes rivalisent avec les antidépresseurs",
          "excerpt": "Une analyse Lancet Psychiatry 2018 sur 1,2 million d'Américains a révélé que les personnes qui faisaient de l'exercice avaient 43% de jours de mauvaise santé mentale en moins — un effet plus fort que les facteurs socioéconomiques.",
          "author": "Chekroud et al., The Lancet Psychiatry 2018",
          "related": "Palier 6, Mouvement et résilience : de l'exercice aérobique 3 fois par semaine, d'après les dosages de l'étude du Lancet.",
          "habitId": "w6h1"
        },
        {
          "id": 4,
          "title": "L'habitude gratuite qui réinitialise toute ta biologie en 10 minutes",
          "excerpt": "L'exposition à la lumière matinale dans les 30 minutes suivant le réveil active les cellules rétiniennes contenant de la mélanopsine, déclenchant une impulsion de cortisol qui règle ton horloge circadienne pour les prochaines 24 heures.",
          "author": "Huberman Lab / Leproult & Van Cauter, Sleep 2010",
          "related": "Palier 1, Fondations circadiennes : la lumière du matin dans les 30 premières minutes, sans rien dépenser.",
          "habitId": "w1h1"
        }
      ]
    },
    "faq": {
      "title": "Questions fréquentes",
      "sub": "Tout ce que tu dois savoir sur tinywell : le fonctionnement des paliers, l'origine de la science et ce que deviennent tes données.",
      "categories": [
        {
          "id": "program",
          "label": "Le programme",
          "faqs": [
            {
              "q": "Qu'est-ce que tinywell et comment ça fonctionne ?",
              "a": "tinywell réunit 32 micro-habitudes, des comportements si petits qu'ils ne demandent presque aucune motivation, en 8 paliers de 4. Ta liste commence avec le palier 1, puis tu ajoutes ou retires ce que tu veux. Quand une habitude est devenue la tienne, tu la coches. Quand les quatre habitudes d'un palier sont cochées, le palier est validé."
            },
            {
              "q": "Combien de temps prennent les habitudes ?",
              "a": "La plupart des habitudes prennent entre 2 et 15 minutes, réparties sur la journée et non en un seul bloc. Beaucoup remplacent quelque chose que tu fais déjà, comme faire défiler ton téléphone. Tu choisis le nombre d'habitudes de ta liste, donc le temps que tu y passes."
            },
            {
              "q": "Puis-je aller à mon rythme, ou sauter des paliers ?",
              "a": "Oui. Il n'y a ni calendrier ni échéance, et les 8 paliers sont ouverts dès le départ, dans l'ordre que tu veux. Un conseil : n'en prends pas trop à la fois. Les travaux de BJ Fogg à Stanford privilégient quelques habitudes minuscules, installées l'une après l'autre."
            },
            {
              "q": "En quoi tinywell est-il différent des autres apps d'habitudes ?",
              "a": "Trois choses. Chaque habitude cite sa source, que tu peux ouvrir depuis l'app. Chaque habitude a son explication et son mode d'emploi, pas seulement une case à cocher. Et rien ne te presse : ni série, ni compte à rebours, ni rappel."
            },
            {
              "q": "Ai-je besoin d'équipement particulier ou d'une expérience préalable ?",
              "a": "Aucun. Chaque habitude du programme est conçue pour fonctionner avec ce que tu as déjà : un lit, une fenêtre, un carnet et 10 minutes. Pas de salle de sport, pas de coussin de méditation, pas de compléments alimentaires. Le programme est conçu pour les personnes qui démarrent de zéro."
            }
          ]
        },
        {
          "id": "science",
          "label": "La science",
          "faqs": [
            {
              "q": "La science derrière tinywell est-elle réellement peer-reviewed ?",
              "a": "En grande partie. Chaque habitude cite sa source. La plupart sont des études publiées dans des revues à comité de lecture, comme Science Advances, The Lancet Psychiatry ou PNAS. D'autres sont des livres ou des guides pratiques de chercheurs, comme BJ Fogg, Sonja Lyubomirsky ou le Greater Good Science Center de Berkeley. La source figure sur chaque fiche, pour que tu juges par toi-même."
            },
            {
              "q": "Qu'a révélé l'étude Harvard sur le développement adulte ?",
              "a": "L'étude Harvard sur le développement adulte — la plus longue étude sur la vie adulte jamais conduite, suivant 724 hommes puis leurs familles sur 80 ans — a montré que la qualité des relations proches est le prédicteur le plus puissant de la santé et du bonheur à un âge avancé. Elle surpasse le revenu, le QI, la classe sociale et même les indicateurs de santé physique. C'est le fondement scientifique du palier 4, Vitalité sociale."
            },
            {
              "q": "Qu'est-ce que le GGIA Berkeley et pourquoi tinywell utilise ses recherches ?",
              "a": "GGIA signifie Greater Good in Action, le laboratoire de recherche de l'UC Berkeley. C'est l'un des principaux centres mondiaux sur la gratitude, l'émerveillement, la compassion et le comportement prosocial. Ses pratiques de gratitude — dont la lettre de gratitude et les gratitudes quotidiennes spécifiques — ont été répliquées des dizaines de fois et produisent des tailles d'effet comparables à la TCC pour la dépression légère. Le palier 3 s'appuie sur les pratiques du GGIA."
            },
            {
              "q": "Combien de temps faut-il pour former une nouvelle habitude ?",
              "a": "La croyance populaire selon laquelle les habitudes prennent 21 jours est un mythe sans fondement scientifique. L'étude la plus citée sur la formation des habitudes (Lally et al., European Journal of Social Psychology, 2010) a montré que l'automaticité se développe entre 18 et 254 jours, avec une médiane autour de 66 jours. C'est pour cela que tinywell ne fixe aucune échéance : tu coches une habitude quand tu la sens installée. Rater un jour de temps en temps n'a pas empêché les habitudes de se former."
            },
            {
              "q": "De petites habitudes quotidiennes peuvent-elles vraiment améliorer la santé mentale ?",
              "a": "Les études vont dans ce sens, avec des limites. Une analyse de 2018 dans The Lancet Psychiatry, portant sur 1,2 million d'Américains, montre que les personnes qui font de l'exercice déclarent 43 % de mauvais jours de santé mentale en moins. C'est une association, pas la preuve que l'exercice en est la seule cause. Emmons et McCullough (2003) ont montré que noter régulièrement ses gratitudes améliore le bien-être."
            }
          ]
        },
        {
          "id": "results",
          "label": "Résultats",
          "faqs": [
            {
              "q": "À quelle vitesse vais-je voir des résultats ?",
              "a": "Cela varie selon les personnes et les habitudes, donc nous ne promettons aucune date. Quelques repères : Lally et al. (2010) ont vu des habitudes devenir automatiques après 18 à 254 jours, et Hölzel et al. (2011) ont mesuré des changements dans le cerveau après 8 semaines de méditation quotidienne. La régularité compte plus que l'intensité."
            },
            {
              "q": "Et si je rate un jour, ou si j'arrête un moment ?",
              "a": "Rien ne se passe. L'app ne compte pas les jours, donc il n'y a rien à perdre. Lally et al. (2010) ont montré qu'un seul jour manqué n'a aucun effet mesurable sur la formation d'une habitude. Tu reprends, tout simplement, et ce que tu as coché reste coché."
            },
            {
              "q": "tinywell peut-il aider en cas de stress, d'anxiété ou de burnout ?",
              "a": "Plusieurs habitudes, comme la respiration 4-7-8, la méditation, le temps passé dans la nature ou loin des écrans, viennent de recherches sur le stress. Mais tinywell n'est pas un produit médical et ne remplace pas un accompagnement professionnel. Si l'anxiété ou l'épuisement pèse sur ta vie, parles-en à un médecin."
            },
            {
              "q": "J'ai déjà essayé des apps d'habitudes et ça n'a jamais tenu. Pourquoi ce serait différent ?",
              "a": "Nous ne pouvons pas te le promettre. Ce que nous avons changé : les habitudes sont minuscules, chacune explique pourquoi elle compte, et il n'y a aucune série à briser. Une mauvaise période n'efface donc pas ce que tu as fait."
            }
          ]
        },
        {
          "id": "data",
          "label": "Coût et données",
          "faqs": [
            {
              "q": "Combien coûte tinywell ?",
              "a": "Rien. Les 8 paliers, les 32 habitudes et toutes les sources sont ouverts à tout le monde, sans compte ni carte bancaire."
            },
            {
              "q": "Où sont gardées mes données ?",
              "a": "Dans ton navigateur, sur ton appareil. Il n'y a pas de compte, et rien de ce que tu coches ne nous est envoyé. En contrepartie, si tu effaces les données du navigateur ou changes d'appareil, ta progression ne suit pas. Tu peux l'exporter en fichier CSV depuis les Réglages."
            }
          ]
        }
      ],
      "ctaTitle": "Envie d'en essayer une ?",
      "ctaSub": "Ta liste contient déjà les quatre habitudes du palier 1. Garde-les, ou change-les.",
      "ctaBtn": "Ouvrir l'app"
    }
  }
};

export const pagesFor = (lang) => PAGES[lang] || PAGES.en;
