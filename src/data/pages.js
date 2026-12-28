// Blog and FAQ content, in English and French.

const PAGES = {
  "en": {
    "blog": {
      "title": "Research, translated.",
      "sub": "The research behind the habits, written for humans, not academics.",
      "related": "Related habit:",
      "posts": [
        {
          "habitId": "w4h1",
          "title": "The study that has asked what makes a good life since 1938",
          "excerpt": "Harvard has followed 724 men since 1938, then their families. Those most satisfied with their relationships at 50 were the healthiest at 80, and that said more about their future health than their cholesterol did. The participants were all white American men, so not everything carries over to everyone.",
          "author": "Waldinger & Schulz, The Good Life, 2023"
        },
        {
          "habitId": "w3h2",
          "title": "A thank-you letter, and what it really does",
          "excerpt": "In 2005, Seligman's team compared several short exercises. Delivering a letter of thanks in person gave the biggest lift in happiness, but it faded sooner than that of noting three good things each evening. A later replication also saw happiness rise, though no more than with the comparison exercise.",
          "author": "Seligman et al., American Psychologist, 2005"
        },
        {
          "habitId": "w6h1",
          "title": "Exercise and mood: what 1.2 million adults say",
          "excerpt": "Among 1.2 million American adults, those who exercised reported 43% fewer days of poor mental health in a month. The link was strongest around 45 minutes, three to five times a week. It is a link, not proof: feeling well also makes it easier to get moving.",
          "author": "Chekroud et al., The Lancet Psychiatry, 2018"
        },
        {
          "habitId": "w1h1",
          "title": "Morning light, for falling asleep more easily at night",
          "excerpt": "For a week, 109 office workers wore a light sensor. Those who got the most light in the morning fell asleep faster at night, especially in winter. It is one of the few habits that costs nothing and starts with a step outside.",
          "author": "Figueiro et al., Sleep Health, 2017"
        }
      ]
    },
    "faq": {
      "title": "Frequently asked questions",
      "sub": "How the pillars work, where the science comes from and what happens to your data.",
      "categories": [
        {
          "id": "program",
          "label": "The programme",
          "faqs": [
            {
              "q": "What is tinywell and how does it work?",
              "a": "tinywell gathers 32 tiny habits into 8 pillars of 4. You open the pillar that appeals to you, read a habit and try it. When it has become yours, you tick it. Once the four habits of a pillar are ticked, the pillar is complete."
            },
            {
              "q": "How much time do the habits take?",
              "a": "Most habits take 2 to 15 minutes, spread across the day rather than in one block. Many replace something you already do, such as scrolling or commuting. You choose how many you take on, so you choose how much time it takes."
            },
            {
              "q": "Can I go at my own pace, or skip pillars?",
              "a": "Yes. There is no calendar and no deadline, and the 8 pillars are open from the start, in any order. One piece of advice: do not take on too much at once. BJ Fogg, who studies habits at Stanford, recommends starting very small."
            },
            {
              "q": "What makes tinywell different from other habit-tracking apps?",
              "a": "Three things. Every habit names its source, and you can open it from the app. Every habit comes with an explanation and a step-by-step guide, not just a box to tick. And nothing pushes you: no streaks, no countdown, no reminders."
            },
            {
              "q": "Do I need any equipment or prior experience?",
              "a": "Almost none: a notebook, an alarm clock and comfortable shoes are enough. No gym, no meditation cushion, no supplements. The programme is made for people starting from zero."
            }
          ]
        },
        {
          "id": "science",
          "label": "The science",
          "faqs": [
            {
              "q": "How solid is the science behind tinywell?",
              "a": "It varies, and each habit says so. Of the 32 sources, 31 are published studies and one is a book. Some studies bring together thousands of people, others only a few dozen. Many show a link without proving a cause. In December 2026 we reviewed every habit: we replaced weak references and removed claims we could not support."
            },
            {
              "q": "What did the Harvard Study of Adult Development find?",
              "a": "The study has followed 724 men since 1938, then their families. Those who were most satisfied with their relationships at 50 were the healthiest at 80, and this predicted their health better than their cholesterol did. The original participants were all white American men, which limits how far the results apply."
            },
            {
              "q": "How long does it take to form a new habit?",
              "a": "The popular claim that habits take 21 days is a myth with no scientific basis. The most cited study on habit formation (Lally et al., European Journal of Social Psychology, 2010) found that automaticity develops between 18 and 254 days, with a median around 66 days. That spread is why tinywell sets no deadline: you tick a habit when it feels settled to you. Missing the odd day did not prevent habits from forming."
            },
            {
              "q": "Can improving tiny daily habits really affect mental health?",
              "a": "Studies point that way, with limits. A 2018 analysis in The Lancet Psychiatry covering 1.2 million American adults found that people who exercised reported 43% fewer days of poor mental health. That is an association, not proof that exercise alone caused it. Trials of mindfulness programmes found a moderate drop in anxiety (Goyal et al., 2014)."
            }
          ]
        },
        {
          "id": "results",
          "label": "Results",
          "faqs": [
            {
              "q": "How quickly will I see results?",
              "a": "It varies from person to person and from habit to habit, so we promise no date. As a reference point, Lally et al. (2010) saw habits become automatic after 18 to 254 days. Regularity matters more than intensity."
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
              "a": "Nothing. All 8 pillars, all 32 habits and all the sources are open to everyone, with no account and no card."
            },
            {
              "q": "Where is my data kept?",
              "a": "In your browser, on your device. There is no account and nothing you tick is sent to us. The other side of that: if you clear your browser data or switch devices, your progress does not follow. You can export it as a CSV file from Settings."
            }
          ]
        }
      ],
      "ctaTitle": "Ready to try one?",
      "ctaSub": "Open a pillar, pick a habit, start today.",
      "ctaBtn": "Open the app"
    }
  },
  "fr": {
    "blog": {
      "title": "La recherche, traduite.",
      "sub": "La recherche derrière les habitudes, écrite pour tout le monde, pas pour les spécialistes.",
      "related": "Habitude liée :",
      "posts": [
        {
          "habitId": "w4h1",
          "title": "L'étude qui cherche depuis 1938 ce qui fait une bonne vie",
          "excerpt": "Depuis 1938, Harvard suit 724 hommes, puis leurs familles. Les plus satisfaits de leurs relations à 50 ans étaient en meilleure santé à 80 ans, et cela en disait plus sur leur santé future que leur cholestérol. Les participants étaient tous des Américains blancs : tout ne vaut donc pas pour tout le monde.",
          "author": "Waldinger & Schulz, The Good Life, 2023"
        },
        {
          "habitId": "w3h2",
          "title": "Une lettre de remerciement, et ce qu'elle change vraiment",
          "excerpt": "En 2005, l'équipe de Seligman a comparé plusieurs exercices courts. Remettre en personne une lettre de remerciement donnait le plus grand gain de bonheur, mais il s'estompait plus vite que celui des trois bonnes choses notées chaque soir. Une réplication a aussi vu le bonheur augmenter, mais pas plus qu'avec l'exercice de comparaison.",
          "author": "Seligman et al., American Psychologist, 2005"
        },
        {
          "habitId": "w6h1",
          "title": "Exercice et moral : ce que disent 1,2 million d'adultes",
          "excerpt": "Parmi 1,2 million d'adultes américains, ceux qui faisaient de l'exercice déclaraient 43 % de mauvais jours de santé mentale en moins sur un mois. Le lien était le plus fort autour de 45 minutes, trois à cinq fois par semaine. C'est un lien, pas une preuve : aller bien aide aussi à bouger.",
          "author": "Chekroud et al., The Lancet Psychiatry, 2018"
        },
        {
          "habitId": "w1h1",
          "title": "La lumière du matin, pour mieux s'endormir le soir",
          "excerpt": "Pendant une semaine, 109 employés de bureau ont porté un capteur de lumière. Ceux qui en recevaient le plus le matin s'endormaient plus vite le soir, surtout en hiver. C'est une des rares habitudes qui ne coûte rien et commence par un pas dehors.",
          "author": "Figueiro et al., Sleep Health, 2017"
        }
      ]
    },
    "faq": {
      "title": "Questions fréquentes",
      "sub": "Le fonctionnement des piliers, l'origine de la science et ce que deviennent tes données.",
      "categories": [
        {
          "id": "program",
          "label": "Le programme",
          "faqs": [
            {
              "q": "Qu'est-ce que tinywell et comment ça fonctionne ?",
              "a": "tinywell réunit 32 micro-habitudes en 8 piliers de 4. Tu ouvres le pilier qui t'attire, tu lis une habitude et tu l'essaies. Quand elle est devenue la tienne, tu la coches. Quand les quatre habitudes d'un pilier sont cochées, le pilier est validé."
            },
            {
              "q": "Combien de temps prennent les habitudes ?",
              "a": "La plupart des habitudes prennent entre 2 et 15 minutes, réparties sur la journée et non en un seul bloc. Beaucoup remplacent quelque chose que tu fais déjà, comme faire défiler ton téléphone. Tu choisis combien tu en prends, donc le temps que tu y passes."
            },
            {
              "q": "Puis-je aller à mon rythme, ou sauter des piliers ?",
              "a": "Oui. Il n'y a ni calendrier ni échéance, et les 8 piliers sont ouverts dès le départ, dans l'ordre que tu veux. Un conseil : n'en prends pas trop à la fois. BJ Fogg, qui étudie les habitudes à Stanford, recommande de commencer tout petit."
            },
            {
              "q": "En quoi tinywell est-il différent des autres apps d'habitudes ?",
              "a": "Trois choses. Chaque habitude cite sa source, que tu peux ouvrir depuis l'app. Chaque habitude a son explication et son mode d'emploi, pas seulement une case à cocher. Et rien ne te presse : ni série, ni compte à rebours, ni rappel."
            },
            {
              "q": "Ai-je besoin d'équipement particulier ou d'une expérience préalable ?",
              "a": "Presque rien : un carnet, un réveil et des chaussures confortables suffisent. Pas de salle de sport, pas de coussin de méditation, pas de compléments alimentaires. Le programme est fait pour les personnes qui démarrent de zéro."
            }
          ]
        },
        {
          "id": "science",
          "label": "La science",
          "faqs": [
            {
              "q": "La science derrière tinywell est-elle solide ?",
              "a": "Cela dépend, et chaque fiche le dit. Sur les 32 sources, 31 sont des études publiées et une est un livre. Certaines études réunissent des milliers de personnes, d'autres seulement quelques dizaines. Beaucoup montrent un lien sans prouver une cause. En décembre 2026, nous avons relu chaque fiche : nous avons remplacé les références fragiles et retiré les affirmations que nous ne pouvions pas appuyer."
            },
            {
              "q": "Qu'a révélé l'étude Harvard sur le développement adulte ?",
              "a": "Depuis 1938, l'étude suit 724 hommes, puis leurs familles. Les plus satisfaits de leurs relations à 50 ans étaient en meilleure santé à 80 ans, et cela prédisait mieux leur santé que leur cholestérol. Les premiers participants étaient tous des Américains blancs, ce qui limite la portée des résultats."
            },
            {
              "q": "Combien de temps faut-il pour former une nouvelle habitude ?",
              "a": "La croyance populaire selon laquelle les habitudes prennent 21 jours est un mythe sans fondement scientifique. L'étude la plus citée sur la formation des habitudes (Lally et al., European Journal of Social Psychology, 2010) a montré que l'automaticité se développe entre 18 et 254 jours, avec une médiane autour de 66 jours. C'est pour cela que tinywell ne fixe aucune échéance : tu coches une habitude quand tu la sens installée. Rater un jour de temps en temps n'a pas empêché les habitudes de se former."
            },
            {
              "q": "De petites habitudes quotidiennes peuvent-elles vraiment améliorer la santé mentale ?",
              "a": "Les études vont dans ce sens, avec des limites. Une analyse de 2018 dans The Lancet Psychiatry, portant sur 1,2 million d'adultes américains, montre que les personnes qui font de l'exercice déclarent 43 % de mauvais jours de santé mentale en moins. C'est une association, pas la preuve que l'exercice en est la seule cause. Des essais sur la pleine conscience ont trouvé une baisse modérée de l'anxiété (Goyal et al., 2014)."
            }
          ]
        },
        {
          "id": "results",
          "label": "Résultats",
          "faqs": [
            {
              "q": "À quelle vitesse vais-je voir des résultats ?",
              "a": "Cela varie selon les personnes et les habitudes, donc nous ne promettons aucune date. Un repère : Lally et al. (2010) ont vu des habitudes devenir automatiques après 18 à 254 jours. La régularité compte plus que l'intensité."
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
              "a": "Rien. Les 8 piliers, les 32 habitudes et toutes les sources sont ouverts à tout le monde, sans compte ni carte bancaire."
            },
            {
              "q": "Où sont gardées mes données ?",
              "a": "Dans ton navigateur, sur ton appareil. Il n'y a pas de compte, et rien de ce que tu coches ne nous est envoyé. En contrepartie, si tu effaces les données du navigateur ou changes d'appareil, ta progression ne suit pas. Tu peux l'exporter en fichier CSV depuis les Réglages."
            }
          ]
        }
      ],
      "ctaTitle": "Envie d'en essayer une ?",
      "ctaSub": "Ouvre un pilier, choisis une habitude, commence aujourd'hui.",
      "ctaBtn": "Ouvrir l'app"
    }
  }
};

export const pagesFor = (lang) => PAGES[lang] || PAGES.en;
