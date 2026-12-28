// Eight pillars of four habits, in English and French. Ids keep their original
// `w<pillar>h<habit>` form because saved progress refers to them. Every benefit
// says only what its source found, limits included.

const PROGRAM_EN = [
  {
    "n": 1,
    "title": "Reset Your Biology",
    "tagline": "Light, regular hours and calmer evenings, to set your body clock.",
    "habits": [
      {
        "id": "w1h1",
        "title": "Morning light in first 30 min",
        "micro": "Step outside for 10 min — no sunglasses",
        "time": "10 min",
        "howTo": [
          "Set a recurring phone reminder labelled 'light' 15 minutes after your alarm so you never forget the first 3 days.",
          "Step outside within 30 minutes of waking — a balcony, garden, doorstep or the walk to the bakery all count.",
          "Leave the sunglasses off for these few minutes, and never look straight at the sun.",
          "Clear sky: 5–10 minutes is enough. Overcast: aim for 15–20 minutes. Heavy rain or before sunrise: use a 10,000 lux lightbox.",
          "Cannot go outside? Sit within 1 metre of a wide-open window facing the brightest direction — do not rely on light through double glazing alone.",
          "Pair it with something you already do: coffee outside, walking the dog, a short stretch."
        ],
        "benefit": "Light is the main signal your body clock uses to tell day from night. Figueiro et al. (Sleep Health, 2017) tracked the light exposure of 109 office workers for a week: those who got the most light in the morning fell asleep faster at night, especially in winter. The study observed people going about their normal days, so it shows a link rather than proof. Going outside matters because even an overcast sky is far brighter than a lit room.",
        "source": "Figueiro et al., Sleep Health 2017",
        "sourceUrl": "https://doi.org/10.1016/j.sleh.2017.03.005"
      },
      {
        "id": "w1h2",
        "title": "Fixed wake-up time — 7 days/week",
        "micro": "Same time weekends. Non-negotiable.",
        "time": "0 effort",
        "howTo": [
          "Pick one wake time you can realistically hold every single day — including weekends, holidays and the day after a late night.",
          "Set one alarm only — no snooze. Place the phone (or alarm clock) across the room so you have to stand up to turn it off.",
          "Too tired? Go to bed 30 minutes earlier tonight rather than sleeping in tomorrow. Never 'catch up' on sleep by extending the morning.",
          "After a bad night, keep the wake time anyway. The tiredness will help you fall asleep the next evening.",
          "Weekends are the hard part: a long lie-in shifts your clock, a little like a small jet lag.",
          "Give it about two weeks before you judge the effect. The first mornings are the hardest."
        ],
        "benefit": "Phillips et al. (Scientific Reports, 2017) followed 61 students for 30 days. Those who slept at regular hours had better grades, and the body clock of irregular sleepers ran later. Different patterns of light exposure probably explain much of that gap. The study is small and shows a link, not a cause. A fixed wake-up time is the simplest way to act on it: you cannot decide when you fall asleep, but you can decide when you get up.",
        "source": "Phillips et al., Scientific Reports 2017",
        "sourceUrl": "https://doi.org/10.1038/s41598-017-03171-4"
      },
      {
        "id": "w1h3",
        "title": "Phone outside the bedroom",
        "micro": "Buy a €5 alarm clock tonight",
        "time": "5 min setup",
        "howTo": [
          "Order or buy a basic alarm clock tonight — any supermarket or pharmacy sells them for under €10. Do not postpone this step.",
          "Choose a permanent charging spot outside the bedroom: hallway, kitchen counter or living room. Make it the one and only spot.",
          "Enable Do Not Disturb from 21:00 to 07:00 — allow calls from 'favourites' so genuine emergencies still get through.",
          "Tell your household and closest contacts for the first week so they know not to expect late-night replies.",
          "If anxiety spikes in the first 3 nights (it usually does), leave the phone further from the bedroom door, not closer.",
          "Replace the pre-sleep scroll with a book, a notebook or a short breathing practice — the void needs to be filled, not just emptied."
        ],
        "benefit": "Hughes & Burke (Computers in Human Behavior, 2018) asked people to keep their smartphone out of the bedroom for one week. Afterwards, they reported feeling happier, sleeping better and being less hooked on their phone. The results come from questionnaires over a short period, so take them as encouraging rather than final. The advantage of moving the phone is that you decide once: there is nothing left to resist at bedtime.",
        "source": "Hughes & Burke, Computers in Human Behavior 2018",
        "sourceUrl": "https://doi.org/10.1016/j.chb.2018.03.047"
      },
      {
        "id": "w1h4",
        "title": "Blue-light filter auto-on at 19:00",
        "micro": "Night Shift scheduled — set once, done forever",
        "time": "2 min setup",
        "howTo": [
          "iPhone: Settings → Display & Brightness → Night Shift → Scheduled → from 19:00 to 07:00, warmth slider at 'More warm'.",
          "Mac: System Settings → Displays → Night Shift → Scheduled → custom from 19:00 to 07:00.",
          "Android: Settings → Display → Night Light / Eye Comfort → Schedule → custom from sunset.",
          "Windows: Settings → System → Display → Night Light → Schedule → turn on from 19:00.",
          "The step that matters most: put the phone and tablet away during the last hour before bed.",
          "Dim overhead lights in the evening — use lamps, candles or warm LED bulbs (2700K or below) rather than bright ceiling lights."
        ],
        "benefit": "Bright screens in the evening do disturb sleep. Chang et al. (PNAS, 2015) compared a light-emitting e-reader with a printed book: the e-reader halved evening melatonin, delayed sleep and left readers less alert the next morning. The filter alone is not enough, though. Duraccio et al. (Sleep Health, 2021) tested Night Shift with 167 young adults and found no better sleep than with an unfiltered phone. So treat 19:00 as your cue to dim the lights and put screens away earlier. That is the part that counts.",
        "source": "Chang et al., PNAS 2015",
        "sourceUrl": "https://doi.org/10.1073/pnas.1418490112"
      }
    ]
  },
  {
    "n": 2,
    "title": "The Body Awakens",
    "tagline": "Drink, breathe, walk. Wake your body up gently.",
    "habits": [
      {
        "id": "w2h1",
        "title": "500 ml water immediately on waking",
        "micro": "Bottle ready on the nightstand the night before",
        "time": "2 min/day",
        "howTo": [
          "Fill a 500 ml glass or bottle every evening and place it on the nightstand — prepare it at the same time you brush your teeth.",
          "Drink it all within the first 10 minutes of waking, before coffee, tea, food or your phone.",
          "Add a squeeze of lemon if you like the taste. You need neither salt nor electrolytes.",
          "Cool or at room temperature: drink it the way you like it best.",
          "Travelling? Use a bottle you already own — consistency matters more than the vessel.",
          "Pair it with another morning action (stepping onto the cold floor, opening the curtains) to lock in the routine."
        ],
        "benefit": "Ganio et al. (British Journal of Nutrition, 2011) found that losing just 1 to 2% of body water made 26 young men make more mistakes on an attention task and feel more tired and tense. The effects were small, and the dehydration came from exercise, not from a night's sleep. So a glass on waking is no miracle, but it is an easy way to start the day hydrated. Drink to your thirst: 500 ml is a guide, not a rule.",
        "source": "Ganio et al., British Journal of Nutrition 2011",
        "sourceUrl": "https://doi.org/10.1017/S0007114511002005"
      },
      {
        "id": "w2h2",
        "title": "4-7-8 breathing — 4 cycles",
        "micro": "Inhale 4s · hold 7s · exhale 8s — before any screen",
        "time": "2 min/day",
        "howTo": [
          "Sit or lie with a straight spine. Rest your tongue tip behind your upper front teeth throughout.",
          "Exhale fully through your mouth with a soft whoosh sound.",
          "Close the mouth, inhale quietly through the nose for a count of 4.",
          "Hold the breath, completely still, for a count of 7.",
          "Exhale audibly through the mouth for a count of 8 — twice as long as the inhale.",
          "Repeat for 4 full cycles. Do it first thing in the morning and, ideally, before any moment of stress (meetings, commute, bedtime)."
        ],
        "benefit": "A long, slow exhale slows the heart down. Vierra et al. (Physiological Reports, 2022) tested 4-7-8 breathing on about forty healthy young adults: heart rate and systolic blood pressure dropped right after the exercise. A 2025 study of 84 students found that breathing evenly at six breaths a minute worked better on heart rhythm, and saw no real change in mood. Take 4-7-8 as a simple way to pause, not as a treatment. If holding your breath makes you dizzy, shorten the counts.",
        "source": "Vierra et al., Physiological Reports 2022",
        "sourceUrl": "https://doi.org/10.14814/phy2.15389"
      },
      {
        "id": "w2h3",
        "title": "Delay your first coffee by 90 min",
        "micro": "Water and daylight first, coffee after",
        "time": "0 effort",
        "howTo": [
          "Set a 'coffee allowed' reminder for exactly 90 minutes after your wake time.",
          "Fill that time with water, daylight and a little movement.",
          "Decaf, herbal tea or hot water with lemon are fine during the waiting window.",
          "If you drink a lot of coffee, you may have a mild headache for a few days. That is ordinary caffeine withdrawal.",
          "Keep total daily caffeine under 400 mg and stop all caffeine at least 8 hours before your target bedtime.",
          "If 90 minutes makes you miserable, drop it and keep only the early cut-off. That is the part with evidence behind it."
        ],
        "benefit": "Let's be clear: waiting 90 minutes is popular advice, but we found no study showing that it prevents an afternoon slump. What is well supported is the other end of the day. Drake et al. (Journal of Clinical Sleep Medicine, 2013) gave 12 good sleepers 400 mg of caffeine, about four cups, six hours before bed: they lost more than an hour of sleep, often without noticing. Delaying the first cup still leaves room for water and daylight. Just make sure it does not push your last cup later.",
        "source": "Drake et al., Journal of Clinical Sleep Medicine 2013",
        "sourceUrl": "https://doi.org/10.5664/jcsm.3170"
      },
      {
        "id": "w2h4",
        "title": "20-min walk — one daily anchor",
        "micro": "Replace one commute segment permanently",
        "time": "20 min/day",
        "howTo": [
          "Pick one existing trip and modify it permanently: get off the metro one stop earlier, park 10 minutes further, walk to lunch.",
          "No commute? Walk immediately after breakfast or straight after lunch — post-meal walking also lowers glucose spikes.",
          "Leave your phone in your pocket on silent — the walk is thinking time, not content time.",
          "Pick the greenest or most open route you have, even if it is slightly longer.",
          "Walk at a comfortable pace, one that still lets you talk.",
          "Rain or cold: take the right jacket. And if you miss a day, just go the next one."
        ],
        "benefit": "Paluch et al. (The Lancet Public Health, 2022) pooled 15 studies covering 47,471 adults over about seven years. Compared with people walking around 3,500 steps a day, those at around 5,800 had a 40% lower risk of dying during the study. The benefit levels off at 6,000 to 8,000 steps after age 60, and 8,000 to 10,000 before. These are associations: healthier people also walk more. Twenty minutes is roughly 2,000 steps, which is about the gap between those first two groups.",
        "source": "Paluch et al., The Lancet Public Health 2022",
        "sourceUrl": "https://doi.org/10.1016/S2468-2667(21)00302-9"
      }
    ]
  },
  {
    "n": 3,
    "title": "Gratitude Architecture",
    "tagline": "Notice what is going well, and put precise words on it.",
    "habits": [
      {
        "id": "w3h1",
        "title": "3 specific gratitudes each evening",
        "micro": "Physical notebook — go specific, not generic",
        "time": "5 min/day",
        "howTo": [
          "Each night, for at least one week, write down three things that went well for you today and briefly explain why they went well.",
          "Use a physical notebook — not your phone — and keep it on your nightstand. A physical record matters far more than doing it in your head.",
          "Entries can be small everyday events or bigger milestones.",
          "Always add the 'why': 'the barista remembered my order — I felt seen because I rarely feel recognised in this new city'.",
          "Do it at the same time each evening, ideally 10–30 minutes before sleep, as the final act of the day.",
          "If you miss a day, do not backfill — just start again tomorrow. What counts is coming back, not being perfect."
        ],
        "benefit": "Emmons & McCullough (2003) asked people to write down regularly what they were grateful for. On several measures of wellbeing, they did better than those who listed annoyances or neutral events. The clearest effect was on positive emotions. Keep expectations modest: a 2021 meta-analysis of 27 studies (Cregg & Cheavens) found only a small effect on symptoms of depression and anxiety. It is a pleasant way to end the day, not a treatment.",
        "source": "Emmons & McCullough, Journal of Personality and Social Psychology 2003",
        "sourceUrl": "https://doi.org/10.1037/0022-3514.84.2.377"
      },
      {
        "id": "w3h2",
        "title": "Write one gratitude letter",
        "micro": "To anyone, living or not. You don't have to send it.",
        "time": "20 min once",
        "howTo": [
          "Choose one person who had a meaningful impact on your life and was never properly thanked — a teacher, mentor, relative, friend.",
          "Write a full letter (300+ words): describe specifically what they did, how it affected you, and where you are today because of it.",
          "Use concrete details, not generalities — name the moment, the words, the feeling.",
          "You do not have to send it. If you can, read it aloud to the person: that is the version the study tested.",
          "If the person has died, write it anyway. The words still matter.",
          "Keep a copy. Re-read it the next time you feel flat or disconnected."
        ],
        "benefit": "Seligman et al. (American Psychologist, 2005) compared several short exercises online. Writing a letter of thanks and delivering it in person gave the biggest lift in happiness, although it faded sooner than that of noting three good things each evening. A 2012 replication also saw happiness rise, but the comparison exercise did just as well. The study tested letters that were actually delivered. Keeping yours to yourself is still a fine exercise, just not the one that was measured.",
        "source": "Seligman et al., American Psychologist 2005",
        "sourceUrl": "https://doi.org/10.1037/0003-066X.60.5.410"
      },
      {
        "id": "w3h3",
        "title": "Savour one moment daily — eyes open",
        "micro": "Pause for 30 seconds. Notice texture, sound, temperature.",
        "time": "30 sec/day",
        "howTo": [
          "Pick a moment that already exists in your day — the first sip of coffee, a meal, a walk, sunlight on your face.",
          "When it happens, stop. Put down your phone. Take one slow breath.",
          "Notice three sensory details: one sound, one texture, one temperature or smell.",
          "Say internally: 'I am here, and this is good.' Hold the moment for 20–30 seconds — do not rush past it.",
          "Return to the same moment every day to anchor the habit — novelty is not the point, attention is.",
          "No apps, no timers, no photos: savouring through a screen is not savouring."
        ],
        "benefit": "Savouring means staying with a pleasant moment instead of letting it slip by. Jose, Lim & Bryant (The Journal of Positive Psychology, 2012) followed 101 people for 30 days: the more they savoured the good moments of their day, the better their mood. The link was strongest on days with few good things in them. The study relies on what people reported, so it shows a link, not a cause.",
        "source": "Jose, Lim & Bryant, The Journal of Positive Psychology 2012",
        "sourceUrl": "https://doi.org/10.1080/17439760.2012.671345"
      },
      {
        "id": "w3h4",
        "title": "One screen-free, seated meal per day",
        "micro": "Start with lunch. Phone in a drawer.",
        "time": "Daily",
        "howTo": [
          "Start with the easiest meal — usually lunch, then one dinner, then breakfast.",
          "Phone face-down in a drawer, bag or another room — not next to the plate.",
          "Sit at a table. Eating standing up or at your desk does not count.",
          "Chew each bite a little more than feels natural, and put the fork down between bites.",
          "Notice 3 things about the food: temperature, texture and a single flavour note.",
          "If you eat with others, use the time for real conversation — no TV in the background."
        ],
        "benefit": "When your attention is elsewhere, you remember less of what you ate. Robinson et al. (American Journal of Clinical Nutrition, 2013) reviewed 24 studies: people who were distracted while eating ate somewhat more during the meal, and more again later in the day. An updated review in 2026 confirms the later effect; the effect during the meal is less consistent. A screen-free meal needs no restriction and no counting. You simply notice what is on your plate.",
        "source": "Robinson et al., American Journal of Clinical Nutrition 2013",
        "sourceUrl": "https://doi.org/10.3945/ajcn.112.045245"
      }
    ]
  },
  {
    "n": 4,
    "title": "Social Vitality",
    "tagline": "Look after the people who look after you.",
    "habits": [
      {
        "id": "w4h1",
        "title": "One deep conversation daily",
        "micro": "Call, not text. No agenda. Listen more than you talk.",
        "time": "15 min/day",
        "howTo": [
          "Choose voice or video over text, so you hear the tone and not only the words.",
          "Start with a real question: 'How are you really?' or 'What is on your mind at the moment?'",
          "Listen without preparing your next sentence. Ask one follow-up question before you share your own view.",
          "Aim for at least one person a day — family, friend, colleague, neighbour. Rotate the list, do not always call the same person.",
          "15 minutes is enough. Quality beats duration.",
          "If the day is too busy: send a 30-second voice note with a real question. Better than a text, better than nothing."
        ],
        "benefit": "Hall et al. (Communication Research, 2023) asked more than 900 people to have one particular kind of conversation in a day, such as catching up, joking or really listening. By evening, one good conversation was enough for them to feel more connected and less stressed. More was better, and talking face to face worked best. The Harvard Study of Adult Development, running since 1938, points the same way over a lifetime: those most satisfied with their relationships at 50 were the healthiest at 80.",
        "source": "Hall et al., Communication Research 2023",
        "sourceUrl": "https://doi.org/10.1177/00936502221139363"
      },
      {
        "id": "w4h2",
        "title": "One act of kindness per day",
        "micro": "Specific, spontaneous, directed at one person",
        "time": "Daily",
        "howTo": [
          "Make it specific and personal — a direct action for a specific person you can see, not an abstract donation.",
          "Examples: make a colleague's coffee, text someone 'I thought of you today', hold the lift, let the car behind you pass.",
          "Vary the recipient over the week — do not always give to the same person.",
          "No need to mention it afterwards. The gesture is enough.",
          "Notice how you feel in the minutes that follow.",
          "Once the daily habit is locked, pick one 'big' act per month: donation, volunteering, helping someone move."
        ],
        "benefit": "Dunn, Aknin & Norton (Science, 2008) found that people who spent money on someone else ended the day happier than those who spent it on themselves. Larger replications since then find the effect again, but smaller, and not in every experiment. The studies are about spending, not every kind of favour, so the leap to a daily act of kindness is ours. It costs little to test for yourself.",
        "source": "Dunn, Aknin & Norton, Science 2008",
        "sourceUrl": "https://doi.org/10.1126/science.1150952"
      },
      {
        "id": "w4h3",
        "title": "Replace one scroll session with a real call",
        "micro": "Someone you have been meaning to catch up with",
        "time": "Daily",
        "howTo": [
          "Identify your go-to scroll moment: commute, lunch break, before bed, waiting at the doctor's.",
          "Pick one of those slots and replace it once a day with a phone call — not a text, not a Like.",
          "Keep a rolling list of 5 people you owe a call: rotate through them.",
          "An opening line that is enough: 'I was just thinking of you, do you have 5 minutes?'",
          "Five minutes count. A short call is still a real conversation.",
          "If they do not answer, leave a warm voicemail — the habit is the act of reaching out, not the pickup."
        ],
        "benefit": "We often send a text because we expect a call to be awkward. Kumar & Epley (Journal of Experimental Psychology: General, 2021) put that to the test: people who talked by voice felt closer to each other than those who typed, and it was no more awkward. The discomfort is mostly in the expectation. That makes a call a good swap for a few minutes of scrolling.",
        "source": "Kumar & Epley, Journal of Experimental Psychology: General 2021",
        "sourceUrl": "https://doi.org/10.1037/xge0000962"
      },
      {
        "id": "w4h4",
        "title": "Express appreciation to one person today",
        "micro": "Specific, sincere, out loud or in writing",
        "time": "2 min/day",
        "howTo": [
          "Pick one person in your day. Say — or write — exactly what you appreciate and why.",
          "Specific, not generic: 'I appreciated how you handled that meeting — your calm made it possible for me to stay focused.'",
          "Do it in person when you can.",
          "For written messages, use a real sentence, not an emoji — the specificity is what makes it land.",
          "Works with strangers too: 'You made that really pleasant, thank you' to a cashier costs nothing and lands hard.",
          "Once a week, do it for someone you see too often to normally thank — partner, parent, close friend."
        ],
        "benefit": "Kumar & Epley (Psychological Science, 2018) asked people to write a thank-you letter and guess how it would be received. They overestimated how awkward the other person would feel, and underestimated how surprised and happy they would be. Many also worried about finding the right words, which mattered far less to the reader. So if you are hesitating, the odds are that your thanks will land better than you think.",
        "source": "Kumar & Epley, Psychological Science 2018",
        "sourceUrl": "https://doi.org/10.1177/0956797618772506"
      }
    ]
  },
  {
    "n": 5,
    "title": "Mindful Attention",
    "tagline": "Give your attention somewhere quiet to rest.",
    "habits": [
      {
        "id": "w5h1",
        "title": "10-minute meditation — every morning",
        "micro": "Headspace · Petit Bambou · or just follow your breath",
        "time": "10 min/day",
        "howTo": [
          "Do it before checking email or social media — let it be the first intentional act of the day.",
          "Use a guided app for the first 2 weeks: Headspace, Petit Bambou or Waking Up all have free tiers.",
          "Sit comfortably on a chair or the floor with your back straight — lying down usually leads to sleep.",
          "Close your eyes, set a timer for 10 minutes, and focus entirely on the physical sensation of breathing in your nostrils or chest.",
          "When your mind wanders (it will — this is not a failure, it is the exercise), simply notice the thought, label it 'thinking', and gently return.",
          "Progress does not mean fewer thoughts. It means noticing sooner that you have drifted, and coming back."
        ],
        "benefit": "Goyal et al. (JAMA Internal Medicine, 2014) analysed 47 trials with 3,515 participants. Mindfulness programmes brought a moderate drop in anxiety after eight weeks, and a smaller one after three to six months. You may have read that meditation reshapes the brain in eight weeks: a larger study in 2022 (Kral et al., Science Advances) looked for those changes and did not find them. The programmes studied usually ask for more than ten minutes a day, so see this as a way in.",
        "source": "Goyal et al., JAMA Internal Medicine 2014",
        "sourceUrl": "https://doi.org/10.1001/jamainternmed.2013.13018"
      },
      {
        "id": "w5h2",
        "title": "Awe walk — once per week",
        "micro": "Walk slowly. Look up. Notice scale and beauty.",
        "time": "20 min/week",
        "howTo": [
          "Walk alone — awe is harder in conversation and easier in silence.",
          "Look for things that feel vast, beautiful or complex: sky, water, architecture, trees, a piece of music heard through an open window.",
          "Walk slowly, look outward rather than inward, and stop when something moves you.",
          "Take a brief photo of one thing that genuinely moved you — not to share, but to anchor the memory.",
          "Fifteen minutes is enough: that is the length used in the study.",
          "Skip podcasts and calls, so your attention stays on what is around you."
        ],
        "benefit": "Sturm et al. (Emotion, 2022) had older adults take a 15-minute walk every week for eight weeks. Half were asked to look for things that amazed them. That group felt more awe and more kindness towards others, and their daily distress fell more over time. In their photos, they gradually took up less space and the landscape took up more. The study is small, around sixty people, but the idea is simple to try: same walk, different attention.",
        "source": "Sturm et al., Emotion 2022",
        "sourceUrl": "https://doi.org/10.1037/emo0000876"
      },
      {
        "id": "w5h3",
        "title": "One hour digital-free per day",
        "micro": "Same hour every day — consistency matters more than duration",
        "time": "60 min/day",
        "howTo": [
          "Choose the same hour every day — consistency creates the psychological permission to be unreachable.",
          "Put your phone in a drawer or another room. Leaving it face-down on the same table does not count.",
          "Replace the time with one physical, non-digital activity: reading, cooking, walking, journalling, instrument, stretching.",
          "Tell anyone who needs to know that you are offline from X to Y — setting expectations eliminates the anxiety of being unreachable.",
          "Start with 30 minutes if 60 feels impossible, but commit to the same slot every day.",
          "The first few times can feel uncomfortable. Notice what comes up when things go quiet."
        ],
        "benefit": "Castelo et al. (PNAS Nexus, 2025) blocked mobile internet on the phones of volunteers for two weeks, in a trial with 467 people. Calls and texts still worked. Screen time was roughly halved, and wellbeing, mental health and attention all improved. One hour a day is a much gentler version, so expect a gentler effect. A fixed hour helps because the people around you know when you are away, and you no longer have to decide each time.",
        "source": "Castelo et al., PNAS Nexus 2025",
        "sourceUrl": "https://doi.org/10.1093/pnasnexus/pgaf017"
      },
      {
        "id": "w5h4",
        "title": "Spend 20 min in nature today",
        "micro": "Park, garden, waterside — not a screen wallpaper",
        "time": "20 min/day",
        "howTo": [
          "Find the nearest green space — a park, garden, riverside or forest path counts equally.",
          "Leave headphones behind at least once per week — the unmediated soundscape is part of the dose.",
          "Sit or walk slowly, whichever you prefer: in the study, it made no difference.",
          "Cloudy or cold? It still counts.",
          "No park nearby? Start with a tree-lined street or square. In the study, outings began at ten minutes.",
          "Combine with the awe walk if possible, but any unhurried outdoor time fulfils the requirement."
        ],
        "benefit": "Hunter et al. (Frontiers in Psychology, 2019) followed 36 city dwellers for eight weeks and measured cortisol, a stress hormone, in their saliva. It fell faster than usual during time in nature, and each minute counted most between 20 and 30 minutes. Sitting or walking made no difference. The study is small and has no comparison group. Another survey of nearly 20,000 people in England links at least two hours a week in nature to better health (White et al., 2019).",
        "source": "Hunter et al., Frontiers in Psychology 2019",
        "sourceUrl": "https://doi.org/10.3389/fpsyg.2019.00722"
      }
    ]
  },
  {
    "n": 6,
    "title": "Movement & Resilience",
    "tagline": "Move a little more, and make the good choices the easy ones.",
    "habits": [
      {
        "id": "w6h1",
        "title": "Aerobic exercise 3x per week",
        "micro": "20–30 min at conversational intensity",
        "time": "3x20 min",
        "howTo": [
          "Choose any aerobic activity you can realistically do 3 times a week: brisk walking, cycling, swimming, jogging, dancing, rowing.",
          "Target intensity: the 'talk test' — you can speak a full sentence but you would not choose to sing.",
          "Schedule all 3 sessions in your calendar now, as fixed appointments with yourself. Decide: which 3 days, what time, what activity.",
          "Missing one session undoes nothing — simply do the next one. Perfection is the enemy of consistency.",
          "No gym required: a 20-minute run outside, a cycle to work, or a swim in the local pool all qualify.",
          "If you feel resistance, reduce the target to 15 minutes rather than skip — showing up matters more than duration."
        ],
        "benefit": "Chekroud et al. (The Lancet Psychiatry, 2018) compared 1.2 million American adults. Those who exercised reported 43% fewer days of poor mental health in the past month, about one and a half days less. The strongest link was for sessions of around 45 minutes, three to five times a week. This is an association: feeling well also makes it easier to exercise. If 45 minutes is too much for now, start with 20.",
        "source": "Chekroud et al., The Lancet Psychiatry 2018",
        "sourceUrl": "https://doi.org/10.1016/S2215-0366(18)30227-X"
      },
      {
        "id": "w6h2",
        "title": "End shower with 30 sec cold water",
        "micro": "Warm first, cold last. Breathe through it.",
        "time": "Daily",
        "howTo": [
          "Finish your normal warm shower exactly as you usually do — this is not a cold shower, it is a warm shower with a cold finish.",
          "Turn the temperature to cold (as cold as it goes) for the final 30 seconds. Do not pre-cool gradually.",
          "Breathe slowly and steadily through the cold — the urge to gasp passes in 5–10 seconds if you control the exhale.",
          "Do not hold your breath — keep a slow rhythm: in through nose, out through mouth.",
          "No need to go longer: in the trial, 30 seconds did as well as 90.",
          "Stop if you feel unwell. If you have a heart condition or are pregnant, talk to a doctor first."
        ],
        "benefit": "Buijze et al. (PLOS ONE, 2016) asked more than 3,000 adults to end their shower with 30, 60 or 90 seconds of cold water for a month, or to change nothing. The cold-shower groups took 29% fewer sick days off work. They were ill for just as many days, though: they simply went to work more often. Thirty seconds did as well as ninety. If you have a heart condition or are pregnant, ask a doctor first.",
        "source": "Buijze et al., PLOS ONE 2016",
        "sourceUrl": "https://doi.org/10.1371/journal.pone.0161749"
      },
      {
        "id": "w6h3",
        "title": "Declutter one space you use daily",
        "micro": "Desk, nightstand, or kitchen counter — pick one only",
        "time": "30 min once",
        "howTo": [
          "Choose one specific surface — not a room, not a floor: one desk, one nightstand, one kitchen counter.",
          "Remove everything from the surface. Clean it. Then return only what genuinely belongs there and is used daily.",
          "Apply the 3-box rule for everything you removed: keep (daily use), donate/pass on, bin.",
          "Set a rule: once this surface is clear, it operates on a 1-in-1-out policy.",
          "Take a before/after photo and keep it in your phone — visual evidence that change happened is motivating.",
          "Do not expand to other surfaces yet — one surface done completely beats five surfaces started."
        ],
        "benefit": "When several objects share your field of view, they compete for the brain's attention. McMains & Kastner (The Journal of Neuroscience, 2011) showed this with brain imaging: the harder a scene is to sort into clear groups, the more effort attention has to make. The study used simple shapes on a screen, not desks. Applying it to a tidy worktop is our reading, not its conclusion. One clear surface is still a small, finishable job, and you see the result every day.",
        "source": "McMains & Kastner, The Journal of Neuroscience 2011",
        "sourceUrl": "https://doi.org/10.1523/JNEUROSCI.3766-10.2011"
      },
      {
        "id": "w6h4",
        "title": "Redesign your food environment",
        "micro": "Healthy food at eye level. Snacks hidden at the back.",
        "time": "20 min once",
        "howTo": [
          "Open your fridge and move every healthy food — fruit, vegetables, cooked protein, yoghurt — to eye level and the front.",
          "Move snacks, sweets, cheese and processed foods to the bottom shelf, the back, or opaque containers.",
          "Put a bowl of whole fruit on the kitchen counter — visible food is eaten; invisible food is forgotten.",
          "Pre-wash and chop vegetables and store them in clear containers at eye level so they are as easy to grab as a bag of crisps.",
          "Serve from the kitchen and leave the dishes there, so a second helping is a choice.",
          "Buy fewer kinds of snack at a time. Less choice in the cupboard means fewer decisions."
        ],
        "benefit": "What is within reach gets eaten. The Cochrane review by Hollands et al. (2019) pooled 12 studies with 1,098 people: placing a food further away led people to eat less of it. Offering fewer options of a food also reduced how often it was chosen. The authors rate the evidence as low certainty and ask for better studies in real life. The appeal is that you act once, when you put the shopping away, rather than at every craving.",
        "source": "Hollands et al., Cochrane Database of Systematic Reviews 2019",
        "sourceUrl": "https://doi.org/10.1002/14651858.CD012573.pub3"
      }
    ]
  },
  {
    "n": 7,
    "title": "Compassion & Meaning",
    "tagline": "Treat yourself like a friend, and look for what matters.",
    "habits": [
      {
        "id": "w7h1",
        "title": "Self-compassion practice — 5 min/day",
        "micro": "What would I say to a friend in this situation? Say it to yourself.",
        "time": "5 min/day",
        "howTo": [
          "When you notice self-critical thoughts, pause and write down exactly what you are saying to yourself.",
          "Then write: 'What would I say to a close friend who told me this exact thing?' — be as warm and specific as you would actually be.",
          "Read your compassionate response aloud, or say it internally while placing one hand gently on your chest.",
          "The hand on the chest is optional. Keep it if it calms you, skip it if it feels odd.",
          "Do this for 5 minutes daily — or whenever a harsh self-critical voice appears.",
          "Over time, notice whether the kinder answer comes more quickly."
        ],
        "benefit": "Self-compassion means speaking to yourself as you would to a friend. Neff & Germer (Journal of Clinical Psychology, 2013) tested a training programme with 52 people. Compared with those still on the waiting list, participants became kinder to themselves and felt better, and the gains held after a year. Another study by Neff & Vonk (2009) links self-compassion to a steadier sense of worth than self-esteem, because it depends less on success. The programme went further than five minutes a day.",
        "source": "Neff & Germer, Journal of Clinical Psychology 2013",
        "sourceUrl": "https://doi.org/10.1002/jclp.21923"
      },
      {
        "id": "w7h2",
        "title": "Identify one source of meaning today",
        "micro": "Not a goal. A moment, a person, a why.",
        "time": "2 min/day",
        "howTo": [
          "Ask yourself each morning, in writing or in your head: 'What is one thing I could do today that would make it feel worth it?'",
          "It does not need to be large — a conversation, a task done with care, a moment of beauty, finishing something unfinished.",
          "Write it in a journal or phone note so you have a trace of the intention.",
          "At the end of the day, note whether it happened and — if not — why. This is data, not failure.",
          "After a few entries, look back over them. What keeps coming up? Those are your clues.",
          "Then make a little more room for those moments."
        ],
        "benefit": "Hill & Turiano (Psychological Science, 2014) followed around 6,000 American adults for 14 years. Those who felt their life had a purpose lived longer, whatever their age and whether or not they had retired. That held even after accounting for their general mood. It is a link, not proof that looking for meaning adds years. Naming one thing that matters today is a small way to practise noticing it.",
        "source": "Hill & Turiano, Psychological Science 2014",
        "sourceUrl": "https://doi.org/10.1177/0956797614531799"
      },
      {
        "id": "w7h3",
        "title": "One hour of flow activity per week",
        "micro": "Something absorbing, non-digital, skill-matched",
        "time": "60 min/week",
        "howTo": [
          "Choose an activity that requires your full attention and matches your current skill level — slightly challenging, but not overwhelming.",
          "Examples: cooking a complex recipe, playing an instrument, drawing, woodworking, solving mathematical puzzles, gardening, writing.",
          "Block 60 minutes and turn off all notifications.",
          "The start often feels slow or restless. That is normal: carry on without checking your phone.",
          "If the task feels too easy, increase the difficulty. If it feels overwhelming, break it into smaller steps.",
          "Afterwards, notice how you feel, and whether you lost track of time."
        ],
        "benefit": "Flow is the state where a task absorbs you completely, because it is hard enough and you are skilled enough. Csikszentmihalyi & LeFevre (1989) questioned 78 workers at random moments for a week. How good a moment felt depended more on being in flow than on being at work or at leisure. People felt flow more often at work than in their free time, probably because leisure rarely asks much of us. Choosing a demanding hobby is one way to change that.",
        "source": "Csikszentmihalyi & LeFevre, Journal of Personality and Social Psychology 1989",
        "sourceUrl": "https://doi.org/10.1037/0022-3514.56.5.815"
      },
      {
        "id": "w7h4",
        "title": "Write your good life in 3 sentences",
        "micro": "Not goals. What does a good day, year, life look and feel like?",
        "time": "10 min once",
        "howTo": [
          "Find 15 quiet minutes alone with a pen and a blank page.",
          "Write these three sentence starters and complete them honestly: 'A good day for me is...', 'A good year involves...', 'A good life means...'",
          "Focus entirely on feelings and experiences — not achievements, income, status or possessions.",
          "Do not edit — write the first honest answers that come. You can refine them later.",
          "Keep the page somewhere visible: stuck to a mirror, in your wallet, or as your phone wallpaper.",
          "Return to it when a decision feels hard — ask 'which option moves me closer to this?'"
        ],
        "benefit": "King (Personality and Social Psychology Bulletin, 2001) asked 81 students to write for 20 minutes a day over four days. Those who described the best future they could imagine for themselves felt better afterwards, and found it far less upsetting than writing about a painful memory. Five months later, they had also been ill less often than the comparison group. Three sentences are a much shorter version of the exercise. If they make you want to write more, carry on.",
        "source": "King, Personality and Social Psychology Bulletin 2001",
        "sourceUrl": "https://doi.org/10.1177/0146167201277003"
      }
    ]
  },
  {
    "n": 8,
    "title": "Integration & Momentum",
    "tagline": "Keep the habits that work for you. Let the others go.",
    "habits": [
      {
        "id": "w8h1",
        "title": "Review your habit stack",
        "micro": "Which 5 had the biggest impact? Keep those as non-negotiables.",
        "time": "20 min once",
        "howTo": [
          "Set aside 20 quiet minutes, whenever you like.",
          "Go through the programme pillar by pillar. Rate each habit you tried from 1 to 5: how much did it change how you feel?",
          "Identify the top 5 habits by personal impact. These become your non-negotiables — the habits you protect first.",
          "For the others: keep if enjoyable, modify if almost working, drop entirely if genuinely incompatible with your life.",
          "Write your final 5 non-negotiables on a card or sticky note and put it somewhere you will see every morning.",
          "Do it again when your life changes. What suits you will change too."
        ],
        "benefit": "Checking where you stand helps you get where you are going. Harkin et al. (Psychological Bulletin, 2016) combined 138 studies and nearly 20,000 participants: people encouraged to monitor their progress reached their goals more often. The effect was larger when they wrote their progress down or shared it. A review also lets you drop what does not suit you, so there is room for the rest.",
        "source": "Harkin et al., Psychological Bulletin 2016",
        "sourceUrl": "https://doi.org/10.1037/bul0000025"
      },
      {
        "id": "w8h2",
        "title": "Schedule your social anchor for next month",
        "micro": "One real gathering with people who matter. In the calendar now.",
        "time": "5 min once",
        "howTo": [
          "Open your calendar right now, on this screen, and find a date in the next 28 days.",
          "Book one social gathering — not 'we should catch up' but a specific event with a time and place.",
          "It can be small: a dinner, a walk, a museum, a film. Size does not matter — commitment does.",
          "Send the invite or message before closing this screen.",
          "Add a recurring monthly reminder so this becomes a monthly structure, not a one-off.",
          "Once a month, make it with someone outside your regular circle — relationships need cultivation to survive life's natural drift."
        ],
        "benefit": "Holt-Lunstad et al. (PLOS Medicine, 2010) combined 148 studies and more than 300,000 people. Those with stronger social ties had 50% higher odds of being alive at the end of the study period, a link comparable in size to well-known risk factors. The studies observe people, so they cannot prove cause. A date in the diary does one simple thing: it turns \"we should catch up\" into something that happens.",
        "source": "Holt-Lunstad et al., PLOS Medicine 2010",
        "sourceUrl": "https://doi.org/10.1371/journal.pmed.1000316"
      },
      {
        "id": "w8h3",
        "title": "Write your wellbeing OS — one page",
        "micro": "Your non-negotiables, your values, your three anchors",
        "time": "30 min once",
        "howTo": [
          "Section 1: my 5 non-negotiable habits. The habit 'Review your habit stack' helps you choose them. Write them as instructions to yourself: 'Every day I...'",
          "Section 2: my values in 3 words, taken from 'Write your good life in 3 sentences'. Simple nouns: 'depth, presence, creation'.",
          "Section 3: What I do when I am struggling — coping anchor: 'When I notice I am off track, I always start with: breathe, walk, call someone.'",
          "Section 4 (optional): My warning signs — the specific thoughts or behaviours that appear first when I am deteriorating.",
          "Print or hand-write it. Make it physical — digital documents get forgotten.",
          "Give a copy to someone who knows you well. Accountability is infrastructure, not weakness."
        ],
        "benefit": "Deciding in advance \"when this happens, I will do that\" works better than good intentions alone. Gollwitzer & Sheeran (2006) combined 94 tests of these if-then plans and found a medium to large effect on reaching goals. That is why this page asks what you will do when things get hard, not only what you value. On a bad day, the decision is already made.",
        "source": "Gollwitzer & Sheeran, Advances in Experimental Social Psychology 2006",
        "sourceUrl": "https://doi.org/10.1016/S0065-2601(06)38002-1"
      },
      {
        "id": "w8h4",
        "title": "Celebrate — genuinely, specifically",
        "micro": "Note what changed. Tell someone. Mark the moment.",
        "time": "10 min",
        "howTo": [
          "Write 3 specific things that are genuinely different about you compared to when you started. Not what you did — what changed.",
          "Tell one person whose opinion matters to you what you accomplished, why it was difficult, and what it means to you.",
          "Do something that feels like a genuine reward — a meal you love, an experience you have been postponing, a meaningful purchase.",
          "Keep a trace of this moment, so you can come back to it on a harder day.",
          "Take one photo or write one sentence that captures this moment and why it mattered.",
          "The program does not end here — it restarts. You now know which levers move you. Pull them."
        ],
        "benefit": "This one comes from a book, not a study. In Tiny Habits (2019), BJ Fogg, who runs a behaviour lab at Stanford, argues that emotions create habits: feeling good right after an action makes you want to repeat it. He draws on his research and on coaching thousands of people. A smile, a word to yourself or a message to a friend is enough. The point is to feel it straight away, not to throw a party.",
        "source": "BJ Fogg, Tiny Habits 2019",
        "sourceUrl": "https://bjfogg.com/book"
      }
    ]
  }
];

