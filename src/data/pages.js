// Pricing, Blog and FAQ content — carried over from the previous build and
// re-laid-out in the Grove design. Emoji and per-plan hex colours are gone;
// everything renders on the design tokens now.

export const PAGES = {
  en: {
    "pricing": {
      "kicker": "Pricing",
      "title": "Start free. Upgrade when you feel it working.",
      "sub": "No dark patterns. Cancel anytime. Backed by science.",
      "monthly": "Monthly",
      "annual": "Annual (save 38%)",
      "popular": "Most popular",
      "plans": [
        {
          "id": "free",
          "name": "Starter",
          "price": "Free",
          "period": "",
          "cta": "Start free",
          "desc": "Discover the first two weeks. No card required.",
          "highlight": false,
          "features": [
            {
              "ok": true,
              "text": "Weeks 1 & 2 of the 8-week program"
            },
            {
              "ok": true,
              "text": "Interactive checklist"
            },
            {
              "ok": true,
              "text": "Scientific benefit notes & sources"
            },
            {
              "ok": false,
              "text": "Weeks 3-8 unlocked"
            },
            {
              "ok": false,
              "text": "Progress tracking & streaks"
            },
            {
              "ok": false,
              "text": "Weekly science digest"
            },
            {
              "ok": false,
              "text": "Community access"
            },
            {
              "ok": false,
              "text": "Personalised habit stack"
            }
          ]
        },
        {
          "id": "pro",
          "name": "Pro",
          "price": "€7.99",
          "period": "/month",
          "cta": "Start 7-day trial",
          "desc": "The full 8-week program. Cancel anytime.",
          "highlight": true,
          "features": [
            {
              "ok": true,
              "text": "All 8 weeks unlocked"
            },
            {
              "ok": true,
              "text": "Interactive checklist + streaks"
            },
            {
              "ok": true,
              "text": "Full science notes, how-to guides & sources"
            },
            {
              "ok": true,
              "text": "Weekly science digest (email)"
            },
            {
              "ok": true,
              "text": "Progress dashboard"
            },
            {
              "ok": false,
              "text": "Community access"
            },
            {
              "ok": false,
              "text": "Personalised habit stack"
            },
            {
              "ok": false,
              "text": "Monthly group webinar"
            }
          ]
        },
        {
          "id": "annual",
          "name": "Pro Annual",
          "price": "€59",
          "period": "/year",
          "cta": "Best value — save 38%",
          "desc": "Commit to your year. Pay once, transform fully.",
          "highlight": false,
          "features": [
            {
              "ok": true,
              "text": "Everything in Pro"
            },
            {
              "ok": true,
              "text": "Private community access"
            },
            {
              "ok": true,
              "text": "Personalised habit stack (quiz)"
            },
            {
              "ok": true,
              "text": "Monthly group science webinar"
            },
            {
              "ok": true,
              "text": "Priority support"
            },
            {
              "ok": true,
              "text": "Early access to new programs"
            },
            {
              "ok": true,
              "text": "Downloadable PDF program guide"
            },
            {
              "ok": true,
              "text": "Annual progress review"
            }
          ]
        }
      ],
      "trust": [
        {
          "title": "Secure & private",
          "sub": "No data sold. Ever."
        },
        {
          "title": "Cancel anytime",
          "sub": "No lock-in, no dark patterns"
        },
        {
          "title": "Evidence-based",
          "sub": "Every habit is peer-reviewed"
        },
        {
          "title": "Real support",
          "sub": "Human answers within 24h"
        }
      ]
    },
    "blog": {
      "title": "Research, translated.",
      "sub": "The peer-reviewed science behind every habit — written for humans, not academics.",
      "featured": "Featured",
      "related": "Related habit in your program",
      "posts": [
        {
          "id": 1,
          "tag": "HARVARD RESEARCH",
          "readTime": "5 min read",
          "title": "The 80-Year Study That Proved Relationships Beat Everything Else",
          "excerpt": "When Harvard researchers followed 724 men from 1938 to the end of their lives, they found that the quality of relationships at age 50 predicted health and happiness at 80 better than cholesterol levels, income or IQ.",
          "author": "Waldinger & Schulz, The Good Life, 2023",
          "related": "Week 4 — Social Vitality: One deep conversation daily — the direct application of the Harvard Good Life findings."
        },
        {
          "id": 2,
          "tag": "GGIA BERKELEY",
          "readTime": "4 min read",
          "title": "Why a Gratitude Letter Is the Highest-Return 20 Minutes of Your Week",
          "excerpt": "In Seligman's 2005 landmark study, the gratitude letter produced the largest and most durable increase in wellbeing of all positive psychology interventions tested — larger than meditation, larger than goal-setting.",
          "author": "Seligman et al., American Psychologist 2005",
          "related": "Week 3 — Gratitude Architecture: Write one gratitude letter this week — the exact Seligman protocol, with in-app how-to guide."
        },
        {
          "id": 3,
          "tag": "NEUROSCIENCE",
          "readTime": "6 min read",
          "title": "Your Brain on Exercise: Why 20 Minutes Rivals Antidepressants",
          "excerpt": "A 2018 Lancet Psychiatry analysis of 1.2 million Americans found that people who exercised had 43% fewer bad mental health days per month — a stronger effect than socioeconomic factors.",
          "author": "Chekroud et al., The Lancet Psychiatry 2018",
          "related": "Week 6 — Movement & Resilience: Aerobic exercise 3x per week — designed around the Lancet dosage findings."
        },
        {
          "id": 4,
          "tag": "CIRCADIAN SCIENCE",
          "readTime": "3 min read",
          "title": "The Free Habit That Resets Your Entire Biology in 10 Minutes",
          "excerpt": "Morning light exposure within 30 minutes of waking activates melanopsin-containing retinal cells, triggering a cortisol pulse that sets your circadian clock for the next 24 hours.",
          "author": "Huberman Lab / Leproult & Van Cauter, Sleep 2010",
          "related": "Week 1 — Circadian Foundations: Morning light in first 30 min — the most impactful zero-cost habit in the entire program."
        }
      ],
      "newsletterTitle": "One study. One habit. Every Monday.",
      "newsletterSub": "Free for everyone. Pro members get the full analysis with practical protocol.",
      "newsletterPlaceholder": "Your email"
    },
    "faq": {
      "title": "Frequently Asked Questions",
      "sub": "Everything you need to know about tinywell — the science-backed habit program rooted in Harvard, GGIA Berkeley and peer-reviewed research.",
      "categories": [
        {
          "id": "program",
          "label": "The Program",
          "faqs": [
            {
              "q": "What is tinywell and how does it work?",
              "a": "tinywell is an 8-week science-backed habit program built around the concept of tiny habits — micro-behaviours so small they require almost no motivation. Each week introduces 4 new habits drawn from peer-reviewed research (Harvard, GGIA Berkeley, Stanford, The Lancet). You tick habits daily, unlock science notes, and build a permanent wellbeing stack week by week."
            },
            {
              "q": "How much time does the program require each day?",
              "a": "Most habits take 2 to 15 minutes. The full daily stack in peak weeks (weeks 5–6) adds up to roughly 30–40 minutes — but spread across the day, not in one block. Many habits replace existing behaviours (phone scrolling, commute time) rather than adding new slots. Week 1 requires less than 10 minutes per day."
            },
            {
              "q": "Can I do the program at my own pace?",
              "a": "Yes. The 8-week structure is a guide, not a constraint. If you want to spend two weeks on a single module, the app supports that. The only rule backed by research is that you should not rush: BJ Fogg's Stanford data shows introducing too many habits at once is the primary cause of relapse."
            },
            {
              "q": "What makes tinywell different from other habit-tracking apps?",
              "a": "Three things: (1) Every habit links to a specific peer-reviewed study — sources are clickable in-app. (2) The program is sequential and progressive, not a random habit library. (3) Each habit includes a science explanation, a practical how-to guide, and a research source — not just a reminder. Most apps track behaviour. tinywell explains why the behaviour works at a neurological level."
            },
            {
              "q": "Do I need any equipment or prior experience?",
              "a": "None. Every habit in the program is designed to work with what you already have: a bed, a window, a notebook, and 10 minutes. There is no gym, no meditation cushion, and no supplements required. The program is designed for people starting from zero."
            }
          ]
        },
        {
          "id": "science",
          "label": "The Science",
          "faqs": [
            {
              "q": "Is the science behind tinywell genuinely peer-reviewed?",
              "a": "Yes. Every habit in the program links to a named study published in a peer-reviewed journal — including Science Advances, The Lancet Psychiatry, JAMA Internal Medicine, PNAS, and the Journal of Personality and Social Psychology. Sources are visible and clickable in-app. We draw primarily from GGIA Berkeley, the Harvard Study of Adult Development, Stanford Behaviour Design Lab, and Harvard/MGH neuroscience research."
            },
            {
              "q": "What did the Harvard Study of Adult Development find?",
              "a": "The Harvard Study of Adult Development — the longest-running study of adult life ever conducted, following 724 men and then their families over 80 years — found that the quality of close relationships is the single strongest predictor of health and happiness in later life. It outperformed income, IQ, social class, and even physical health metrics. This is the scientific foundation of tinywell's Week 4 module on Social Vitality."
            },
            {
              "q": "What is GGIA Berkeley and why does tinywell use its research?",
              "a": "GGIA stands for the Greater Good in Action lab at UC Berkeley. It is one of the world's leading research centres on gratitude, awe, compassion, and prosocial behaviour. Its gratitude practices — including the gratitude letter and daily specific gratitudes — have been replicated dozens of times and produce effect sizes rivalling CBT for mild depression. tinywell's Week 3 module is built directly from GGIA's validated protocols."
            },
            {
              "q": "How long does it take to form a new habit?",
              "a": "The popular claim that habits take 21 days is a myth with no scientific basis. The most cited study on habit formation (Lally et al., European Journal of Social Psychology, 2010) found that automaticity develops between 18 and 254 days, with a median around 66 days — which is exactly why tinywell runs for 8 weeks. Critically, missing occasional days did not prevent habit formation, which is why the program never penalises skipped days."
            },
            {
              "q": "Can improving tiny daily habits really affect mental health?",
              "a": "The evidence is unambiguous. A 2018 analysis published in The Lancet Psychiatry covering 1.2 million Americans found that exercise alone reduced self-reported poor mental health days by 43%. A 2014 JAMA Internal Medicine meta-analysis of mindfulness programs showed a 38% reduction in anxiety symptoms. Gratitude journalling over 3 weeks produces measurable increases in wellbeing that persist for months (Emmons & McCullough, 2003). Small habits, consistently practised, produce large neurological changes."
            }
          ]
        },
        {
          "id": "results",
          "label": "Results",
          "faqs": [
            {
              "q": "How quickly will I see results from the program?",
              "a": "Most users report a noticeable shift in energy and mood within the first two weeks — primarily from the circadian and sleep habits in Week 1. Measurable reductions in anxiety typically appear around weeks 4–5, consistent with MBSR research timelines. Structural brain changes (increased prefrontal grey matter, reduced amygdala volume) have been documented after 8 weeks of daily meditation (Holzel et al., 2011, Harvard/MGH). The key is consistency over intensity."
            },
            {
              "q": "What if I miss a day or fall off the program?",
              "a": "Nothing happens. The program is designed for real life, not perfect conditions. Lally et al.'s habit formation research confirms that missing occasional days does not break the automaticity process — you simply continue from where you stopped. tinywell never shows guilt-inducing streaks lost, and the program never resets. You pick up where you left off."
            },
            {
              "q": "Does tinywell work for stress, anxiety, and burnout?",
              "a": "The habits in weeks 1–5 — circadian anchoring, 4-7-8 breathing, mindfulness, nature exposure, and digital detox — are all individually validated for stress and anxiety reduction in peer-reviewed trials. tinywell is not a medical product and does not replace professional mental health support. However, the lifestyle interventions it teaches are the same ones recommended in UK NICE guidelines and recommended by organisations including the NHS and the American Psychological Association."
            },
            {
              "q": "I have tried habit apps before and they never stick. Why would this be different?",
              "a": "Most habit apps fail for three reasons: they require too much willpower, they do not explain why a behaviour matters, and they create guilt when users miss days. tinywell addresses all three: habits are designed to require near-zero willpower (BJ Fogg's tiny habits methodology); every habit includes a neuroscience explanation that creates intrinsic motivation; and the program explicitly rejects streak-based guilt. The science of habit stacking — not app design — is what drives retention."
            }
          ]
        },
        {
          "id": "pricing",
          "label": "Pricing & Account",
          "faqs": [
            {
              "q": "How much does tinywell cost?",
              "a": "tinywell is free to start — Weeks 1 and 2 of the program are fully accessible with no payment required. The Pro plan (full 8-week program, science digests, progress dashboard) costs €7.99/month. The Annual plan includes everything in Pro plus community access, a personalised habit stack, and monthly webinars for €59/year — equivalent to €4.92/month, a 38% saving over monthly billing."
            },
            {
              "q": "Is there a free trial for the Pro plan?",
              "a": "Yes. The Pro plan includes a 7-day free trial. You can access the full 8-week program immediately, and your card is not charged until the trial ends. You can cancel at any time before the trial period ends with no charge."
            },
            {
              "q": "Can I cancel my subscription at any time?",
              "a": "Yes, with no conditions, no cancellation fees, and no dark patterns. You can cancel from your account settings at any time. If you cancel a monthly plan, you retain Pro access until the end of your current billing period. We do not send guilt emails when you cancel."
            },
            {
              "q": "What is the difference between the Free, Pro and Annual plans?",
              "a": "Free gives you Weeks 1 and 2, the interactive checklist, and the scientific sources. Pro unlocks all 8 weeks, streaks, the weekly science digest by email, and the full progress dashboard. Annual includes everything in Pro plus the private community, a personalised habit quiz, monthly group science webinars, and the downloadable PDF guide."
            },
            {
              "q": "Is my personal data safe?",
              "a": "Yes. tinywell does not sell user data to any third party, ever. Habit data stays on your device and in your account. We do not serve ads, do not share data with advertisers, and are built on infrastructure compliant with GDPR. For detailed information, see our Privacy Policy."
            }
          ]
        }
      ],
      "ctaTitle": "Still have a question?",
      "ctaSub": "We answer every message personally.",
      "ctaBtn": "Start free — no card needed →"
    }
  },
  fr: {
    "pricing": {
      "kicker": "Tarifs",
      "title": "Commence gratuitement. Upgrade quand tu le ressens.",
      "sub": "Aucun dark pattern. Résiliation à tout moment. Fondé sur la science.",
      "monthly": "Mensuel",
      "annual": "Annuel (économise 38%)",
      "popular": "Le plus populaire",
      "plans": [
        {
          "id": "free",
          "name": "Starter",
          "price": "Gratuit",
          "period": "",
          "cta": "Commencer gratuitement",
          "desc": "Découvre les deux premières semaines. Sans carte bancaire.",
          "highlight": false,
          "features": [
            {
              "ok": true,
              "text": "Semaines 1 & 2 du programme"
            },
            {
              "ok": true,
              "text": "Checklist interactive"
            },
            {
              "ok": true,
              "text": "Notes scientifiques & sources"
            },
            {
              "ok": false,
              "text": "Semaines 3-8 débloquées"
            },
            {
              "ok": false,
              "text": "Suivi de progression & séries"
            },
            {
              "ok": false,
              "text": "Digest hebdomadaire"
            },
            {
              "ok": false,
              "text": "Accès communauté"
            },
            {
              "ok": false,
              "text": "Pile d'habitudes personnalisée"
            }
          ]
        },
        {
          "id": "pro",
          "name": "Pro",
          "price": "7,99€",
          "period": "/mois",
          "cta": "Essai gratuit 7 jours",
          "desc": "Le programme complet 8 semaines. Résiliation à tout moment.",
          "highlight": true,
          "features": [
            {
              "ok": true,
              "text": "Les 8 semaines débloquées"
            },
            {
              "ok": true,
              "text": "Checklist interactive + séries"
            },
            {
              "ok": true,
              "text": "Notes scientifiques, guides & sources"
            },
            {
              "ok": true,
              "text": "Digest hebdomadaire (email)"
            },
            {
              "ok": true,
              "text": "Tableau de progression"
            },
            {
              "ok": false,
              "text": "Accès communauté"
            },
            {
              "ok": false,
              "text": "Pile d'habitudes personnalisée"
            },
            {
              "ok": false,
              "text": "Webinaire mensuel"
            }
          ]
        },
        {
          "id": "annual",
          "name": "Pro Annuel",
          "price": "59€",
          "period": "/an",
          "cta": "Meilleur prix — économise 38%",
          "desc": "Engage-toi pour l'année. Un seul paiement.",
          "highlight": false,
          "features": [
            {
              "ok": true,
              "text": "Tout ce qui est dans Pro"
            },
            {
              "ok": true,
              "text": "Accès communauté privée"
            },
            {
              "ok": true,
              "text": "Pile d'habitudes personnalisée (quiz)"
            },
            {
              "ok": true,
              "text": "Webinaire science mensuel"
            },
            {
              "ok": true,
              "text": "Support prioritaire"
            },
            {
              "ok": true,
              "text": "Accès anticipé aux nouveaux programmes"
            },
            {
              "ok": true,
              "text": "Guide PDF téléchargeable"
            },
            {
              "ok": true,
              "text": "Bilan annuel de progression"
            }
          ]
        }
      ],
      "trust": [
        {
          "title": "Sécurisé & privé",
          "sub": "Aucune donnée vendue. Jamais."
        },
        {
          "title": "Résiliation libre",
          "sub": "Aucun engagement, aucun dark pattern"
        },
        {
          "title": "Fondé sur les preuves",
          "sub": "Chaque habitude est peer-reviewed"
        },
        {
          "title": "Support humain",
          "sub": "Réponse humaine en moins de 24h"
        }
      ]
    },
    "blog": {
      "title": "La recherche, traduite.",
      "sub": "La science peer-reviewed derrière chaque habitude — écrite pour les humains, pas les académiques.",
      "featured": "À la une",
      "related": "Habitude liée dans ton programme",
      "posts": [
        {
          "id": 1,
          "tag": "RECHERCHE HARVARD",
          "readTime": "5 min",
          "title": "L'étude de 80 ans qui a prouvé que les relations battent tout le reste",
          "excerpt": "Quand des chercheurs de Harvard ont suivi 724 hommes de 1938 jusqu'à la fin de leur vie, ils ont découvert que la qualité des relations à 50 ans prédisait mieux la santé et le bonheur à 80 ans que le cholestérol, le revenu ou le QI.",
          "author": "Waldinger & Schulz, The Good Life, 2023",
          "related": "Semaine 4 — Vitalité Sociale : Une conversation profonde par jour — l'application directe des conclusions Harvard Good Life."
        },
        {
          "id": 2,
          "tag": "GGIA BERKELEY",
          "readTime": "4 min",
          "title": "Pourquoi une lettre de gratitude est les 20 minutes les plus rentables de ta semaine",
          "excerpt": "Dans l'étude phare de Seligman en 2005, la lettre de gratitude a produit la plus grande et la plus durable augmentation du bien-être de toutes les interventions testées — plus grande que la méditation et la pleine conscience.",
          "author": "Seligman et al., American Psychologist 2005",
          "related": "Semaine 3 — Architecture de la Gratitude : Écrire une lettre de gratitude cette semaine — le protocole Seligman exact avec guide pratique."
        },
        {
          "id": 3,
          "tag": "NEUROSCIENCES",
          "readTime": "6 min",
          "title": "Ton cerveau à l'exercice : pourquoi 20 minutes rivalisent avec les antidépresseurs",
          "excerpt": "Une analyse Lancet Psychiatry 2018 sur 1,2 million d'Américains a révélé que les personnes qui faisaient de l'exercice avaient 43% de jours de mauvaise santé mentale en moins — un effet plus fort que les facteurs socioéconomiques.",
          "author": "Chekroud et al., The Lancet Psychiatry 2018",
          "related": "Semaine 6 — Mouvement & Résilience : Exercice aérobie 3x par semaine — conçu autour des dosages Lancet."
        },
        {
          "id": 4,
          "tag": "SCIENCE CIRCADIENNE",
          "readTime": "3 min",
          "title": "L'habitude gratuite qui réinitialise toute ta biologie en 10 minutes",
          "excerpt": "L'exposition à la lumière matinale dans les 30 minutes suivant le réveil active les cellules rétiniennes contenant de la mélanopsine, déclenchant une impulsion de cortisol qui règle ton horloge circadienne pour les prochaines 24 heures.",
          "author": "Huberman Lab / Leproult & Van Cauter, Sleep 2010",
          "related": "Semaine 1 — Fondations Circadiennes : Lumière naturelle dans les 30 premières minutes — l'habitude à impact le plus élevé de tout le programme."
        }
      ],
      "newsletterTitle": "Une étude. Une habitude. Chaque lundi.",
      "newsletterSub": "Gratuit pour tous. Les membres Pro reçoivent l'analyse complète avec le protocole pratique.",
      "newsletterPlaceholder": "Ton adresse email"
    },
    "faq": {
      "title": "Questions fréquemment posées",
      "sub": "Tout ce que tu dois savoir sur tinywell — le programme d'habitudes fondé sur Harvard, le GGIA Berkeley et la recherche peer-reviewed.",
      "categories": [
        {
          "id": "program",
          "label": "Le Programme",
          "faqs": [
            {
              "q": "Qu'est-ce que tinywell et comment ça fonctionne ?",
              "a": "tinywell est un programme d'habitudes de 8 semaines fondé sur la science des micro-habitudes — des comportements si petits qu'ils ne nécessitent presque aucune motivation. Chaque semaine introduit 4 nouvelles habitudes issues de la recherche peer-reviewed (Harvard, GGIA Berkeley, Stanford, The Lancet). Tu coches les habitudes au quotidien, accèdes aux notes scientifiques, et construis progressivement une pile d'habitudes permanente."
            },
            {
              "q": "Combien de temps le programme demande-t-il chaque jour ?",
              "a": "La plupart des habitudes prennent entre 2 et 15 minutes. La pile quotidienne complète en semaines de pointe (semaines 5–6) représente environ 30–40 minutes — réparties sur la journée, pas en un seul bloc. Beaucoup d'habitudes remplacent des comportements existants (scroll du téléphone, temps de trajet) plutôt que d'ajouter de nouvelles plages. La semaine 1 nécessite moins de 10 minutes par jour."
            },
            {
              "q": "Puis-je faire le programme à mon propre rythme ?",
              "a": "Oui. La structure de 8 semaines est un guide, pas une contrainte. Si tu veux passer deux semaines sur un seul module, l'app le supporte. La seule règle validée par la recherche : ne pas se précipiter. Les données de BJ Fogg à Stanford montrent qu'introduire trop d'habitudes à la fois est la principale cause de rechute."
            },
            {
              "q": "En quoi tinywell est-il différent des autres apps d'habitudes ?",
              "a": "Trois choses : (1) Chaque habitude renvoie à une étude peer-reviewed spécifique — les sources sont cliquables dans l'app. (2) Le programme est séquentiel et progressif, pas une bibliothèque d'habitudes aléatoires. (3) Chaque habitude inclut une explication scientifique, un guide pratique et une source de recherche — pas seulement un rappel. La plupart des apps suivent un comportement. tinywell explique pourquoi ce comportement fonctionne au niveau neurologique."
            },
            {
              "q": "Ai-je besoin d'équipement particulier ou d'une expérience préalable ?",
              "a": "Aucun. Chaque habitude du programme est conçue pour fonctionner avec ce que tu as déjà : un lit, une fenêtre, un carnet et 10 minutes. Pas de salle de sport, pas de coussin de méditation, pas de compléments alimentaires. Le programme est conçu pour les personnes qui démarrent de zéro."
            }
          ]
        },
        {
          "id": "science",
          "label": "La Science",
          "faqs": [
            {
              "q": "La science derrière tinywell est-elle réellement peer-reviewed ?",
              "a": "Oui. Chaque habitude du programme renvoie à une étude nommée publiée dans une revue peer-reviewed — dont Science Advances, The Lancet Psychiatry, JAMA Internal Medicine, PNAS et le Journal of Personality and Social Psychology. Les sources sont visibles et cliquables dans l'app. Nous nous appuyons principalement sur le GGIA Berkeley, l'Étude Harvard sur le développement adulte, le Stanford Behaviour Design Lab et la recherche en neurosciences de Harvard/MGH."
            },
            {
              "q": "Qu'a révélé l'étude Harvard sur le développement adulte ?",
              "a": "L'étude Harvard sur le développement adulte — la plus longue étude sur la vie adulte jamais conduite, suivant 724 hommes puis leurs familles sur 80 ans — a montré que la qualité des relations proches est le prédicteur le plus puissant de la santé et du bonheur à un âge avancé. Elle surpasse le revenu, le QI, la classe sociale et même les indicateurs de santé physique. C'est le fondement scientifique du module Semaine 4 de tinywell sur la Vitalité Sociale."
            },
            {
              "q": "Qu'est-ce que le GGIA Berkeley et pourquoi tinywell utilise ses recherches ?",
              "a": "GGIA signifie Greater Good in Action, le laboratoire de recherche de l'UC Berkeley. C'est l'un des principaux centres mondiaux sur la gratitude, l'émerveillement, la compassion et le comportement prosocial. Ses pratiques de gratitude — dont la lettre de gratitude et les gratitudes quotidiennes spécifiques — ont été répliquées des dizaines de fois et produisent des tailles d'effet comparables à la TCC pour la dépression légère. Le module Semaine 3 de tinywell est construit directement sur les protocoles validés du GGIA."
            },
            {
              "q": "Combien de temps faut-il pour former une nouvelle habitude ?",
              "a": "La croyance populaire selon laquelle les habitudes prennent 21 jours est un mythe sans fondement scientifique. L'étude la plus citée sur la formation des habitudes (Lally et al., European Journal of Social Psychology, 2010) a montré que l'automaticité se développe entre 18 et 254 jours, avec une médiane autour de 66 jours — ce qui explique précisément pourquoi tinywell dure 8 semaines. Critiquement, rater des jours occasionnellement n'a pas empêché la formation des habitudes."
            },
            {
              "q": "De petites habitudes quotidiennes peuvent-elles vraiment améliorer la santé mentale ?",
              "a": "Les preuves sont sans ambiguïté. Une analyse 2018 dans The Lancet Psychiatry portant sur 1,2 million d'Américains a montré que l'exercice seul réduisait les jours de mauvaise santé mentale de 43%. Une méta-analyse JAMA 2014 sur les programmes de pleine conscience a montré une réduction de 38% des symptômes d'anxiété. Le journal de gratitude sur 3 semaines produit des augmentations mesurables du bien-être qui persistent pendant des mois (Emmons & McCullough, 2003). De petites habitudes, pratiquées régulièrement, produisent de grands changements neurologiques."
            }
          ]
        },
        {
          "id": "results",
          "label": "Résultats",
          "faqs": [
            {
              "q": "À quelle vitesse vais-je voir des résultats ?",
              "a": "La plupart des utilisateurs rapportent un changement notable dans l'énergie et l'humeur dans les deux premières semaines — principalement grâce aux habitudes circadiennes et de sommeil de la Semaine 1. Des réductions mesurables de l'anxiété apparaissent généralement autour des semaines 4–5, conformément aux délais de la recherche MBSR. Des changements structurels du cerveau ont été documentés après 8 semaines de méditation quotidienne (Holzel et al., 2011, Harvard/MGH). La clé est la régularité plutôt que l'intensité."
            },
            {
              "q": "Et si je rate un jour ou que je décroche du programme ?",
              "a": "Rien ne se passe. Le programme est conçu pour la vraie vie, pas pour des conditions parfaites. La recherche de Lally et al. sur la formation des habitudes confirme que rater des jours occasionnels ne brise pas le processus d'automaticité — tu continues simplement là où tu t'es arrêté. tinywell n'affiche jamais de séries perdues culpabilisantes, et le programme ne se réinitialise jamais."
            },
            {
              "q": "tinywell fonctionne-t-il pour le stress, l'anxiété et le burnout ?",
              "a": "Les habitudes des semaines 1 à 5 — ancrage circadien, respiration 4-7-8, pleine conscience, exposition à la nature et détox numérique — sont toutes validées individuellement pour la réduction du stress et de l'anxiété dans des essais peer-reviewed. tinywell n'est pas un produit médical et ne remplace pas un soutien professionnel en santé mentale. Cependant, les interventions de style de vie qu'il enseigne sont les mêmes que celles recommandées dans les guidelines NICE britanniques."
            },
            {
              "q": "J'ai déjà essayé des apps d'habitudes et ça n'a jamais tenu. Pourquoi ce serait différent ?",
              "a": "La plupart des apps d'habitudes échouent pour trois raisons : elles demandent trop de volonté, elles n'expliquent pas pourquoi un comportement compte, et elles créent de la culpabilité quand on rate des jours. tinywell répond aux trois : les habitudes sont conçues pour nécessiter presque zéro volonté (méthodologie tiny habits de BJ Fogg) ; chaque habitude inclut une explication neuroscientifique qui crée une motivation intrinsèque ; et le programme rejette explicitement la culpabilité basée sur les séries."
            }
          ]
        },
        {
          "id": "pricing",
          "label": "Tarifs & Compte",
          "faqs": [
            {
              "q": "Combien coûte tinywell ?",
              "a": "tinywell est gratuit pour commencer — les Semaines 1 et 2 du programme sont entièrement accessibles sans paiement. Le plan Pro (programme complet 8 semaines, digest scientifiques, tableau de progression) coûte 7,99€/mois. Le plan Annuel inclut tout dans Pro plus l'accès communauté, une pile d'habitudes personnalisée et des webinaires mensuels pour 59€/an — soit 4,92€/mois, une économie de 38% par rapport à la facturation mensuelle."
            },
            {
              "q": "Y a-t-il un essai gratuit pour le plan Pro ?",
              "a": "Oui. Le plan Pro inclut un essai gratuit de 7 jours. Tu accèdes immédiatement au programme complet de 8 semaines, et ta carte n'est pas débitée avant la fin de l'essai. Tu peux annuler à tout moment avant la fin de la période d'essai sans aucun frais."
            },
            {
              "q": "Puis-je annuler mon abonnement à tout moment ?",
              "a": "Oui, sans conditions, sans frais d'annulation et sans dark patterns. Tu peux annuler depuis les paramètres de ton compte à tout moment. Si tu annules un plan mensuel, tu conserves l'accès Pro jusqu'à la fin de ta période de facturation en cours. Nous n'envoyons pas d'emails culpabilisants à l'annulation."
            },
            {
              "q": "Quelle est la différence entre les plans Gratuit, Pro et Annuel ?",
              "a": "Le Gratuit te donne les Semaines 1 et 2, la checklist interactive et les sources scientifiques. Pro débloque les 8 semaines, les séries, le digest scientifique hebdomadaire par email et le tableau de progression complet. L'Annuel inclut tout dans Pro plus la communauté privée, un quiz d'habitudes personnalisé, des webinaires scientifiques mensuels et le guide PDF téléchargeable."
            },
            {
              "q": "Mes données personnelles sont-elles en sécurité ?",
              "a": "Oui. tinywell ne vend les données utilisateurs à aucun tiers, jamais. Les données d'habitudes restent sur ton appareil et dans ton compte. Nous ne diffusons pas de publicités, ne partageons pas de données avec des annonceurs et sommes construits sur une infrastructure conforme au RGPD."
            }
          ]
        }
      ],
      "ctaTitle": "Tu as encore une question ?",
      "ctaSub": "On répond à chaque message personnellement.",
      "ctaBtn": "Commencer gratuitement — sans carte →"
    }
  },
};

export const pagesFor = (lang) => PAGES[lang] || PAGES.en;
