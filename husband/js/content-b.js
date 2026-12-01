// Worlds 5-9: Mars & Venus, Marriage psychology, Chores, Kitchen, Romance
WORLDS.push({
  id: "mars", title: "Mars & Venus", emoji: "🪐", color: "#a855f7",
  desc: "Key ideas from John Gray’s classic (summarised)",
  lessons: [
    { id: "m1", title: "Mr. Fix-It & the cave", cards: [
      { t: "Mr. Fix-It", b: "Gray says that men often show love by solving problems, while women often want empathy first. Unasked-for advice can sound like “you can’t handle this.” Offer understanding before solutions.", src: "Men Are from Mars, Women Are from Venus, ch. 2 (summary)" },
      { t: "The cave", b: "Under stress, many men go quiet and withdraw into their “cave” to think. That’s okay, but tell her: “I need a little time to think. It’s not you. I’ll be back.” Otherwise silence feels like rejection.", src: "Mars & Venus, ch. 3 (summary)" },
      { t: "Not everyone fits", b: "These are generalisations, not laws. Your wife may be the fixer and you the talker. Use them as conversation starters, not boxes.", src: "Note" }
    ], qs: [
      { q: "In Gray’s model, unsolicited advice can feel to her like…", o: ["Deep love", "You think she can’t handle it", "Respect", "Romance"], a: 1, why: "Empathy first; advice when invited." },
      { q: "You need cave time after a stressful day. Best way?", o: ["Disappear silently", "“I’m fried. I need 30 minutes to decompress. It’s not about you. Then I’m all yours.”", "Snap at her so she leaves you alone", "Pretend you’re fine"], a: 1, why: "Announce the cave and the return time." },
      { q: "Mars/Venus ideas should be used as…", o: ["Strict rules for every couple", "Conversation starters to understand each other", "Proof men are better", "Excuses"], a: 1, why: "Every person is unique; ask her." }
    ]},
    { id: "m2", title: "Waves & rubber bands", cards: [
      { t: "The rubber band", b: "Gray describes men as having cycles: close, then pulling away for some independence, then snapping back with love. Her part is not to chase; yours is to always come back warmly.", src: "Mars & Venus, ch. 6 (summary)" },
      { t: "The wave", b: "He describes a woman’s self-esteem rising and falling like a wave. When she’s “in the trough”, she needs you to listen, not to cheer her up or argue her out of it. It passes faster when she feels heard.", src: "Mars & Venus, ch. 7 (summary)" },
      { t: "Scoring points", b: "Gray says men think one big gesture scores 30 points, while to her every act scores 1 point, big or small. So 10 small daily acts beat one expensive gift.", src: "Mars & Venus, ch. 10 (summary)" }
    ], qs: [
      { q: "When she’s at the bottom of her “wave”, she mostly needs…", o: ["A pep talk", "To be listened to without fixing", "Space forever", "Logic"], a: 1, why: "Being heard lifts the wave." },
      { q: "In the “scoring points” idea, a dozen small kind acts compared to one big gift…", o: ["Score more points", "Score less", "Are the same", "Don’t count"], a: 0, why: "Each act scores ~1 point, so small daily acts win." },
      { q: "Which is a great “small point”?", o: ["A surprise tea when she’s tired", "Ignoring her texts", "Fixing her without asking", "Waiting for a birthday"], a: 0, why: "Small, frequent, noticed." },
      { q: "The rubber-band lesson for husbands:", o: ["Pull away without notice", "When you pull away, always come back warmly", "Never need space", "Make her chase you"], a: 1, why: "The return is what matters." }
    ]},
    { id: "m3", title: "Primary love needs", cards: [
      { t: "What she may need most", b: "Gray lists six love needs he says women often prioritise: caring, understanding, respect, devotion, validation and reassurance.", src: "Mars & Venus, ch. 9 (summary)" },
      { t: "What he may need most", b: "And six for men: trust, acceptance, appreciation, admiration, approval and encouragement. Tell her kindly what fills your cup too.", src: "Mars & Venus, ch. 9 (summary)" },
      { t: "Reassurance", b: "Saying “I love you” and showing it again and again is not repetitive to her. Gray says reassurance is a need, not a one-time job.", src: "Summary" }
    ], qs: [
      { q: "Which of these is on Gray’s list of women’s love needs?", o: ["Reassurance", "Admiration", "Approval", "Trust"], a: 0, why: "Caring, understanding, respect, devotion, validation, reassurance." },
      { q: "Which is listed as a man’s love need?", o: ["Appreciation", "Devotion", "Validation", "Reassurance"], a: 0, why: "Trust, acceptance, appreciation, admiration, approval, encouragement." },
      { q: "You told her you love her last month. Is it enough?", o: ["Yes, once is enough", "No, reassurance is a recurring need", "Only on anniversaries", "Only if she asks"], a: 1, why: "Say it daily. Show it daily." }
    ]},
    { id: "m4", title: "Boss: Different Planets", cards: [
      { t: "Translate, don’t judge", b: "When she says “We never go out”, Gray says she’s usually not making a literal claim. She means “I miss quality time with you.” Hear the feeling under the words.", src: "Mars & Venus, ch. 5 (summary)" }
    ], qs: [
      { q: "BOSS: She says “You NEVER take me anywhere.” Translation?", o: ["“You literally never have.”", "“I miss time with you and want to feel special.”", "“I want to argue.”", "“I want money.”"], a: 1, why: "Respond to the feeling: “Let’s plan something this weekend.”" },
      { q: "BOSS: Wrong reply to that?", o: ["“That’s not true, we went out on March 3rd!”", "“You’re right, it’s been too long. Friday?”", "“I miss that too.”", "“Where would you love to go?”"], a: 0, why: "Arguing the literal words misses the point." },
      { q: "BOSS: You’re stressed and withdrawing. She asks what’s wrong. Best?", o: ["“Nothing.” (cold)", "“Work stress. I need some quiet time, then I’d love to talk. You’ve done nothing wrong.”", "Snap", "Leave the house"], a: 1, why: "Cave, explained. Reassurance included." }
    ]}
  ]
});

