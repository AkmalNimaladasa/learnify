// Worlds 1-4: Sunnah husband, Anger, Ego, Listening
// q types: mc {q,o,a,why} | order {type:"order",q,items(correct order),why}
const WORLDS = [];
WORLDS.push({
  id: "sunnah", title: "The Best of You", emoji: "🌙", color: "#22c55e",
  desc: "How the Prophet ﷺ treated his wives",
  lessons: [
    { id: "s1", title: "The standard", cards: [
      { t: "The best of you", b: "The Prophet ﷺ said: “The best of you are those who are best to their wives, and I am the best of you to my wives.”", src: "Tirmidhi 3895 · Ibn Majah 1977 (sahih)" },
      { t: "Character is the measure", b: "“The most complete of the believers in faith are those with the best character, and the best of you are the best to their women.” Your iman shows at home, not only in the masjid.", src: "Tirmidhi 1162 (hasan sahih)" },
      { t: "Live with them in kindness", b: "Allah says: “…and live with them in kindness (bil-ma‘ruf).” Ma‘ruf means the decent, generous treatment people recognise as good.", src: "Qur’an 4:19" }
    ], qs: [
      { q: "According to the hadith, who are “the best of you”?", o: ["Those who pray the most", "Those who are best to their wives", "Those who earn the most", "Those who are strictest at home"], a: 1, why: "Tirmidhi 3895. The Prophet ﷺ made treatment of your wife the measuring stick." },
      { q: "Qur’an 4:19 commands husbands to live with their wives…", o: ["With strictness", "In kindness (bil-ma‘ruf)", "With distance", "With authority only"], a: 1, why: "“Wa ‘ashiruhunna bil-ma‘ruf”: live with them in kindness." },
      { q: "Where does your faith (iman) show most honestly?", o: ["In public speeches", "On social media", "In how you treat your family at home", "In what you wear"], a: 2, why: "Tirmidhi 1162 links complete faith to best character, especially to your wife." },
      { q: "You had a long day and snap at your wife over dinner. By the Sunnah standard, the next move is…", o: ["Ignore it, she’ll forget", "Explain why you were right", "Apologise sincerely and make it up to her", "Wait for her to apologise"], a: 2, why: "Being “best to your wife” includes repairing quickly. Ego waits; the best man repairs." }
    ]},
    { id: "s2", title: "He served his family", cards: [
      { t: "In the service of his family", b: "Aisha (ra) was asked what the Prophet ﷺ did at home. She said: “He used to be in the service of his family, and when the time for prayer came, he went out to pray.”", src: "Bukhari 676" },
      { t: "Mended, sewed, worked", b: "“He would mend his sandals, sew his garment and work in his house as any of you work in your houses.” The best man in history did chores. Chores are Sunnah.", src: "Musnad Ahmad 24903 · al-Adab al-Mufrad 540 (sahih)" },
      { t: "Even a morsel is reward", b: "“You will be rewarded for whatever you spend seeking Allah’s pleasure, even the morsel you put in your wife’s mouth.”", src: "Bukhari 56 · Muslim 1628" }
    ], qs: [
      { q: "What did the Prophet ﷺ do at home, according to Aisha (ra)?", o: ["Rested while others served him", "He was in the service of his family", "Only taught lessons", "Stayed outside most of the day"], a: 1, why: "Bukhari 676." },
      { q: "Doing the dishes or fixing things at home is…", o: ["Not a man’s job", "Following the Sunnah", "Only for when she’s sick", "A favour she owes you for"], a: 1, why: "He ﷺ mended, sewed and worked in his house (Ahmad 24903)." },
      { q: "Feeding your wife a bite of food is rewarded as…", o: ["Nothing special", "Charity / reward from Allah", "Showing off", "Only cultural"], a: 1, why: "Bukhari 56: even the morsel you put in your wife’s mouth." },
      { type: "order", q: "Put this evening in the most Sunnah-like order:", items: ["Greet her warmly with salam", "Ask about her day and listen", "Help clear up after dinner", "Pray together"], why: "Warmth first, connection, service, then worship together." }
    ]},
    { id: "s3", title: "Playful & affectionate", cards: [
      { t: "He raced her", b: "Aisha (ra) said she raced the Prophet ﷺ and won. Later, after she had gained weight, he raced her and won, and laughed: “This is for that one.”", src: "Abu Dawud 2578 (sahih)" },
      { t: "Same cup, same spot", b: "Aisha (ra) would drink, then hand him the cup, and he would put his mouth where hers had been. She would bite a piece of meat and he would eat from the same spot.", src: "Muslim 300" },
      { t: "Nicknames", b: "He ﷺ called her “Ya ‘Aish”, a loving short form of her name.", src: "Bukhari 3768" }
    ], qs: [
      { q: "What did the Prophet ﷺ and Aisha (ra) do for fun together?", o: ["Raced each other", "Nothing; fun was disliked", "Only discussed fiqh", "Competed in archery only"], a: 0, why: "Abu Dawud 2578." },
      { q: "Drinking from the same spot on the cup is an example of…", o: ["Bad manners", "Small affectionate gestures", "A legal ruling", "Weakness"], a: 1, why: "Muslim 300. Romance is in small, deliberate acts." },
      { q: "Using a loving nickname for your wife is…", o: ["Childish", "Sunnah: he called Aisha ‘Ya ‘Aish’", "Forbidden", "Only for newlyweds"], a: 1, why: "Bukhari 3768." },
      { q: "Pick the most Sunnah-inspired “date” idea:", o: ["Scroll phones side by side", "A playful walk or race in the park, then share a dessert from one plate", "Watch her do chores", "Talk only about bills"], a: 1, why: "Play + sharing food = two Sunnahs in one." }
    ]},
    { id: "s4", title: "Boss: The Grumpy Morning", cards: [
      { t: "Overlook, look for the good", b: "“A believing man should not hate a believing woman. If he dislikes one of her traits, he will be pleased with another.”", src: "Muslim 1469" },
      { t: "Be good to women", b: "“I advise you to treat women well.” He ﷺ said it to a crowd, as a standing instruction.", src: "Bukhari 5186 · Muslim 1468" }
    ], qs: [
      { q: "BOSS: She’s irritable this morning and you don’t know why. Best opening?", o: ["“What’s your problem today?”", "“You seem tired, love. Anything I can take off your plate?”", "Leave without speaking", "Complain to your mother"], a: 1, why: "Gentle, curious, helpful. Muslim 1469: look for the good." },
      { q: "BOSS: Breakfast is burnt. What do you say?", o: ["“Can’t you even cook eggs?”", "Say nothing and sulk", "“No worries, I’ll make toast for us both”", "Post about it to friends"], a: 2, why: "The Prophet ﷺ never criticised food: if he liked it he ate it, if not he left it (Bukhari 5409)." },
      { q: "BOSS: You notice a habit of hers that annoys you. Muslim 1469 tells you to…", o: ["List all her flaws", "Remember a trait of hers you love", "Give her the silent treatment", "Compare her to others"], a: 1, why: "If you dislike one trait you will be pleased with another." },
      { q: "BOSS: At the end of the day, which closes the level best?", o: ["“Today was rough. I’m sorry I was short. I love you.”", "Pretend nothing happened", "Remind her who started it", "Sleep in another room"], a: 0, why: "Own your part. Repair is the husband’s superpower." }
    ]}
  ]
});