const PROGRAM_FR = [
  {
    "n": 1,
    "title": "Réinitialiser ta biologie",
    "tagline": "De la lumière, des horaires réguliers, des soirées plus calmes : de quoi régler ton horloge biologique.",
    "habits": [
      {
        "id": "w1h1",
        "title": "Lumière matinale dans les 30 premières minutes",
        "micro": "Sors 10 min — sans lunettes de soleil",
        "time": "10 min",
        "howTo": [
          "Mets un rappel récurrent sur ton téléphone, 15 minutes après ton réveil, pour ne pas oublier les 3 premiers jours.",
          "Sors dans les 30 minutes suivant le réveil — un balcon, un jardin, une terrasse ou le chemin jusqu'à la boulangerie.",
          "Laisse les lunettes de soleil de côté pendant ces quelques minutes, et ne regarde jamais le soleil en face.",
          "Ciel dégagé : 5 à 10 minutes suffisent. Ciel couvert : vise 15 à 20 minutes. Pluie ou avant le lever du soleil : utilise une lampe de luminothérapie 10 000 lux.",
          "Tu ne peux pas sortir ? Assieds-toi à moins d'un mètre d'une fenêtre grande ouverte orientée vers la lumière.",
          "Associe-le à quelque chose que tu fais déjà : un café dehors, la promenade du chien, quelques étirements."
        ],
        "benefit": "La lumière est le principal signal que ton horloge biologique utilise pour distinguer le jour de la nuit. Figueiro et al. (Sleep Health, 2017) ont mesuré pendant une semaine la lumière reçue par 109 employés de bureau : ceux qui en recevaient le plus le matin s'endormaient plus vite le soir, surtout en hiver. L'étude observe des gens dans leur vie normale : elle montre un lien, pas une preuve. Sortir compte, car même un ciel couvert éclaire bien plus qu'une pièce allumée.",
        "source": "Figueiro et al., Sleep Health 2017",
        "sourceUrl": "https://doi.org/10.1016/j.sleh.2017.03.005"
      },
      {
        "id": "w1h2",
        "title": "Heure de réveil fixe — 7 jours/7",
        "micro": "Le même horaire le week-end. Non négociable.",
        "time": "0 effort",
        "howTo": [
          "Choisis une heure de réveil que tu peux tenir chaque jour — week-ends, vacances et lendemains de soirée inclus.",
          "Un seul réveil, pas de snooze. Place le téléphone de l'autre côté de la pièce pour être obligé de te lever.",
          "Trop fatigué(e) ? Couche-toi 30 minutes plus tôt ce soir plutôt que de faire la grasse matinée demain.",
          "Après une mauvaise nuit, garde quand même l'horaire. La fatigue t'aidera à t'endormir le soir suivant.",
          "Le plus dur, c'est le week-end : une longue grasse matinée décale ton horloge, un peu comme un petit décalage horaire.",
          "Laisse-toi environ deux semaines avant de juger l'effet. Les premiers matins sont les plus durs."
        ],
        "benefit": "Phillips et al. (Scientific Reports, 2017) ont suivi 61 étudiants pendant 30 jours. Ceux qui dormaient à des heures régulières avaient de meilleures notes, et l'horloge biologique des dormeurs irréguliers était décalée vers le soir. Des expositions différentes à la lumière expliquent sans doute une bonne part de cet écart. L'étude est petite et montre un lien, pas une cause. Une heure de réveil fixe est la façon la plus simple d'agir : tu ne décides pas du moment où tu t'endors, mais tu décides de celui où tu te lèves.",
        "source": "Phillips et al., Scientific Reports 2017",
        "sourceUrl": "https://doi.org/10.1038/s41598-017-03171-4"
      },
      {
        "id": "w1h3",
        "title": "Téléphone hors de la chambre",
        "micro": "Achète un réveil à 5€ ce soir",
        "time": "5 min installation",
        "howTo": [
          "Commande ou achète un réveil basique ce soir — n'importe quelle pharmacie ou supermarché en vend pour moins de 10€.",
          "Choisis un endroit fixe pour charger ton téléphone hors de la chambre : couloir, plan de travail cuisine, salon.",
          "Active le mode Ne pas déranger de 21h à 7h — autorise les appels des 'favoris' pour les vraies urgences.",
          "Préviens ta famille et tes proches la première semaine pour qu'ils ne s'attendent pas à des réponses tardives.",
          "Si l'anxiété monte les 3 premières nuits, éloigne le téléphone encore plus plutôt que de le rapprocher.",
          "Remplace le scroll du soir par un livre, un carnet ou une courte pratique de respiration — le vide doit être rempli, pas seulement créé."
        ],
        "benefit": "Hughes et Burke (Computers in Human Behavior, 2018) ont demandé à des volontaires de laisser leur smartphone hors de la chambre pendant une semaine. Ils ont ensuite déclaré se sentir plus heureux, mieux dormir et être moins accros à leur téléphone. Ces résultats viennent de questionnaires, sur une courte durée : ils sont encourageants, pas définitifs. L'avantage d'éloigner le téléphone, c'est que tu décides une seule fois : au coucher, il n'y a plus rien à quoi résister.",
        "source": "Hughes & Burke, Computers in Human Behavior 2018",
        "sourceUrl": "https://doi.org/10.1016/j.chb.2018.03.047"
      },
      {
        "id": "w1h4",
        "title": "Filtre lumière bleue automatique à 19h",
        "micro": "Night Shift programmé — une fois réglé, oublié à jamais",
        "time": "2 min installation",
        "howTo": [
          "iPhone : Réglages → Affichage et luminosité → Night Shift → Programmé → de 19h à 7h, curseur sur 'Plus chaud'.",
          "Mac : Préférences système → Moniteurs → Night Shift → Programmé → personnalisé de 19h à 7h.",
          "Android : Paramètres → Affichage → Mode nuit / Confort visuel → Programmer → à partir du coucher du soleil.",
          "Windows : Paramètres → Système → Affichage → Éclairage nocturne → Programmer → activer de 19h.",
          "L'étape qui compte le plus : pose téléphone et tablette pendant la dernière heure avant le coucher.",
          "Diminue les lumières au plafond le soir — utilise des lampes, bougies ou LED chauds (2700K ou moins)."
        ],
        "benefit": "Les écrans lumineux du soir perturbent bien le sommeil. Chang et al. (PNAS, 2015) ont comparé une liseuse rétroéclairée à un livre papier : avec la liseuse, la mélatonine du soir baissait de moitié, l'endormissement était plus tardif et les lecteurs moins alertes le lendemain. Mais le filtre seul ne suffit pas. Duraccio et al. (Sleep Health, 2021) ont testé Night Shift auprès de 167 jeunes adultes : ils n'ont pas mieux dormi qu'avec un téléphone sans filtre. Prends donc 19h comme un signal pour baisser les lumières et poser les écrans plus tôt. C'est cette partie qui compte.",
        "source": "Chang et al., PNAS 2015",
        "sourceUrl": "https://doi.org/10.1073/pnas.1418490112"
      }
    ]
  },
  {
    "n": 2,
    "title": "L'éveil du corps",
    "tagline": "Bois, respire, marche. Réveille ton corps en douceur.",
    "habits": [
      {
        "id": "w2h1",
        "title": "500 ml d'eau dès le réveil",
        "micro": "Bouteille prête sur la table de nuit la veille",
        "time": "2 min/jour",
        "howTo": [
          "Remplis un verre ou une bouteille de 500 ml chaque soir et pose-le sur ta table de nuit.",
          "Bois-le entièrement dans les 10 premières minutes du réveil, avant le café, le thé, la nourriture ou le téléphone.",
          "Ajoute un filet de citron si tu aimes le goût. Tu n'as besoin ni de sel ni d'électrolytes.",
          "Fraîche ou à température ambiante : bois-la comme tu la préfères.",
          "En déplacement ? Utilise une bouteille que tu as déjà — la constance compte plus que le récipient.",
          "Associe-le à une autre action matinale (poser les pieds sur le sol froid, ouvrir les rideaux) pour ancrer la routine."
        ],
        "benefit": "Ganio et al. (British Journal of Nutrition, 2011) ont montré qu'une perte d'eau de 1 à 2 % du poids suffit : 26 jeunes hommes ont fait plus d'erreurs d'attention et se sont sentis plus fatigués et tendus. Les effets étaient faibles, et la déshydratation venait de l'exercice, pas d'une nuit de sommeil. Un verre au réveil n'a donc rien de miraculeux, mais c'est une façon facile de bien commencer. Bois selon ta soif : 500 ml est un repère, pas une règle.",
        "source": "Ganio et al., British Journal of Nutrition 2011",
        "sourceUrl": "https://doi.org/10.1017/S0007114511002005"
      },
      {
        "id": "w2h2",
        "title": "Respiration 4-7-8 — 4 cycles",
        "micro": "Inspire 4s · retiens 7s · expire 8s — avant tout écran",
        "time": "2 min/jour",
        "howTo": [
          "Assieds-toi ou allonge-toi avec le dos droit. Place le bout de ta langue derrière les incisives supérieures.",
          "Expire complètement par la bouche avec un son soufflé.",
          "Ferme la bouche, inspire doucement par le nez pendant 4 secondes.",
          "Retiens ta respiration complètement pendant 7 secondes.",
          "Expire audiblement par la bouche pendant 8 secondes — deux fois plus long que l'inspire.",
          "Répète pour 4 cycles complets. Fais-le au réveil et avant tout moment de stress."
        ],
        "benefit": "Une expiration longue et lente ralentit le cœur. Vierra et al. (Physiological Reports, 2022) ont testé la respiration 4-7-8 sur une quarantaine de jeunes adultes en bonne santé : le rythme cardiaque et la pression systolique baissaient juste après l'exercice. Une étude de 2025 sur 84 étudiants a trouvé plus d'effet sur le rythme cardiaque avec six respirations régulières par minute, et pas de vrai changement d'humeur. Vois donc la 4-7-8 comme une façon simple de faire une pause, pas comme un traitement. Si retenir ton souffle te fait tourner la tête, raccourcis les durées.",
        "source": "Vierra et al., Physiological Reports 2022",
        "sourceUrl": "https://doi.org/10.14814/phy2.15389"
      },
      {
        "id": "w2h3",
        "title": "Retarder le premier café de 90 minutes",
        "micro": "D'abord de l'eau et de la lumière, le café ensuite",
        "time": "0 effort",
        "howTo": [
          "Programme un rappel 'café autorisé' exactement 90 minutes après ton réveil.",
          "Occupe ce temps avec de l'eau, de la lumière et un peu de mouvement.",
          "Décaféiné, thé de plantes ou eau chaude au citron sont autorisés pendant l'attente.",
          "Si tu bois beaucoup de café, tu auras peut-être un léger mal de tête pendant quelques jours. C'est un sevrage de caféine ordinaire.",
          "Maintiens la caféine totale sous 400 mg/jour et arrête toute caféine au moins 8 heures avant ton coucher.",
          "Si 90 minutes te gâchent la matinée, laisse tomber et garde seulement l'heure limite. C'est la partie qui repose sur des preuves."
        ],
        "benefit": "Soyons clairs : attendre 90 minutes est un conseil très répandu, mais nous n'avons trouvé aucune étude montrant qu'il évite le coup de barre de l'après-midi. Ce qui est solide, c'est l'autre bout de la journée. Drake et al. (Journal of Clinical Sleep Medicine, 2013) ont donné à 12 bons dormeurs 400 mg de caféine, soit environ quatre tasses, six heures avant le coucher : ils ont perdu plus d'une heure de sommeil, souvent sans s'en rendre compte. Retarder le premier café laisse de la place à l'eau et à la lumière. Veille seulement à ne pas décaler aussi le dernier.",
        "source": "Drake et al., Journal of Clinical Sleep Medicine 2013",
        "sourceUrl": "https://doi.org/10.5664/jcsm.3170"
      },
      {
        "id": "w2h4",
        "title": "20 min de marche — une ancre quotidienne",
        "micro": "Remplace un segment de trajet définitivement",
        "time": "20 min/jour",
        "howTo": [
          "Choisis un trajet existant et modifie-le définitivement : descends un arrêt plus tôt, gare-toi 10 minutes plus loin.",
          "Pas de trajet ? Marche immédiatement après le petit-déjeuner ou après le déjeuner.",
          "Laisse ton téléphone dans ta poche — cette marche est un temps de pensée, pas un temps de contenu.",
          "Choisis le parcours le plus vert ou le plus dégagé, même s'il est un peu plus long.",
          "Marche à une allure confortable, qui te laisse parler.",
          "Pluie ou froid : prends la bonne veste. Et si tu rates un jour, vas-y simplement le lendemain."
        ],
        "benefit": "Paluch et al. (The Lancet Public Health, 2022) ont réuni 15 études portant sur 47 471 adultes suivis environ sept ans. Par rapport aux personnes qui faisaient environ 3 500 pas par jour, celles qui en faisaient environ 5 800 avaient un risque de décès inférieur de 40 % pendant l'étude. Le bénéfice plafonne entre 6 000 et 8 000 pas après 60 ans, et entre 8 000 et 10 000 avant. Ce sont des associations : les gens en meilleure santé marchent aussi davantage. Vingt minutes représentent environ 2 000 pas, soit à peu près l'écart entre ces deux premiers groupes.",
        "source": "Paluch et al., The Lancet Public Health 2022",
        "sourceUrl": "https://doi.org/10.1016/S2468-2667(21)00302-9"
      }
    ]
  },
  {
    "n": 3,
    "title": "Architecture de la gratitude",
    "tagline": "Remarque ce qui va bien, et mets des mots précis dessus.",
    "habits": [
      {
        "id": "w3h1",
        "title": "3 gratitudes spécifiques chaque soir",
        "micro": "Carnet papier — va dans le spécifique, pas le générique",
        "time": "5 min/jour",
        "howTo": [
          "Chaque soir, écris trois choses qui se sont bien passées aujourd'hui et explique brièvement pourquoi.",
          "Utilise un carnet papier — pas ton téléphone — et garde-le sur ta table de nuit.",
          "Les entrées peuvent être petites ou grandes : 'j'ai réussi à sortir du lit', 'mon collègue a ri de ma blague'.",
          "Ajoute toujours le 'pourquoi' : 'le barista se souvient de ma commande — je me suis senti(e) reconnu(e) dans cette nouvelle ville'.",
          "Fais-le à la même heure chaque soir, idéalement 10 à 30 minutes avant de dormir.",
          "Si tu rates un jour, ne rattrape pas — recommence simplement le lendemain."
        ],
        "benefit": "Emmons et McCullough (2003) ont demandé à des participants de noter régulièrement ce pour quoi ils étaient reconnaissants. Sur plusieurs mesures de bien-être, ils allaient mieux que ceux qui notaient des contrariétés ou des événements neutres. L'effet le plus net portait sur les émotions positives. Reste mesuré dans tes attentes : une méta-analyse de 2021 portant sur 27 études (Cregg et Cheavens) n'a trouvé qu'un petit effet sur les symptômes de dépression et d'anxiété. C'est une façon agréable de finir la journée, pas un traitement.",
        "source": "Emmons & McCullough, Journal of Personality and Social Psychology 2003",
        "sourceUrl": "https://doi.org/10.1037/0022-3514.84.2.377"
      },
      {
        "id": "w3h2",
        "title": "Écrire une lettre de gratitude",
        "micro": "À n'importe qui, vivant ou non. Tu n'es pas obligé(e) de l'envoyer.",
        "time": "20 min une fois",
        "howTo": [
          "Choisis une personne qui a eu un impact significatif sur ta vie et n'a jamais été vraiment remerciée.",
          "Écris une lettre complète (300+ mots) : décris précisément ce qu'elle a fait, comment ça t'a affecté(e) et où tu en es aujourd'hui.",
          "Utilise des détails concrets — nomme le moment, les mots, la sensation.",
          "Tu n'as pas à l'envoyer. Si tu peux, lis-la à voix haute à la personne : c'est la version testée par l'étude.",
          "Si la personne est décédée, écris quand même. Les mots comptent toujours.",
          "Garde une copie. Relis-la la prochaine fois que tu te sens à plat."
        ],
        "benefit": "Seligman et al. (American Psychologist, 2005) ont comparé en ligne plusieurs exercices courts. Écrire une lettre de remerciement et la remettre en personne donnait le plus grand gain de bonheur, mais il s'estompait plus vite que celui des trois bonnes choses notées chaque soir. Une réplication de 2012 a aussi vu le bonheur augmenter, mais l'exercice de comparaison faisait aussi bien. L'étude portait sur des lettres vraiment remises. Garder la tienne pour toi reste un bel exercice, mais ce n'est pas celui qui a été mesuré.",
        "source": "Seligman et al., American Psychologist 2005",
        "sourceUrl": "https://doi.org/10.1037/0003-066X.60.5.410"
      },
      {
        "id": "w3h3",
        "title": "Savourer un moment quotidien — les yeux ouverts",
        "micro": "Pause de 30 secondes. Remarque texture, son, température.",
        "time": "30 sec/jour",
        "howTo": [
          "Choisis un moment qui existe déjà dans ta journée — la première gorgée de café, un repas, une promenade.",
          "Quand ce moment arrive, arrête-toi. Pose ton téléphone. Prends une respiration lente.",
          "Remarque trois détails sensoriels : un son, une texture, une température ou une odeur.",
          "Dis intérieurement : 'Je suis ici, et c'est bien.' Reste dans le moment 20 à 30 secondes.",
          "Reviens au même moment chaque jour pour ancrer l'habitude — la nouveauté n'est pas le but, l'attention l'est.",
          "Pas d'applis, pas de minuteries, pas de photos : savourer à travers un écran n'est pas savourer."
        ],
        "benefit": "Savourer, c'est rester avec un moment agréable au lieu de le laisser filer. Jose, Lim et Bryant (The Journal of Positive Psychology, 2012) ont suivi 101 personnes pendant 30 jours : plus elles savouraient les bons moments de leur journée, meilleure était leur humeur. Le lien était le plus fort les jours où il y avait peu de bonnes choses. L'étude repose sur ce que les gens déclarent : elle montre un lien, pas une cause.",
        "source": "Jose, Lim & Bryant, The Journal of Positive Psychology 2012",
        "sourceUrl": "https://doi.org/10.1080/17439760.2012.671345"
      },
      {
        "id": "w3h4",
        "title": "Un repas sans écran par jour, assis(e)",
        "micro": "Commence par le déjeuner. Téléphone dans un tiroir.",
        "time": "Quotidien",
        "howTo": [
          "Commence par le repas le plus facile — généralement le déjeuner, puis un dîner, puis le petit-déjeuner.",
          "Téléphone retourné dans un tiroir, un sac ou une autre pièce — pas à côté de l'assiette.",
          "Assieds-toi à table. Manger debout ou à ton bureau ne compte pas.",
          "Mâche chaque bouchée un peu plus que d'habitude et pose les couverts entre les bouchées.",
          "Remarque 3 choses sur la nourriture : température, texture et une note de saveur.",
          "Si tu manges avec d'autres, utilise le temps pour une vraie conversation — pas de télé en fond sonore."
        ],
        "benefit": "Quand ton attention est ailleurs, tu te souviens moins de ce que tu as mangé. Robinson et al. (American Journal of Clinical Nutrition, 2013) ont passé en revue 24 études : les personnes distraites pendant le repas mangeaient un peu plus sur le moment, et encore davantage plus tard dans la journée. Une nouvelle revue de 2026 confirme cet effet plus tard dans la journée ; pendant le repas, il est moins constant. Un repas sans écran ne demande ni privation ni calcul. Tu remarques simplement ce qu'il y a dans ton assiette.",
        "source": "Robinson et al., American Journal of Clinical Nutrition 2013",
        "sourceUrl": "https://doi.org/10.3945/ajcn.112.045245"
      }
    ]
  },
  {
    "n": 4,
    "title": "Vitalité sociale",
    "tagline": "Prends soin des gens qui prennent soin de toi.",
    "habits": [
      {
        "id": "w4h1",
        "title": "Une vraie conversation chaque jour",
        "micro": "Appel, pas SMS. Sans ordre du jour. Écoute plus que tu ne parles.",
        "time": "15 min/jour",
        "howTo": [
          "Choisis la voix ou la vidéo plutôt que le texte : tu entends le ton, pas seulement les mots.",
          "Commence par une vraie question : 'Comment tu vas vraiment ?' ou 'Qu'est-ce qui t'occupe l'esprit en ce moment ?'",
          "Écoute sans préparer ta prochaine phrase. Pose une question de suivi avant de partager ton propre avis.",
          "Vise au moins une personne par jour — famille, ami(e), collègue, voisin(e). Fais tourner la liste.",
          "15 minutes suffisent. La qualité prime sur la durée.",
          "Si la journée est trop chargée : envoie un message vocal de 30 secondes avec une vraie question."
        ],
        "benefit": "Hall et al. (Communication Research, 2023) ont demandé à plus de 900 personnes d'avoir dans la journée un type précis de conversation : prendre des nouvelles, plaisanter ou vraiment écouter, par exemple. Le soir, une seule bonne conversation suffisait pour se sentir plus proche des autres et moins stressé. Plusieurs, c'était encore mieux, et le face-à-face marchait le mieux. L'étude de Harvard sur le développement adulte, lancée en 1938, va dans le même sens à l'échelle d'une vie : les plus satisfaits de leurs relations à 50 ans étaient les plus en forme à 80 ans.",
        "source": "Hall et al., Communication Research 2023",
        "sourceUrl": "https://doi.org/10.1177/00936502221139363"
      },
      {
        "id": "w4h2",
        "title": "Un acte de gentillesse par jour",
        "micro": "Spécifique, spontané, dirigé vers une personne",
        "time": "Quotidien",
        "howTo": [
          "Rends-le spécifique et personnel — une action directe pour une personne précise que tu peux voir.",
          "Exemples : préparer le café d'un(e) collègue, écrire 'j'ai pensé à toi', retenir l'ascenseur, laisser passer la voiture derrière toi.",
          "Fais varier le destinataire sur la semaine — ne donne pas toujours à la même personne.",
          "Pas besoin d'en parler ensuite. Le geste suffit.",
          "Remarque comment tu te sens dans les minutes qui suivent.",
          "Une fois l'habitude quotidienne ancrée, choisis un 'grand' acte par mois : don, bénévolat, aide pratique."
        ],
        "benefit": "Dunn, Aknin et Norton (Science, 2008) ont montré que les personnes qui dépensaient de l'argent pour quelqu'un d'autre finissaient la journée plus heureuses que celles qui le dépensaient pour elles-mêmes. Des réplications plus larges retrouvent cet effet, mais plus petit, et pas dans toutes les expériences. Ces études portent sur des dépenses, pas sur tous les gestes : le passage à un acte de gentillesse par jour est notre choix. Cela ne coûte pas grand-chose de vérifier par toi-même.",
        "source": "Dunn, Aknin & Norton, Science 2008",
        "sourceUrl": "https://doi.org/10.1126/science.1150952"
      },
      {
        "id": "w4h3",
        "title": "Remplace une session de scroll par un vrai appel",
        "micro": "Quelqu'un que tu voulais rappeler depuis un moment",
        "time": "Quotidien",
        "howTo": [
          "Identifie ton moment de scroll habituel : trajet, pause déjeuner, avant de dormir.",
          "Prends un de ces créneaux et remplace-le une fois par jour par un appel téléphonique.",
          "Garde une liste tournante de 5 personnes à qui tu dois un appel.",
          "Une phrase suffit pour commencer : 'Je pensais à toi, tu as 5 minutes ?'",
          "Cinq minutes comptent. Un appel court reste une vraie conversation.",
          "S'ils ne répondent pas, laisse un message vocal chaleureux — l'habitude, c'est l'acte de tendre la main, pas le décroché."
        ],
        "benefit": "On envoie souvent un message parce qu'on imagine qu'un appel sera gênant. Kumar et Epley (Journal of Experimental Psychology: General, 2021) l'ont vérifié : les personnes qui se parlaient de vive voix se sentaient plus proches que celles qui s'écrivaient, sans que ce soit plus gênant. La gêne est surtout dans l'idée qu'on s'en fait. Un appel remplace donc bien quelques minutes de scroll.",
        "source": "Kumar & Epley, Journal of Experimental Psychology: General 2021",
        "sourceUrl": "https://doi.org/10.1037/xge0000962"
      },
      {
        "id": "w4h4",
        "title": "Exprime ta reconnaissance à quelqu'un aujourd'hui",
        "micro": "Spécifique, sincère, à voix haute ou par écrit",
        "time": "2 min/jour",
        "howTo": [
          "Choisis une personne dans ta journée. Dis — ou écris — exactement ce que tu apprécies et pourquoi.",
          "Spécifique, pas générique : 'J'ai apprécié comment tu as géré cette réunion — ton calme m'a permis de rester concentré(e).'",
          "Fais-le en personne quand tu peux.",
          "Pour les messages écrits, utilise une vraie phrase, pas un emoji.",
          "Ça fonctionne aussi avec des inconnus : 'Vous avez rendu ça vraiment agréable, merci' à un caissier ou un chauffeur.",
          "Une fois par semaine, fais-le pour quelqu'un que tu vois trop souvent pour le remercier normalement."
        ],
        "benefit": "Kumar et Epley (Psychological Science, 2018) ont demandé à des participants d'écrire une lettre de remerciement et de deviner comment elle serait reçue. Ils surestimaient la gêne de l'autre, et sous-estimaient sa surprise et sa joie. Beaucoup craignaient aussi de mal trouver leurs mots, ce qui comptait bien moins pour le destinataire. Si tu hésites, il y a donc de bonnes chances que ton merci touche plus que tu ne le penses.",
        "source": "Kumar & Epley, Psychological Science 2018",
        "sourceUrl": "https://doi.org/10.1177/0956797618772506"
      }
    ]
  },
  {
    "n": 5,
    "title": "Attention et émerveillement",
    "tagline": "Offre un vrai repos à ton attention.",
    "habits": [
      {
        "id": "w5h1",
        "title": "10 minutes de méditation — chaque matin",
        "micro": "Headspace · Petit Bambou · ou suis simplement ta respiration",
        "time": "10 min/jour",
        "howTo": [
          "Fais-le avant de consulter tes mails ou réseaux sociaux — que ce soit le premier acte intentionnel de la journée.",
          "Utilise une appli guidée les 2 premières semaines : Headspace, Petit Bambou ou Waking Up.",
          "Assieds-toi confortablement sur une chaise ou au sol, dos droit.",
          "Ferme les yeux, règle un minuteur sur 10 minutes et concentre-toi sur la sensation physique de ta respiration.",
          "Quand ton esprit s'égare (il le fera — ce n'est pas un échec, c'est l'exercice), remarque simplement la pensée et reviens doucement.",
          "Progresser, ce n'est pas avoir moins de pensées. C'est remarquer plus vite que tu t'es égaré(e), et revenir."
        ],
        "benefit": "Goyal et al. (JAMA Internal Medicine, 2014) ont analysé 47 essais réunissant 3 515 participants. Les programmes de pleine conscience réduisaient l'anxiété de façon modérée après huit semaines, et plus légèrement après trois à six mois. Tu as peut-être lu que la méditation transforme le cerveau en huit semaines : une étude plus large de 2022 (Kral et al., Science Advances) a cherché ces changements et ne les a pas trouvés. Les programmes étudiés demandent en général plus de dix minutes par jour : vois celles-ci comme une porte d'entrée.",
        "source": "Goyal et al., JAMA Internal Medicine 2014",
        "sourceUrl": "https://doi.org/10.1001/jamainternmed.2013.13018"
      },
      {
        "id": "w5h2",
        "title": "Marche de l'émerveillement — une fois par semaine",
        "micro": "Marche lentement. Lève les yeux. Remarque l'échelle et la beauté.",
        "time": "20 min/semaine",
        "howTo": [
          "Marche seul(e) — l'émerveillement est plus difficile en conversation et plus facile dans le silence.",
          "Cherche des choses qui semblent vastes, belles ou complexes : ciel, eau, architecture, arbres.",
          "Marche lentement, regarde autour de toi plutôt qu'en toi, et arrête-toi si quelque chose te touche.",
          "Prends une brève photo d'une chose qui t'a vraiment ému(e) — pas pour partager, mais pour ancrer le souvenir.",
          "Quinze minutes suffisent : c'est la durée utilisée dans l'étude.",
          "Pas de podcast ni d'appel, pour que ton attention reste sur ce qui t'entoure."
        ],
        "benefit": "Sturm et al. (Emotion, 2022) ont proposé à des personnes âgées une marche de 15 minutes chaque semaine pendant huit semaines. La moitié devait chercher ce qui l'émerveillait. Ce groupe ressentait plus d'émerveillement et de bienveillance envers les autres, et sa détresse quotidienne baissait davantage avec le temps. Sur leurs photos, les participants prenaient peu à peu moins de place, et le paysage davantage. L'étude est petite, une soixantaine de personnes, mais l'idée est simple à essayer : la même marche, une autre attention.",
        "source": "Sturm et al., Emotion 2022",
        "sourceUrl": "https://doi.org/10.1037/emo0000876"
      },
      {
        "id": "w5h3",
        "title": "Une heure sans numérique par jour",
        "micro": "La même heure chaque jour — la constance compte plus que la durée",
        "time": "60 min/jour",
        "howTo": [
          "Choisis la même heure chaque jour — matin ou soir, pas aléatoire.",
          "Mets ton téléphone dans un tiroir ou une autre pièce.",
          "Remplace le temps par une activité physique non numérique : lecture, cuisine, marche, journal, instrument, étirements.",
          "Dis aux personnes qui ont besoin de le savoir que tu es hors ligne de X à Y.",
          "Commence par 30 minutes si 60 semble impossible, mais engage-toi sur le même créneau chaque jour.",
          "Les premières fois peuvent être inconfortables. Remarque ce qui vient quand le calme s'installe."
        ],
        "benefit": "Castelo et al. (PNAS Nexus, 2025) ont bloqué l'internet mobile sur le téléphone de volontaires pendant deux semaines, dans un essai mené auprès de 467 personnes. Les appels et les SMS marchaient toujours. Le temps d'écran a presque été divisé par deux, et le bien-être, la santé mentale et l'attention se sont améliorés. Une heure par jour est une version bien plus douce : attends-toi à un effet plus doux aussi. Une heure fixe aide, car tes proches savent quand tu n'es pas joignable, et tu n'as plus à décider à chaque fois.",
        "source": "Castelo et al., PNAS Nexus 2025",
        "sourceUrl": "https://doi.org/10.1093/pnasnexus/pgaf017"
      },
      {
        "id": "w5h4",
        "title": "20 minutes dans la nature aujourd'hui",
        "micro": "Parc, jardin, bord de l'eau — pas un fond d'écran",
        "time": "20 min/jour",
        "howTo": [
          "Trouve l'espace vert le plus proche — un parc, un jardin, un bord de rivière ou un chemin forestier.",
          "Laisse les écouteurs de côté au moins une fois par semaine.",
          "Assieds-toi ou marche lentement, comme tu préfères : dans l'étude, cela ne changeait rien.",
          "Temps nuageux ou froid ? Ça compte quand même.",
          "Pas de parc à proximité ? Commence par une rue ou une place arborée. Dans l'étude, les sorties commençaient à dix minutes.",
          "Combine avec la marche de l'émerveillement si possible."
        ],
        "benefit": "Hunter et al. (Frontiers in Psychology, 2019) ont suivi 36 citadins pendant huit semaines et mesuré dans leur salive le cortisol, une hormone du stress. Il baissait plus vite que d'habitude pendant le temps passé dans la nature, et chaque minute comptait le plus entre 20 et 30 minutes. Être assis ou marcher ne changeait rien. L'étude est petite et n'a pas de groupe de comparaison. Une autre enquête, auprès de près de 20 000 personnes en Angleterre, associe au moins deux heures de nature par semaine à une meilleure santé (White et al., 2019).",
        "source": "Hunter et al., Frontiers in Psychology 2019",
        "sourceUrl": "https://doi.org/10.3389/fpsyg.2019.00722"
      }
    ]
  },
  {
    "n": 6,
    "title": "Mouvement et résilience",
    "tagline": "Bouge un peu plus, et rends les bons choix plus faciles.",
    "habits": [
      {
        "id": "w6h1",
        "title": "Exercice aérobique 3 fois par semaine",
        "micro": "20–30 min à intensité conversationnelle",
        "time": "3×20 min",
        "howTo": [
          "Choisis n'importe quelle activité aérobique que tu peux réellement faire 3 fois par semaine.",
          "Intensité cible : le 'test de la conversation' — tu peux dire une phrase entière mais tu ne choisirais pas de chanter.",
          "Programme les 3 séances dans ton agenda maintenant, comme des rendez-vous fixes.",
          "Rater une séance n'annule rien — fais simplement la suivante.",
          "Pas de salle nécessaire : un jogging dehors, un vélo au travail ou une nage comptent.",
          "Si tu ressens de la résistance, réduis l'objectif à 15 minutes plutôt que de sauter."
        ],
        "benefit": "Chekroud et al. (The Lancet Psychiatry, 2018) ont comparé 1,2 million d'adultes américains. Ceux qui faisaient de l'exercice déclaraient 43 % de mauvais jours de santé mentale en moins sur le dernier mois, soit environ un jour et demi de moins. Le lien était le plus fort pour des séances d'environ 45 minutes, trois à cinq fois par semaine. C'est une association : aller bien aide aussi à faire de l'exercice. Si 45 minutes, c'est trop pour l'instant, commence par 20.",
        "source": "Chekroud et al., The Lancet Psychiatry 2018",
        "sourceUrl": "https://doi.org/10.1016/S2215-0366(18)30227-X"
      },
      {
        "id": "w6h2",
        "title": "Finir ta douche avec 30 sec d'eau froide",
        "micro": "Chaud d'abord, froid en dernier. Respire à travers.",
        "time": "Quotidien",
        "howTo": [
          "Finis ta douche chaude normale exactement comme d'habitude.",
          "Tourne la température au froid (aussi froid que possible) pendant les 30 dernières secondes.",
          "Respire lentement et régulièrement — l'envie de haleter passe en 5 à 10 secondes si tu contrôles l'expiration.",
          "Ne retiens pas ta respiration — garde un rythme lent : inspire par le nez, expire par la bouche.",
          "Inutile d'aller plus loin : dans l'essai, 30 secondes faisaient aussi bien que 90.",
          "Arrête si tu te sens mal. En cas de problème cardiaque ou de grossesse, parles-en d'abord à un médecin."
        ],
        "benefit": "Buijze et al. (PLOS ONE, 2016) ont demandé à plus de 3 000 adultes de finir leur douche par 30, 60 ou 90 secondes d'eau froide pendant un mois, ou de ne rien changer. Les groupes à l'eau froide ont eu 29 % d'arrêts de travail en moins. Ils étaient pourtant malades autant de jours : ils allaient simplement travailler plus souvent. Trente secondes faisaient aussi bien que quatre-vingt-dix. En cas de problème cardiaque ou de grossesse, demande d'abord l'avis d'un médecin.",
        "source": "Buijze et al., PLOS ONE 2016",
        "sourceUrl": "https://doi.org/10.1371/journal.pone.0161749"
      },
      {
        "id": "w6h3",
        "title": "Désencombrer un espace que tu utilises chaque jour",
        "micro": "Bureau, table de nuit ou plan de travail — un seul",
        "time": "30 min une fois",
        "howTo": [
          "Choisis une surface précise — pas une pièce, pas un étage : un bureau, une table de nuit, un plan de travail.",
          "Retire tout de la surface. Nettoie-la. Puis remets uniquement ce qui appartient vraiment là et est utilisé chaque jour.",
          "Applique la règle des 3 boîtes pour tout ce que tu as retiré : garder, donner, jeter.",
          "Établis une règle : une fois cette surface dégagée, elle fonctionne en mode 1 entrée pour 1 sortie.",
          "Prends une photo avant/après et garde-la dans ton téléphone.",
          "N'étends pas à d'autres surfaces pour l'instant — une surface faite complètement vaut mieux que cinq commencées."
        ],
        "benefit": "Quand plusieurs objets partagent ton champ de vision, ils se disputent l'attention du cerveau. McMains et Kastner (The Journal of Neuroscience, 2011) l'ont montré en imagerie : plus une scène est difficile à organiser en groupes clairs, plus l'attention doit travailler. L'étude portait sur des formes simples à l'écran, pas sur des bureaux. L'appliquer à un plan de travail rangé est notre lecture, pas sa conclusion. Une seule surface dégagée reste un petit chantier qu'on peut finir, et dont on voit le résultat chaque jour.",
        "source": "McMains & Kastner, The Journal of Neuroscience 2011",
        "sourceUrl": "https://doi.org/10.1523/JNEUROSCI.3766-10.2011"
      },
      {
        "id": "w6h4",
        "title": "Réaménage ton environnement alimentaire",
        "micro": "Aliments sains à hauteur des yeux. Snacks cachés au fond.",
        "time": "20 min une fois",
        "howTo": [
          "Ouvre ton frigo et déplace tous les aliments sains — fruits, légumes, protéines cuites, yaourts — à hauteur des yeux et au devant.",
          "Déplace les snacks, sucreries, fromages et aliments transformés sur l'étagère du bas, au fond, ou dans des contenants opaques.",
          "Pose un bol de fruits entiers sur le plan de travail — les aliments visibles sont mangés.",
          "Pré-lave et coupe les légumes et stocke-les dans des contenants transparents à hauteur des yeux.",
          "Sers les assiettes en cuisine et laisses-y les plats : se resservir devient un choix.",
          "Achète moins de sortes de snacks à la fois. Moins de choix dans le placard, c'est moins de décisions."
        ],
        "benefit": "Ce qui est à portée de main se mange. La revue Cochrane de Hollands et al. (2019) a réuni 12 études et 1 098 personnes : quand un aliment était placé plus loin, elles en mangeaient moins. Proposer moins d'options d'un aliment réduisait aussi la fréquence à laquelle on le choisissait. Les auteurs jugent le niveau de preuve faible et demandent de meilleures études en conditions réelles. L'intérêt, c'est que tu agis une seule fois, en rangeant les courses, plutôt qu'à chaque envie.",
        "source": "Hollands et al., Cochrane Database of Systematic Reviews 2019",
        "sourceUrl": "https://doi.org/10.1002/14651858.CD012573.pub3"
      }
    ]
  },
  {
    "n": 7,
    "title": "Compassion et sens",
    "tagline": "Traite-toi avec amitié, et cherche ce qui compte.",
    "habits": [
      {
        "id": "w7h1",
        "title": "Pratique d'auto-compassion — 5 min/jour",
        "micro": "Que dirais-je à un(e) ami(e) dans cette situation ? Dis-le-toi.",
        "time": "5 min/jour",
        "howTo": [
          "Quand tu remarques des pensées autocritiques, fais une pause et écris exactement ce que tu te dis.",
          "Puis écris : 'Que dirais-je à un(e) proche qui me dirait exactement ça ?' — sois aussi chaleureux(se) que tu le serais vraiment.",
          "Lis ta réponse compatissante à voix haute, ou dis-la intérieurement en posant doucement une main sur ta poitrine.",
          "La main sur la poitrine est facultative. Garde ce geste s'il t'apaise, oublie-le s'il te gêne.",
          "Fais-le 5 minutes par jour — ou chaque fois qu'une voix autocritique dure apparaît.",
          "Avec le temps, remarque si la réponse bienveillante vient plus vite."
        ],
        "benefit": "L'auto-compassion, c'est te parler comme tu parlerais à un ami. Neff et Germer (Journal of Clinical Psychology, 2013) ont testé un programme d'entraînement auprès de 52 personnes. Par rapport à celles restées sur liste d'attente, les participants étaient plus doux avec eux-mêmes et allaient mieux, et les gains tenaient encore un an après. Une autre étude, de Neff et Vonk (2009), associe l'auto-compassion à une estime de soi plus stable, car elle dépend moins de la réussite. Le programme demandait plus que cinq minutes par jour.",
        "source": "Neff & Germer, Journal of Clinical Psychology 2013",
        "sourceUrl": "https://doi.org/10.1002/jclp.21923"
      },
      {
        "id": "w7h2",
        "title": "Identifie une source de sens aujourd'hui",
        "micro": "Pas un objectif. Un moment, une personne, un pourquoi.",
        "time": "2 min/jour",
        "howTo": [
          "Demande-toi chaque matin, par écrit ou dans ta tête : 'Quelle est une chose que je pourrais faire aujourd'hui qui rendrait la journée valable ?'",
          "Ça ne doit pas être grand — une conversation, une tâche faite avec soin, un moment de beauté.",
          "Écris-le dans un journal ou des notes de téléphone pour avoir une trace de l'intention.",
          "En fin de journée, note si c'est arrivé et — si non — pourquoi. C'est de la data, pas un échec.",
          "Après quelques notes, relis-les. Qu'est-ce qui revient souvent ? Ce sont tes indices.",
          "Fais ensuite un peu plus de place à ces moments."
        ],
        "benefit": "Hill et Turiano (Psychological Science, 2014) ont suivi environ 6 000 adultes américains pendant 14 ans. Ceux qui sentaient que leur vie avait un but vivaient plus longtemps, quel que soit leur âge et qu'ils soient ou non à la retraite. C'était vrai même en tenant compte de leur humeur générale. C'est un lien, pas la preuve que chercher du sens ajoute des années. Nommer une chose qui compte aujourd'hui est une petite façon de t'exercer à le remarquer.",
        "source": "Hill & Turiano, Psychological Science 2014",
        "sourceUrl": "https://doi.org/10.1177/0956797614531799"
      },
      {
        "id": "w7h3",
        "title": "Une heure d'activité de flow par semaine",
        "micro": "Quelque chose d'absorbant, non numérique, adapté à tes compétences",
        "time": "60 min/semaine",
        "howTo": [
          "Choisis une activité qui demande toute ton attention et correspond à ton niveau de compétence actuel — légèrement stimulante, mais pas écrasante.",
          "Exemples : cuisiner une recette complexe, jouer d'un instrument, dessiner, menuiserie, jardinage, écriture.",
          "Bloque 60 minutes et coupe toutes les notifications.",
          "Le début est souvent lent ou agité. C'est normal : continue sans regarder ton téléphone.",
          "Si la tâche est trop facile, augmente la difficulté. Si elle semble écrasante, décompose-la en étapes.",
          "Ensuite, remarque comment tu te sens, et si tu as perdu la notion du temps."
        ],
        "benefit": "Le flow, c'est l'état où une tâche t'absorbe entièrement, parce qu'elle est assez difficile et que tu es assez à l'aise. Csikszentmihalyi et LeFevre (1989) ont interrogé 78 salariés à des moments pris au hasard pendant une semaine. La qualité d'un moment dépendait plus du flow que du fait d'être au travail ou en loisir. Ils ressentaient d'ailleurs le flow plus souvent au travail que pendant leur temps libre, sans doute parce que les loisirs demandent rarement beaucoup. Choisir une activité exigeante est une façon d'y remédier.",
        "source": "Csikszentmihalyi & LeFevre, Journal of Personality and Social Psychology 1989",
        "sourceUrl": "https://doi.org/10.1037/0022-3514.56.5.815"
      },
      {
        "id": "w7h4",
        "title": "Écris ta belle vie en 3 phrases",
        "micro": "Pas des objectifs. Comment ressemble et se sent un bon jour, une bonne année, une belle vie ?",
        "time": "10 min une fois",
        "howTo": [
          "Trouve 15 minutes calmes seul(e) avec un stylo et une feuille blanche.",
          "Écris ces trois amorces de phrases et complète-les honnêtement : 'Un bon jour pour moi c'est...', 'Une bonne année implique...', 'Une belle vie signifie...'",
          "Concentre-toi entièrement sur les sensations et les expériences — pas les réalisations, le revenu ou les possessions.",
          "N'édite pas — écris les premières réponses honnêtes qui viennent.",
          "Garde la page quelque part de visible : collée à un miroir, dans ton portefeuille ou en fond d'écran.",
          "Reviens-y quand une décision est difficile — demande-toi : 'quelle option m'en rapproche ?'"
        ],
        "benefit": "King (Personality and Social Psychology Bulletin, 2001) a demandé à 81 étudiants d'écrire 20 minutes par jour pendant quatre jours. Ceux qui décrivaient le meilleur avenir possible pour eux-mêmes se sentaient mieux ensuite, et trouvaient cela bien moins éprouvant que d'écrire sur un souvenir douloureux. Cinq mois plus tard, ils avaient aussi été moins souvent malades que le groupe de comparaison. Trois phrases sont une version bien plus courte de l'exercice. Si elles te donnent envie d'en écrire plus, continue.",
        "source": "King, Personality and Social Psychology Bulletin 2001",
        "sourceUrl": "https://doi.org/10.1177/0146167201277003"
      }
    ]
  },
  {
    "n": 8,
    "title": "Intégration et élan",
    "tagline": "Garde les habitudes qui te font du bien. Laisse les autres.",
    "habits": [
      {
        "id": "w8h1",
        "title": "Révise ta pile d'habitudes",
        "micro": "Lesquelles ont eu le plus grand impact ? Garde celles-là comme non-négociables.",
        "time": "20 min une fois",
        "howTo": [
          "Prends 20 minutes au calme, quand tu veux.",
          "Parcours le programme pilier par pilier. Note de 1 à 5 chaque habitude essayée : combien a-t-elle changé ce que tu ressens ?",
          "Identifie les 5 habitudes avec le plus d'impact personnel. Ce sont tes non-négociables.",
          "Pour les autres : garde si agréable, modifie si presque fonctionnel, supprime entièrement si vraiment incompatible avec ta vie.",
          "Écris tes 5 non-négociables finaux sur une carte et mets-la quelque part que tu vois chaque matin.",
          "Recommence quand ta vie change. Ce qui te convient changera aussi."
        ],
        "benefit": "Regarder où tu en es t'aide à arriver où tu veux. Harkin et al. (Psychological Bulletin, 2016) ont réuni 138 études et près de 20 000 participants : les personnes encouragées à suivre leurs progrès atteignaient plus souvent leur objectif. L'effet était plus grand quand elles notaient leurs progrès ou les partageaient. Faire le point permet aussi d'abandonner ce qui ne te convient pas, pour laisser de la place au reste.",
        "source": "Harkin et al., Psychological Bulletin 2016",
        "sourceUrl": "https://doi.org/10.1037/bul0000025"
      },
      {
        "id": "w8h2",
        "title": "Programme ton ancre sociale pour le mois prochain",
        "micro": "Un vrai rassemblement avec des gens qui comptent. Dans l'agenda maintenant.",
        "time": "5 min une fois",
        "howTo": [
          "Ouvre ton agenda maintenant et trouve une date dans les 28 prochains jours.",
          "Réserve un rassemblement social — pas 'on devrait se voir' mais un événement précis avec une heure et un lieu.",
          "Ça peut être petit : un dîner, une promenade, un musée, un film. La taille n'a pas d'importance — l'engagement oui.",
          "Envoie l'invitation ou le message avant de fermer cet écran.",
          "Ajoute un rappel mensuel récurrent pour que ça devienne une structure mensuelle.",
          "Une fois par mois, fais-le avec quelqu'un hors de ton cercle habituel."
        ],
        "benefit": "Holt-Lunstad et al. (PLOS Medicine, 2010) ont réuni 148 études et plus de 300 000 personnes. Pour celles qui avaient des liens sociaux plus solides, la cote de survie à la fin du suivi était supérieure de 50 %, un écart comparable à celui de facteurs de risque bien connus. Ces études observent les gens : elles ne prouvent pas la cause. Une date dans l'agenda fait une chose simple : elle transforme « il faut qu'on se voie » en vrai rendez-vous.",
        "source": "Holt-Lunstad et al., PLOS Medicine 2010",
        "sourceUrl": "https://doi.org/10.1371/journal.pmed.1000316"
      },
      {
        "id": "w8h3",
        "title": "Écris ton OS de bien-être — une page",
        "micro": "Tes non-négociables, tes valeurs, tes trois ancres",
        "time": "30 min une fois",
        "howTo": [
          "Section 1 : mes 5 habitudes non négociables. L'habitude « Révise ta pile d'habitudes » t'aide à les choisir.",
          "Section 2 : mes valeurs en 3 mots, tirées de « Écris ta belle vie en 3 phrases ».",
          "Section 3 : Ce que je fais quand je suis en difficulté — ancre d'adaptation : 'Quand je remarque que je suis hors piste, je commence toujours par : respirer, marcher, appeler quelqu'un.'",
          "Section 4 (optionnelle) : Mes signaux d'alerte — les pensées ou comportements spécifiques qui apparaissent en premier quand je me détériore.",
          "Imprime ou écris à la main. Rends-le physique.",
          "Donne une copie à quelqu'un qui te connaît bien."
        ],
        "benefit": "Décider à l'avance « quand ceci arrive, je fais cela » marche mieux que les bonnes intentions seules. Gollwitzer et Sheeran (2006) ont réuni 94 tests de ces plans « si… alors » et trouvé un effet moyen à fort sur l'atteinte des objectifs. C'est pour cela que cette page te demande ce que tu feras quand ce sera difficile, et pas seulement ce qui compte pour toi. Les mauvais jours, la décision est déjà prise.",
        "source": "Gollwitzer & Sheeran, Advances in Experimental Social Psychology 2006",
        "sourceUrl": "https://doi.org/10.1016/S0065-2601(06)38002-1"
      },
      {
        "id": "w8h4",
        "title": "Célèbre — vraiment, spécifiquement",
        "micro": "Note ce qui a changé. Dis-le à quelqu'un. Marque le moment.",
        "time": "10 min",
        "howTo": [
          "Écris 3 choses spécifiques qui sont vraiment différentes chez toi par rapport à tes débuts.",
          "Dis à une personne dont l'opinion compte pour toi ce que tu as accompli, pourquoi c'était difficile et ce que ça signifie pour toi.",
          "Fais quelque chose qui ressemble à une vraie récompense — un repas que tu aimes, une expérience que tu reportes.",
          "Garde une trace de ce moment, pour y revenir un jour plus difficile.",
          "Prends une photo ou écris une phrase qui capture ce moment et pourquoi il comptait.",
          "Le programme ne s'arrête pas ici — il redémarre. Tu sais maintenant quels leviers te font bouger. Actionne-les."
        ],
        "benefit": "Celle-ci vient d'un livre, pas d'une étude. Dans Tiny Habits (2019), BJ Fogg, qui dirige un laboratoire sur le comportement à Stanford, défend l'idée que ce sont les émotions qui créent les habitudes : se sentir bien juste après une action donne envie de la refaire. Il s'appuie sur ses recherches et sur l'accompagnement de milliers de personnes. Un sourire, un mot pour toi ou un message à un proche suffisent. L'important est de le ressentir tout de suite, pas d'organiser une fête.",
        "source": "BJ Fogg, Tiny Habits 2019",
        "sourceUrl": "https://bjfogg.com/book"
      }
    ]
  }
];

export const programFor = (lang) => (lang === 'fr' ? PROGRAM_FR : PROGRAM_EN);

export const habitById = (lang, id) => {
  for (const pillar of programFor(lang)) {
    const habit = pillar.habits.find((x) => x.id === id);
    if (habit) return { habit, pillar };
  }
  return null;
};