WORLDS.push({
  id: "psych", title: "Marriage Psychology", emoji: "🧠", color: "#06b6d4",
  desc: "What 40 years of research says works",
  lessons: [
    { id: "p1", title: "The 5:1 magic ratio", cards: [
      { t: "5 positives for every negative", b: "Gottman found stable couples have at least 5 positive interactions for every negative one during conflict. Track your Love Bank on the Deeds tab.", src: "Gottman, “Why Marriages Succeed or Fail”" },
      { t: "Emotional bank account", b: "Every kind word, chore, smile and tea is a deposit. Every harsh word is a big withdrawal. A full account lets small mistakes slide.", src: "Gottman / Covey" },
      { t: "Mercy and love", b: "“And of His signs is that He created for you spouses from yourselves that you may find tranquillity in them, and He placed between you love (mawadda) and mercy (rahma).”", src: "Qur’an 30:21" }
    ], qs: [
      { q: "Gottman’s magic ratio of positive to negative interactions is…", o: ["1:1", "3:1", "5:1", "10:0"], a: 2, why: "At least 5 positives for every negative." },
      { q: "Qur’an 30:21 says Allah placed between spouses…", o: ["Rules and duties", "Love and mercy", "Competition", "Distance"], a: 1, why: "Mawadda wa rahma." },
      { q: "After one harsh comment, how many positive acts should you aim for?", o: ["0", "1", "At least 5", "It doesn’t matter"], a: 2, why: "Refill the account deliberately." }
    ]},
    { id: "p2", title: "Four Horsemen & antidotes", cards: [
      { t: "Criticism → Gentle start-up", b: "Criticism attacks her character (“You’re so lazy”). The antidote is a complaint about one thing, using “I”: “I feel stressed when dishes pile up. Can we tackle them together?”", src: "Gottman Institute" },
      { t: "Contempt → Appreciation", b: "Contempt (mockery, eye-rolling, sarcasm) is the #1 predictor of divorce. The antidote is a culture of appreciation: say thank you every day.", src: "Gottman Institute" },
      { t: "Defensiveness → Responsibility · Stonewalling → Self-soothe", b: "Instead of defending, accept part of the complaint. Instead of shutting down, take a soothing break and come back.", src: "Gottman Institute" }
    ], qs: [
      { q: "Which is the #1 predictor of divorce?", o: ["Criticism", "Contempt", "Defensiveness", "Stonewalling"], a: 1, why: "Contempt. Its antidote is appreciation." },
      { q: "Turn this criticism into a gentle start-up: “You never clean!”", o: ["“You’re a slob.”", "“I feel overwhelmed by the mess. Could we do 15 minutes together tonight?”", "“Why are you like this?”", "Say nothing and stew"], a: 1, why: "I-feel + specific + positive request." },
      { q: "Stonewalling means…", o: ["Building a wall", "Shutting down and tuning out during conflict", "Setting boundaries", "Being calm"], a: 1, why: "Antidote: a 20-minute self-soothing break, then return." },
      { q: "Antidote to defensiveness?", o: ["Counter-attack", "Accept responsibility for part of it", "Explain at length", "Stay silent"], a: 1, why: "“You’re right that I…” is powerful." }
    ]},
    { id: "p3", title: "Love maps & admiration", cards: [
      { t: "Love maps", b: "Know her world: her friends’ names, her current stress, her dreams, her favourite food, her fears. Gottman’s first principle. Ask open questions daily.", src: "Seven Principles, Principle 1" },
      { t: "Fondness & admiration", b: "Remind yourself why you married her. Tell her what you admire, specifically: “The way you handled your sister today was so wise.”", src: "Principle 2" },
      { t: "Kind words are charity", b: "“A good word is charity.”", src: "Bukhari 2989 · Muslim 1009" }
    ], qs: [
      { q: "A “love map” is…", o: ["A GPS for dates", "Detailed knowledge of your wife’s inner world", "A family tree", "A wedding plan"], a: 1, why: "Know her stresses, hopes and favourites." },
      { q: "Best admiration statement:", o: ["“You’re nice.”", "“The way you stayed patient with the kids today amazed me.”", "“Not bad.”", "“You’re better than my ex.”"], a: 1, why: "Specific and sincere." },
      { q: "Which open question builds love maps?", o: ["“Good day?”", "“What’s been on your mind most this week?”", "“Did you pay the bill?”", "“Dinner?”"], a: 1, why: "Open questions invite her world." }
    ]},
    { id: "p4", title: "Boss: Gottman Final", cards: [
      { t: "Soft start-up", b: "96% of the time, the way a conversation starts predicts how it ends (within 15 minutes). Start soft.", src: "Gottman Love Lab" }
    ], qs: [
      { q: "BOSS: You’re upset she spent a lot. Soft start-up?", o: ["“You’re terrible with money.”", "“Hey love, I’m feeling anxious about our budget. Can we look at it together this weekend?”", "Say nothing, stew for a week", "Freeze her card"], a: 1, why: "Feeling + request + together." },
      { q: "BOSS: Mid-talk she rolls her eyes. You…", o: ["Roll yours back", "“Seems like I’m not getting it. Help me understand?”", "Leave", "Mock her"], a: 1, why: "Stay curious; avoid the horsemen." },
      { q: "BOSS: Daily habit that keeps contempt away?", o: ["Saying thank you and appreciating her", "Keeping score", "Teasing her weak points", "Avoiding talk"], a: 0, why: "A culture of appreciation." }
    ]}
  ]
});