WORLDS.push({
  id: "anger", title: "Anger Mastery", emoji: "🧯", color: "#ef4444",
  desc: "The Prophetic anger protocol + modern science",
  lessons: [
    { id: "a1", title: "Strength redefined", cards: [
      { t: "The real strongman", b: "“The strong man is not the one who wrestles others down. The strong man is the one who controls himself when he is angry.”", src: "Bukhari 6114 · Muslim 2609" },
      { t: "“Do not get angry”", b: "A man asked the Prophet ﷺ for advice. He said: “Do not get angry.” The man repeated his request several times, and each time he answered: “Do not get angry.”", src: "Bukhari 6116" },
      { t: "Those who swallow anger", b: "Allah praises “those who restrain anger and pardon people, and Allah loves those who do good.”", src: "Qur’an 3:134" }
    ], qs: [
      { q: "Who is truly strong, according to Bukhari 6114?", o: ["The one who wins fights", "The one who controls himself when angry", "The loudest in an argument", "The one who never shows emotion"], a: 1, why: "Self-control is strength." },
      { q: "When a man asked for advice, the Prophet ﷺ repeated…", o: ["“Pray more”", "“Do not get angry”", "“Fast often”", "“Be silent always”"], a: 1, why: "Bukhari 6116, repeated several times." },
      { q: "Qur’an 3:134 praises those who restrain anger AND…", o: ["Take revenge later", "Pardon people", "Avoid everyone", "Keep a list of wrongs"], a: 1, why: "Restraining the anger is step one. Letting it go (pardon) is the next level." },
      { q: "Anger is a feeling. What does the Sunnah ask you to control?", o: ["Having the feeling at all", "What you DO and SAY while you feel it", "Her feelings", "Nothing"], a: 1, why: "Even the Prophet ﷺ felt anger. Mastery is about the response." }
    ]},
    { id: "a2", title: "The 4-step protocol", cards: [
      { t: "1. Seek refuge", b: "Two men were arguing and one turned red with rage. The Prophet ﷺ said: “I know a word that would make this go away if he said it: A‘udhu billahi min ash-shaytan ir-rajim.”", src: "Bukhari 6115 · Muslim 2610" },
      { t: "2. Change position", b: "“If one of you gets angry while standing, let him sit down. If the anger goes, good. If not, let him lie down.”", src: "Abu Dawud 4782 (sahih)" },
      { t: "3. Go silent", b: "“If one of you becomes angry, let him be silent.” Silence stops the words you can’t take back.", src: "Musnad Ahmad 2136 · al-Adab al-Mufrad 245" },
      { t: "4. Cool down 20 minutes", b: "Psychology (Gottman) finds that when heart rate passes about 100 bpm you are “flooded”: you can’t hear or think well. Take a break of at least 20 minutes, tell her you’re coming back, and don’t replay the argument meanwhile.", src: "Gottman, The Seven Principles for Making Marriage Work" }
    ], qs: [
      { type: "order", q: "Order the anger protocol:", items: ["Say A‘udhu billahi min ash-shaytan ir-rajim", "Sit down (or lie down)", "Go silent", "Take a 20-minute calm break, then return"], why: "Refuge → position → silence → cool-down. Use the 🧯 Calm tab anytime." },
      { q: "If you’re angry while standing, the Sunnah says…", o: ["Walk towards the person", "Sit down; if still angry, lie down", "Raise your voice to release it", "Punch a pillow"], a: 1, why: "Abu Dawud 4782." },
      { q: "What phrase did the Prophet ﷺ say removes anger?", o: ["SubhanAllah", "A‘udhu billahi min ash-shaytan ir-rajim", "Alhamdulillah", "Bismillah"], a: 1, why: "Bukhari 6115." },
      { q: "You feel your heart pounding mid-argument. Best move?", o: ["Push through to win", "“I’m getting too heated. I need 20 minutes and I’ll come back to talk.”", "Storm out without a word", "Bring up old issues"], a: 1, why: "Name the break and promise to return so she isn’t left feeling abandoned." },
      { q: "During the 20-minute break you should…", o: ["Rehearse your comeback", "Do something soothing: walk, wudu, dhikr, breathe", "Text friends about her", "Scroll angry content"], a: 1, why: "Replaying the fight keeps you flooded. Soothe, then return." }
    ]},
    { id: "a3", title: "Know your triggers", cards: [
      { t: "HALT", b: "Anger spikes when you’re Hungry, Angry (already), Lonely or Tired. Check HALT before hard conversations: eat, rest, then talk.", src: "Common CBT / recovery tool" },
      { t: "Thought → feeling", b: "Anger is usually fed by a thought like “She doesn’t respect me” or “She did that on purpose.” CBT trains you to catch it and ask: Is it true? Is there a kinder explanation?", src: "Cognitive Behavioural Therapy" },
      { t: "Primary emotion", b: "Anger is often a bodyguard for a softer feeling: hurt, fear, shame, feeling unappreciated. Say that softer feeling instead: “I felt hurt when…”", src: "Emotion-Focused Therapy (Sue Johnson)" }
    ], qs: [
      { q: "What does HALT stand for?", o: ["Hungry, Angry, Lonely, Tired", "Happy, Alert, Loving, Thankful", "Hold, Answer, Listen, Talk", "Hurt, Afraid, Lost, Trapped"], a: 0, why: "Fix HALT first. Many “marriage problems” are really hunger or exhaustion." },
      { q: "She’s late and you think “She never respects my time.” A CBT reframe is…", o: ["“She’s always like this”", "“Maybe something held her up; I’ll ask”", "“I’ll make her wait next time”", "“She doesn’t care about me”"], a: 1, why: "Check the thought before you act on it. Assume the kinder explanation." },
      { q: "Anger is often protecting a softer feeling such as…", o: ["Hurt or feeling unappreciated", "Hunger only", "Joy", "Boredom"], a: 0, why: "Say the soft feeling and she can actually respond to it." },
      { q: "Which sentence shares the primary emotion?", o: ["“You always ignore me!”", "“I felt lonely tonight and I missed you.”", "“Whatever.”", "“You’re so selfish.”"], a: 1, why: "Soft, vulnerable and specific. She moves towards you instead of defending." }
    ]},
    { id: "a4", title: "Boss: The Heated Argument", cards: [
      { t: "The reward of restraint", b: "“Whoever suppresses his anger when he is able to act on it, Allah will call him before all of creation on the Day of Resurrection and let him choose whichever of the hur al-‘in he wishes.”", src: "Abu Dawud 4777 · Tirmidhi 2021 (hasan)" },
      { t: "He never hit", b: "Aisha (ra): “The Messenger of Allah ﷺ never struck anyone with his hand, not a woman and not a servant.” Physical or verbal abuse has no place in a Sunnah home.", src: "Muslim 2328" }
    ], qs: [
      { q: "BOSS: She says “You never help me!” and you feel the heat rise. First move?", o: ["“That’s a lie!”", "Quietly say A‘udhu billah… and breathe", "List everything you did this week", "Walk out and slam the door"], a: 1, why: "Step 1 of the protocol: buy yourself a second." },
      { q: "BOSS: You’re still hot. She keeps talking. Next?", o: ["Talk over her", "Sit down and stay silent, listening", "Raise your voice so she stops", "Mock her tone"], a: 1, why: "Sit and stay silent (Abu Dawud 4782, Ahmad 2136)." },
      { q: "BOSS: Your heart is racing. What do you say?", o: ["“I can’t do this.” (leave)", "“I want to hear you properly. Give me 20 minutes to calm down and I’ll come back.”", "“Fine, you win.”", "“You’re overreacting.”"], a: 1, why: "A break with a promise to return. That’s repair, not escape." },
      { q: "BOSS: After the break, how do you reopen?", o: ["“So, are you done being upset?”", "“You’re right that I haven’t helped enough. What would help most this week?”", "Act like nothing happened", "Remind her of her mistakes"], a: 1, why: "Accept the part that’s true, then problem-solve together." },
      { q: "BOSS: In anger, which is NEVER acceptable?", o: ["Taking a break", "Silence", "Hitting, threatening, or insulting her", "Sitting down"], a: 2, why: "Muslim 2328. If anger ever turns physical or threatening, get professional help immediately." }
    ]}
  ]
});

WORLDS.push({
  id: "ego", title: "Crush the Ego", emoji: "👑", color: "#f59e0b",
  desc: "Humility, apologies and taking advice",
  lessons: [
    { id: "e1", title: "What kibr really is", cards: [
      { t: "Pride defined", b: "“No one with an atom’s weight of pride in his heart will enter Paradise.” A man asked about liking nice clothes. He said: “Allah is beautiful and loves beauty. Pride is rejecting the truth and looking down on people.”", src: "Muslim 91" },
      { t: "Humility raises you", b: "“No one humbles himself for Allah except that Allah raises him.” Every time you lower your ego for her sake and Allah’s, you go UP.", src: "Muslim 2588" },
      { t: "Don’t walk proudly", b: "Luqman told his son: “Do not turn your cheek away from people in contempt… and lower your voice.”", src: "Qur’an 31:18–19" }
    ], qs: [
      { q: "The Prophet ﷺ defined pride (kibr) as…", o: ["Wearing nice clothes", "Rejecting the truth and looking down on people", "Being confident", "Having money"], a: 1, why: "Muslim 91. Nice clothes are fine; refusing to admit she’s right is not." },
      { q: "She points out you were wrong, and she’s correct. Refusing to admit it is…", o: ["Leadership", "A form of kibr: rejecting the truth", "Protecting your role", "Normal for men"], a: 1, why: "Rejecting the truth is the definition of pride." },
      { q: "What happens when you humble yourself for Allah?", o: ["People walk over you", "Allah raises you", "You lose respect", "Nothing"], a: 1, why: "Muslim 2588." },
      { q: "Luqman’s advice includes…", o: ["Lower your voice", "Always win debates", "Never smile", "Speak louder to be respected"], a: 0, why: "Qur’an 31:19." }
    ]},
    { id: "e2", title: "The perfect apology", cards: [
      { t: "The best sinners repent", b: "“Every son of Adam makes mistakes, and the best of those who make mistakes are those who repent.” Mistakes don’t make you a bad husband. Refusing to repair them does.", src: "Tirmidhi 2499 (hasan)" },
      { t: "5-part apology", b: "1) “I’m sorry I…” (name it specifically) 2) “It was wrong because…” 3) “I understand it made you feel…” 4) “Next time I will…” 5) “How can I make it right?” No “but”. A “but” cancels the apology.", src: "Adapted from apology-language research (Chapman & Thomas)" },
      { t: "“Repair attempts”", b: "Gottman found that the masters of marriage aren’t couples who never fight. They’re couples who make and accept repair attempts mid-conflict: a joke, a touch, “I’m sorry, let me start again.”", src: "Gottman Institute" }
    ], qs: [
      { type: "order", q: "Build the perfect apology:", items: ["“I’m sorry I raised my voice at you.”", "“It was wrong; you deserve respect.”", "“I can see it made you feel small.”", "“Next time I’ll take a break before I speak.”", "“What can I do to make it right?”"], why: "Specific → own it → empathy → plan → repair." },
      { q: "Which apology is broken?", o: ["“I’m sorry I forgot, that was careless.”", "“I’m sorry, but you were nagging me.”", "“I’m sorry, I see why it hurt.”", "“I was wrong. How can I fix it?”"], a: 1, why: "“But” turns an apology into an accusation." },
      { q: "According to Tirmidhi 2499, the best of those who make mistakes are…", o: ["Those who hide them", "Those who repent", "Those who explain them away", "Those who never admit them"], a: 1, why: "Repentance (to Allah and repair to people) is the mark of the best." },
      { q: "What do “masters” of marriage do in conflict?", o: ["Never argue", "Make and accept repair attempts", "Always let the man decide", "Avoid all hard topics"], a: 1, why: "Gottman: repair attempts are the secret weapon." }
    ]},
    { id: "e3", title: "Take her advice", cards: [
      { t: "Umm Salama at Hudaybiyyah", b: "After the treaty of Hudaybiyyah the companions were upset and didn’t move when told to sacrifice. The Prophet ﷺ went to his wife Umm Salama (ra). She advised: “Go out, say nothing, and sacrifice your animal and shave your head.” He did, and they all followed.", src: "Bukhari 2731–2732" },
      { t: "Accepting influence", b: "Gottman’s research found that husbands who accept influence from their wives (share decision-making and let her opinions change their minds) have far happier, more stable marriages.", src: "Gottman, Seven Principles (Principle 4)" },
      { t: "Qawwam = responsibility", b: "Being the qawwam (Qur’an 4:34) means carrying responsibility for her care, provision and protection. It isn’t a licence for ego or control. Leadership in Islam is service.", src: "Qur’an 4:34" }
    ], qs: [
      { q: "At Hudaybiyyah, whose advice did the Prophet ﷺ follow?", o: ["Umar’s", "His wife Umm Salama’s", "Abu Bakr’s", "Nobody’s"], a: 1, why: "Bukhari 2731. The greatest leader took his wife’s advice." },
      { q: "Accepting your wife’s influence makes a marriage…", o: ["Weaker", "Happier and more stable", "Unislamic", "Confusing"], a: 1, why: "Gottman’s Principle 4." },
      { q: "Being qawwam means…", o: ["Always getting your way", "Responsibility and service for her care", "Never asking her opinion", "Controlling her decisions"], a: 1, why: "Leadership in Islam means responsibility." },
      { q: "Big decision coming (moving house). Ego-free approach?", o: ["Decide, then inform her", "“What do you think? I want us to decide together.”", "Ask your friends only", "Let her decide everything and then complain"], a: 1, why: "Shura (consultation) is Sunnah." }
    ]},
    { id: "e4", title: "Boss: “You’re Wrong”", cards: [
      { t: "Defensiveness is a horseman", b: "Gottman’s “Four Horsemen” predict divorce: Criticism, Contempt, Defensiveness, Stonewalling. The antidote to defensiveness is taking responsibility, even for a small part.", src: "Gottman Institute" }
    ], qs: [
      { q: "BOSS: “You forgot my mother’s dinner again.” Ego says defend. Antidote?", o: ["“I have a lot going on, okay?”", "“You’re right, I forgot. I’m sorry. Let me call her and set it right.”", "“You forget things too.”", "Silence and walk away"], a: 1, why: "Take responsibility, even partially." },
      { q: "BOSS: She suggests a better route while you drive. You…", o: ["“I know where I’m going.”", "“Good call, thanks love.”", "Ignore her", "Take the long way to prove a point"], a: 1, why: "Small surrenders are big love deposits." },
      { q: "BOSS: Contempt sounds like…", o: ["“I feel hurt.”", "Eye-rolling, mockery, sarcasm", "“Can we talk later?”", "“Thank you.”"], a: 1, why: "Contempt is the #1 predictor of divorce. Replace it with appreciation." },
      { q: "BOSS: What do you say right after realising you were wrong?", o: ["Nothing; she’ll get over it", "“I was wrong. I’m sorry.”", "“Let’s just move on.”", "“It doesn’t matter who was right.”"], a: 1, why: "Four words that crush ego: I was wrong, sorry." }
    ]}
  ]
});