WORLDS.push({
  id: "chores", title: "Chore Champion", emoji: "🧹", color: "#14b8a6",
  desc: "See it, do it, no reminders needed",
  lessons: [
    { id: "c1", title: "The mental load", cards: [
      { t: "Invisible work", b: "Remembering the groceries, planning meals, birthdays, appointments: this “mental load” is tiring even when it isn’t visible. Don’t ask “What can I do?” Notice, then own a whole task from start to finish.", src: "Eve Rodsky, Fair Play (concept)" },
      { t: "Own, don’t help", b: "“Helping” implies it’s her job. Owning means you plan, do and finish it (e.g. you own laundry: wash, dry, fold, put away).", src: "Fair Play (concept)" },
      { t: "Sunnah reminder", b: "He ﷺ was “in the service of his family” (Bukhari 676) and worked in his house as any of you do (Ahmad 24903).", src: "Bukhari 676" }
    ], qs: [
      { q: "The “mental load” is…", o: ["Physical lifting", "The invisible planning and remembering of household tasks", "Mental illness", "Office work"], a: 1, why: "Take some of it off her mind, not just her hands." },
      { q: "Better than asking “What can I do?”:", o: ["Wait to be told", "Notice what’s needed and fully own it", "Do half", "Say you’re tired"], a: 1, why: "Ownership = start to finish, no reminders." },
      { q: "“Owning” laundry includes…", o: ["Just starting the machine", "Wash, dry, fold AND put away", "Telling her it’s done when it isn’t", "Only your clothes"], a: 1, why: "The finish line is the drawer, not the machine." }
    ]},
    { id: "c2", title: "Pro cleaning tricks", cards: [
      { t: "Top to bottom, dry to wet", b: "Dust high surfaces first, then wipe counters, then sweep, then mop last. Dirt falls down, so the floor goes last.", src: "Pro cleaner basics" },
      { t: "The 10-minute reset", b: "Every night, set a 10-minute timer: dishes in the rack, counters wiped, things back in place, rubbish out. Waking up to a clean kitchen is a gift to you both.", src: "Habit tip" },
      { t: "Dishes like a pro", b: "Scrape, then soak tough pans in hot soapy water, then wash: glasses → cutlery → plates → pots. Rinse in hot water and air-dry in the rack.", src: "Kitchen basics" }
    ], qs: [
      { type: "order", q: "Clean a room in the right order:", items: ["Dust high shelves", "Wipe counters & tables", "Sweep / vacuum floor", "Mop floor"], why: "Top to bottom, dry to wet." },
      { type: "order", q: "Washing dishes, cleanest first:", items: ["Glasses", "Cutlery", "Plates", "Pots and pans"], why: "Save the greasiest for last so the water stays clean longer." },
      { q: "The nightly 10-minute reset includes…", o: ["Deep-cleaning the oven", "Dishes, counters, putting things back, rubbish out", "Reorganising wardrobes", "Nothing"], a: 1, why: "Small daily resets beat big weekly battles." }
    ]},
    { id: "c3", title: "Boss: Saturday Morning", cards: [
      { t: "Ask her top 3", b: "Ask: “What 3 chores would make the biggest difference to you this week?” Then do them before she asks again.", src: "Tip" }
    ], qs: [
      { q: "BOSS: You see the bin is full. You…", o: ["Squash it down more", "Take it out and put in a new bag", "Mention it to her", "Wait"], a: 1, why: "See it, do it." },
      { q: "BOSS: She’s cooking. Best way to be useful?", o: ["Watch TV", "Wash up as she goes and set the table", "Comment on her technique", "Ask when it’s ready"], a: 1, why: "Teamwork in the kitchen." },
      { q: "BOSS: You finished a chore. Do you announce it for praise?", o: ["Yes, loudly, repeatedly", "No need. Do it for Allah and for her; quiet service speaks", "Only if she didn’t notice", "Ask for a reward"], a: 1, why: "Seek reward from Allah (Bukhari 56)." }
    ]}
  ]
});