WORLDS.push({
  id: "listen", title: "Master Listener", emoji: "👂", color: "#3b82f6",
  desc: "Hear her, don’t fix her",
  lessons: [
    { id: "l1", title: "The Umm Zar‘ story", cards: [
      { t: "He listened to a LONG story", b: "Aisha (ra) told the Prophet ﷺ a long story of eleven women describing their husbands. He listened to all of it, then said: “I am to you as Abu Zar‘ was to Umm Zar‘” (the best husband in the story).", src: "Bukhari 5189 · Muslim 2448" },
      { t: "He knew her moods", b: "He ﷺ told Aisha: “I know when you are pleased with me and when you are upset with me.” When pleased she swore “by the Lord of Muhammad”, and when upset “by the Lord of Ibrahim”. He paid attention to tiny details.", src: "Bukhari 5228" },
      { t: "Smiling is charity", b: "“Your smiling in the face of your brother is charity.” How much more for your wife.", src: "Tirmidhi 1956" }
    ], qs: [
      { q: "When Aisha (ra) told the long Umm Zar‘ story, the Prophet ﷺ…", o: ["Told her to be brief", "Listened fully, then responded with love", "Changed the subject", "Left halfway"], a: 1, why: "Bukhari 5189. Full attention, then a loving reply." },
      { q: "How did the Prophet ﷺ know when Aisha (ra) was upset?", o: ["She told him directly every time", "He noticed small details in how she spoke", "Others told him", "He didn’t notice"], a: 1, why: "Bukhari 5228. Attention to detail is love." },
      { q: "The lesson from Bukhari 5228 for you:", o: ["Learn her little signals", "Ignore moods", "Ask her to explain everything", "Moods don’t matter"], a: 0, why: "Become a student of your wife." }
    ]},
    { id: "l2", title: "Active listening", cards: [
      { t: "The 4 moves", b: "1) Put the phone face-down and face her. 2) Reflect: “So you felt…” 3) Validate: “That makes sense.” 4) Ask: “Do you want help, or do you want me to just listen?”", src: "Active listening (Carl Rogers) + Gottman" },
      { t: "Don’t fix (yet)", b: "Men often hear a problem and jump to solutions. Many times she wants to be understood first. Solving too early tells her “your feelings are a problem to get rid of.”", src: "Men Are from Mars, Women Are from Venus (John Gray)" },
      { t: "Turn towards bids", b: "A “bid” is any small attempt to connect: “Look at that bird!” Gottman found couples still married 6 years later turned towards bids 86% of the time; divorced couples only 33%.", src: "Gottman Love Lab" }
    ], qs: [
      { type: "order", q: "Order the active listening moves:", items: ["Phone down, face her", "Reflect what you heard", "Validate her feeling", "Ask: help or just listen?"], why: "Attention → reflection → validation → ask." },
      { q: "She vents about her boss. Best first response?", o: ["“Just quit.”", "“That sounds really frustrating. What happened next?”", "“You’re too sensitive.”", "“My boss is worse.”"], a: 1, why: "Validate and invite more. Fix later, if asked." },
      { q: "She says “Look at that sunset!” while you’re on your phone. Turning towards means…", o: ["“Mm.” (keep scrolling)", "Look up: “Wow, beautiful. Let’s go outside.”", "“I’m busy.”", "Ignore it"], a: 1, why: "Gottman: couples who stayed married turned towards bids 86% of the time." },
      { q: "Which is a validating sentence?", o: ["“That makes total sense that you’d feel that.”", "“Calm down.”", "“It’s not a big deal.”", "“At least…”"], a: 0, why: "Validation doesn’t mean agreeing. It means her feelings make sense." }
    ]},
    { id: "l3", title: "Boss: She Needs to Talk", cards: [
      { t: "Ask before solving", b: "One magic question: “Do you want my advice, or do you want me to just listen?” It ends most “you never listen” fights.", src: "Common couples-therapy tool" }
    ], qs: [
      { q: "BOSS: She says “I had the worst day.” You…", o: ["“Same.”", "Turn the TV off: “Tell me everything.”", "“Did you eat?” then go back to your game", "Give five solutions immediately"], a: 1, why: "Undivided attention is the first gift." },
      { q: "BOSS: Halfway through, you have a great solution. You…", o: ["Interrupt with it", "Wait, reflect, then ask “Want my thoughts or just an ear?”", "Mentally check out", "Tell her she’s wrong"], a: 1, why: "Ask before advising." },
      { q: "BOSS: She says “Just listen.” Your job is…", o: ["Nod, reflect and validate; no fixing", "Silently plan your reply", "Fix it anyway", "Leave"], a: 0, why: "Listening is the gift." },
      { q: "BOSS: She finishes. Best closer?", o: ["“Okay, done?”", "“Thank you for telling me. I’m on your side. Want a hug or a tea?”", "“So what’s for dinner?”", "“You should have…”"], a: 1, why: "Gratitude, loyalty, care. Level cleared." }
    ]}
  ]
});