WORLDS.push({
  id: "kitchen", title: "Kitchen Hero", emoji: "🍳", color: "#f97316",
  desc: "Cooking basics, then cook ANY dish in the Cook tab",
  lessons: [
    { id: "k1", title: "Kitchen safety & knife", cards: [
      { t: "The claw grip", b: "Curl your fingertips under, knuckles forward, and let the knife blade rest against your knuckles. Fingers stay safe.", src: "Basic knife skills" },
      { t: "Sharp is safer", b: "A dull knife slips. Keep it sharp, cut on a board with a damp towel underneath so it doesn’t slide.", src: "Basic knife skills" },
      { t: "Hygiene", b: "Wash your hands (Bismillah!). Use separate boards for raw meat and vegetables. Cook chicken until the juices run clear (74°C inside).", src: "Food safety basics" }
    ], qs: [
      { q: "The safe knife grip for your other hand is…", o: ["Flat palm", "The claw: fingertips curled under", "Pinch", "Holding the food in the air"], a: 1, why: "Knuckles guide the blade." },
      { q: "Why is a sharp knife safer?", o: ["It looks better", "It slips less", "It’s heavier", "It isn’t"], a: 1, why: "Dull knives need force and slip." },
      { q: "Chicken is safely cooked when the inside reaches…", o: ["50°C", "60°C", "74°C and the juices run clear", "Any temp"], a: 2, why: "74°C (165°F)." }
    ]},
    { id: "k2", title: "Rice, eggs, tempering", cards: [
      { t: "Perfect rice", b: "Wash rice 3 times until the water is almost clear. Use about 1 cup rice : 1.5–2 cups water (check the pack). Boil, cover, lowest heat ~15 min, then rest 5 min with the lid on. Don’t peek!", src: "Basics" },
      { t: "Eggs 3 ways", b: "Boiled: 7 min jammy, 10 min hard, then cold water. Scrambled: low heat, keep stirring, take off slightly wet. Omelette: medium heat, beaten eggs, swirl, fold.", src: "Basics" },
      { t: "Tempering (tadka / thel dala)", b: "Heat oil, add mustard seeds until they pop, then curry leaves, onion, garlic and chilli. It’s the flavour base for dhal and many curries.", src: "South Asian basics" }
    ], qs: [
      { q: "Why wash rice before cooking?", o: ["Tradition only", "To remove excess starch so it isn’t gluey", "To add vitamins", "No reason"], a: 1, why: "Clearer water = fluffier rice." },
      { q: "Hard-boiled egg time is about…", o: ["2 minutes", "10 minutes", "25 minutes", "1 hour"], a: 1, why: "~10 min, then cold water." },
      { type: "order", q: "Tempering order:", items: ["Heat the oil", "Mustard seeds (wait for the pop)", "Curry leaves", "Onion, garlic, chilli"], why: "Seeds first, then aromatics." }
    ]},
    { id: "k3", title: "Boss: Cook for Her", cards: [
      { t: "The Cook tab", b: "Open 🍳 Cook to search ANY dish in the world (free TheMealDB recipes) or use the built-in Sri Lankan classics. Cook mode walks you step by step with timers. Every dish you cook for her earns big XP.", src: "In this app" }
    ], qs: [
      { q: "BOSS: She’s sick. Easiest healing meal?", o: ["Deep-fried feast", "Simple soup or kanji, plus ginger tea", "Nothing; order junk food", "Make her cook"], a: 1, why: "Simple and warm." },
      { q: "BOSS: After you cook, the kitchen should be…", o: ["Left for her to clean", "Cleaned by you: the chef cleans", "Ignored till tomorrow", "Half done"], a: 1, why: "Cooking includes the clean-up, or it’s half a gift." },
      { q: "BOSS: She didn’t love your dish. You…", o: ["Get offended", "“Thanks for being honest! What would you change next time?”", "Never cook again", "Blame the recipe site"], a: 1, why: "No ego in the kitchen." }
    ]}
  ]
});

WORLDS.push({
  id: "romance", title: "Romance & Barakah", emoji: "💞", color: "#ec4899",
  desc: "Gifts, duas and keeping the spark",
  lessons: [
    { id: "r1", title: "Gifts & words", cards: [
      { t: "Give gifts", b: "“Give gifts to one another and you will love one another.”", src: "al-Adab al-Mufrad 594 (hasan)" },
      { t: "Clothing for each other", b: "“They are clothing for you and you are clothing for them.” Clothing covers, protects, comforts and beautifies. Be that for her, and never expose her faults.", src: "Qur’an 2:187" },
      { t: "Intimacy is charity", b: "The Prophet ﷺ said that even in a man’s intimacy with his wife there is charity (sadaqah).", src: "Muslim 1006" }
    ], qs: [
      { q: "What does the hadith say gift-giving produces?", o: ["Debt", "Love between people", "Showing off", "Nothing"], a: 1, why: "al-Adab al-Mufrad 594." },
      { q: "“They are clothing for you…” teaches spouses to…", o: ["Buy each other clothes", "Cover, protect and comfort each other, and hide each other’s faults", "Dress alike", "Compete"], a: 1, why: "Qur’an 2:187. Never complain about her to others." },
      { q: "A small gift that counts:", o: ["Her favourite snack on the way home", "Only diamonds", "A gift for yourself", "Nothing"], a: 0, why: "Thoughtful beats expensive." }
    ]},
    { id: "r2", title: "Duas for your marriage", cards: [
      { t: "Comfort of the eyes", b: "“Rabbana hab lana min azwajina wa dhurriyyatina qurrata a‘yunin waj‘alna lil-muttaqina imama.” Our Lord, grant us from our spouses and children comfort of the eyes, and make us leaders of the righteous.", src: "Qur’an 25:74" },
      { t: "Pray for her by name", b: "Make dua for her by name in sujood. It’s the most private love letter there is.", src: "Tip" },
      { t: "The marriage dua", b: "“Barakallahu laka wa baraka ‘alaykuma wa jama‘a baynakuma fi khayr.” May Allah bless you, bless you both, and unite you in goodness.", src: "Abu Dawud 2130 (sahih)" }
    ], qs: [
      { q: "Qur’an 25:74 asks Allah for spouses and children who are…", o: ["Rich", "Comfort of our eyes (qurrata a‘yun)", "Famous", "Obedient only"], a: 1, why: "Recite it daily." },
      { q: "Best private act of love?", o: ["Posting about her online", "Making dua for her by name in sujood", "Telling friends", "A big speech"], a: 1, why: "Allah hears; barakah follows." },
      { q: "“Barakallahu laka…” is said…", o: ["To congratulate a newly married person", "When sneezing", "After eating", "When angry"], a: 0, why: "Abu Dawud 2130." }
    ]},
    { id: "r3", title: "Final Boss: Best Husband", cards: [
      { t: "You’re ready", b: "Anger protocol, ego-free apology, active listening, Mars/Venus empathy, Gottman’s 5:1, chores owned, meals cooked, duas made. Now keep doing it daily. The Deeds tab is where the real game happens.", src: "Husband Quest" }
    ], qs: [
      { q: "FINAL: She’s upset and you’re getting angry. First move?", o: ["Win the argument", "A‘udhu billah, sit, stay silent, breathe", "Leave forever", "Shout"], a: 1, why: "Anger protocol." },
      { q: "FINAL: You were wrong. You say…", o: ["“But you…”", "“I was wrong, I’m sorry. How can I make it right?”", "Nothing", "“Let’s forget it”"], a: 1, why: "Ego crushed." },
      { q: "FINAL: She vents. You…", o: ["Fix immediately", "Listen, reflect, validate, ask what she needs", "Check your phone", "Compare to your problems"], a: 1, why: "Master listener." },
      { q: "FINAL: Who are “the best of you”?", o: ["The richest", "Those best to their wives", "The loudest", "The busiest"], a: 1, why: "Tirmidhi 3895. Go be the best of them." }
    ]}
  ]
});
