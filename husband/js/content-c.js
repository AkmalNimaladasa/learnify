// Daily deeds, built-in recipes, audiobooks, calm tools, ranks, badges, shop
const DEEDS = [
  { id: "salam", cat: "Sunnah", e: "🌙", t: "Greet her with salam and a smile when you come home", xp: 10 },
  { id: "dua", cat: "Sunnah", e: "🤲", t: "Make dua for her by name", xp: 10 },
  { id: "pray", cat: "Sunnah", e: "🕌", t: "Pray one salah together", xp: 15 },
  { id: "feed", cat: "Sunnah", e: "🍽️", t: "Feed her a bite with your hand", xp: 10 },
  { id: "thanks", cat: "Words", e: "🙏", t: "Thank her for something specific", xp: 10 },
  { id: "admire", cat: "Words", e: "🌟", t: "Tell her one thing you admire about her", xp: 10 },
  { id: "love", cat: "Words", e: "❤️", t: "Say “I love you” and mean it", xp: 5 },
  { id: "listen", cat: "Listening", e: "👂", t: "10 minutes of phone-down listening about her day", xp: 20 },
  { id: "ask", cat: "Listening", e: "❓", t: "Ask one love-map question (dreams, stress, friends)", xp: 10 },
  { id: "dishes", cat: "Chores", e: "🧽", t: "Do the dishes without being asked", xp: 15 },
  { id: "reset", cat: "Chores", e: "⏱️", t: "10-minute night reset of the kitchen", xp: 15 },
  { id: "chore", cat: "Chores", e: "🧹", t: "Own one chore start to finish", xp: 15 },
  { id: "cook", cat: "Kitchen", e: "🍳", t: "Cook or prep a meal / tea for her", xp: 20 },
  { id: "gift", cat: "Romance", e: "🎁", t: "Small gift or her favourite snack", xp: 15 },
  { id: "play", cat: "Romance", e: "😄", t: "Do something playful together (walk, game, joke)", xp: 15 },
  { id: "calm", cat: "Self", e: "🧯", t: "Stayed calm in a moment I’d usually get angry", xp: 30 },
  { id: "sorry", cat: "Self", e: "👑", t: "Apologised first / admitted I was wrong", xp: 30 },
  { id: "advice", cat: "Self", e: "🤝", t: "Took her advice or asked her opinion on a decision", xp: 20 }
];

// "Love questions" for love maps, served one per day
const LOVE_Q = [
  "What’s one thing that stressed you this week that I might not know about?",
  "What’s a dream you’ve never told anyone?",
  "What’s a small thing I do that makes you feel loved?",
  "If we had a free day with no chores, how would you want to spend it?",
  "What’s your favourite memory of us?",
  "Which friend do you feel closest to right now, and why?",
  "Is there anything I do when I’m angry that scares or hurts you?",
  "What could I take off your plate this week?",
  "What food reminds you of home?",
  "How can I support your relationship with Allah?",
  "What made you smile today?",
  "Where would you love to travel together?",
  "What’s one habit of mine you’d love me to change? (I promise not to get defensive.)",
  "When do you feel most respected by me?"
];

// Built-in recipes (offline, Sri Lankan + easy classics). Search in Cook tab adds ANY dish via TheMealDB.
const RECIPES = [
  { id: "plaintea", n: "Perfect Plain Tea (Kahata / Milk Tea)", e: "☕", time: 8, serves: 2,
    ing: ["2 cups water", "2 tsp Ceylon tea leaves", "Sugar to taste", "½ cup milk (for milk tea)", "Optional: 2 cardamom pods or a slice of ginger"],
    steps: [["Boil the water (add crushed cardamom/ginger if using).", 180], ["Add the tea leaves, turn heat low and brew 2–3 minutes.", 150], ["Add milk and sugar, bring just to a simmer.", 60], ["Strain into cups. Pull the tea between two cups for froth. Serve with a smile.", 0]] },
  { id: "dhal", n: "Sri Lankan Dhal Curry (Parippu)", e: "🥣", time: 30, serves: 4,
    ing: ["1 cup red lentils (masoor)", "2½ cups water", "½ tsp turmeric", "1 onion, sliced", "3 garlic cloves", "2 green chillies", "1 sprig curry leaves", "1 tsp mustard seeds", "½ tsp cumin seeds", "1 cup coconut milk", "Salt", "1 tbsp oil"],
    steps: [["Wash the lentils 3 times until the water is clearer.", 0], ["Boil lentils with water, turmeric, half the onion, garlic and green chilli until soft.", 900], ["Add coconut milk and salt; simmer gently. Don’t boil hard or it splits.", 300], ["Tempering: heat oil, add mustard seeds until they pop, then cumin, curry leaves and the rest of the onion until golden.", 180], ["Pour the tempering into the dhal, stir, and serve with rice or roti.", 0]] },
  { id: "rice", n: "Fluffy White Rice", e: "🍚", time: 25, serves: 3,
    ing: ["1 cup rice (basmati or samba)", "1½–2 cups water (check pack)", "Pinch of salt"],
    steps: [["Wash rice 3 times until the water is almost clear.", 0], ["Add rice, water and salt to a pot and bring to the boil.", 300], ["Cover, turn to the lowest heat and cook. Don’t lift the lid.", 900], ["Turn off and rest 5 minutes with the lid on, then fluff with a fork.", 300]] },
  { id: "chicken", n: "Simple Chicken Curry", e: "🍛", time: 50, serves: 4,
    ing: ["500 g chicken pieces", "1 onion, chopped", "3 garlic cloves + 1 inch ginger, crushed", "1 tomato", "2 tbsp curry powder (roasted)", "1 tsp chilli powder", "½ tsp turmeric", "Curry leaves, pandan, cinnamon stick", "1 cup coconut milk", "Salt, 2 tbsp oil"],
    steps: [["Marinate chicken with curry powder, chilli, turmeric and salt (15 min if you can).", 900], ["Heat oil; fry onion, garlic, ginger, curry leaves, pandan and cinnamon until soft and fragrant.", 300], ["Add chicken and fry on medium until coated and lightly browned.", 420], ["Add tomato and ½ cup water, cover and cook until chicken is cooked through (74°C inside).", 1200], ["Add coconut milk, simmer 5 minutes, taste for salt. Serve with rice.", 300]] },
  { id: "omelette", n: "Sri Lankan Omelette", e: "🍳", time: 10, serves: 1,
    ing: ["2 eggs", "¼ onion, finely chopped", "1 green chilli, chopped", "A few curry leaves, chopped", "Salt & pepper", "1 tsp oil"],
    steps: [["Beat the eggs with onion, chilli, curry leaves, salt and pepper.", 0], ["Heat oil in a pan on medium.", 60], ["Pour in the eggs, swirl, and cook until almost set.", 120], ["Fold and serve with bread or rice.", 0]] },
  { id: "kanji", n: "Healing Kola Kanda / Rice Kanji (for when she’s sick)", e: "🍵", time: 35, serves: 2,
    ing: ["½ cup rice", "4 cups water", "1 cup coconut milk", "1 garlic clove", "Salt", "Optional: handful of gotukola or spinach, blended"],
    steps: [["Wash rice and boil with water and garlic until very soft and broken down.", 1500], ["Stir in coconut milk (and blended greens if using), simmer 5 minutes.", 300], ["Season with salt. Serve warm with a piece of jaggery on the side.", 0]] },
  { id: "pancakes", n: "Weekend Pancakes", e: "🥞", time: 20, serves: 2,
    ing: ["1 cup flour", "1 tbsp sugar", "2 tsp baking powder", "Pinch salt", "1 egg", "¾ cup milk", "1 tbsp melted butter"],
    steps: [["Whisk dry ingredients in one bowl, wet in another, then combine. Lumps are fine.", 0], ["Heat a non-stick pan on medium-low, lightly grease.", 60], ["Pour ¼ cup batter; flip when bubbles appear on top.", 120], ["Cook the other side until golden. Serve with honey and fruit, breakfast in bed style.", 60]] },
  { id: "pasta", n: "Creamy Garlic Pasta", e: "🍝", time: 20, serves: 2,
    ing: ["200 g pasta", "3 garlic cloves", "1 tbsp butter", "1 cup milk or cream", "½ cup grated cheese", "Salt, pepper, chilli flakes"],
    steps: [["Boil pasta in well-salted water until just tender. Save ½ cup pasta water.", 600], ["Melt butter, fry garlic gently for a minute (don’t burn it).", 60], ["Add milk/cream, simmer, stir in cheese until smooth.", 180], ["Toss in pasta with a splash of pasta water. Season and serve.", 0]] }
];

// Free, legal public-domain audiobooks (LibriVox / Internet Archive). Tracks load live from archive.org.
const BOOKS = [
  { id: "meaning_glorious_koran_0810_librivox", t: "The Meaning of the Glorious Qur’an (Pickthall)", tag: "Qur’an", why: "Listen to Qur’an meanings on your commute. Start with Surah an-Nisa (4) and ar-Rum (30:21)." },
  { id: "good_housekeeping_marriage_0709_librivox", t: "The Good Housekeeping Marriage Book (1938)", tag: "Marriage", why: "Old-school marriage advice from doctors and counsellors. Some dated parts, many timeless." },
  { id: "artofconversation_2107_librivox", t: "The Art of Conversation: Twelve Golden Rules", tag: "Listening", why: "Short, practical chapters on talking and listening better." },
  { id: "as_a_man_thinketh_1312_librivox", t: "As a Man Thinketh — James Allen", tag: "Self-control", why: "Under an hour. How your thoughts shape your character and temper." },
  { id: "meditations_0708_librivox", t: "Meditations — Marcus Aurelius", tag: "Anger", why: "Stoic notes on controlling anger and ego. Useful alongside Islamic adab." },
  { id: "confessionsalghazali_1610_librivox", t: "The Confessions of al-Ghazali", tag: "Ego", why: "Imam al-Ghazali’s journey of humbling the self and seeking truth." },
  { id: "power_concentration_0810_librivox", t: "The Power of Concentration", tag: "Focus", why: "Train attention so you can actually be present with her." },
  { id: "book_of_household_management_0911_librivox", t: "Mrs Beeton’s Book of Household Management", tag: "Home", why: "The classic home & kitchen manual (Victorian, fun to dip into)." }
];
// Not public domain: honest links only (borrow free from Open Library / your local library)
const BORROW = [
  { t: "Men Are from Mars, Women Are from Venus — John Gray", url: "https://openlibrary.org/works/OL263458W", note: "Copyrighted, so there’s no free audiobook. Borrow the e-book free on Open Library (free account) or try your library’s Libby app. Its key ideas are summarised in World 5." },
  { t: "The Seven Principles for Making Marriage Work — John Gottman", url: "https://openlibrary.org/search?q=seven+principles+for+making+marriage+work", note: "Borrow free on Open Library. World 6 covers the core ideas." }
];

const RANKS = [
  [0, "Newly-Wed Novice"], [3, "Salam Sayer"], [6, "Dish Defender"], [10, "Calm Keeper"], [15, "Ego Slayer"],
  [21, "Master Listener"], [28, "Qawwam in Training"], [36, "Heart Guardian"], [45, "Sunnah Husband"], [55, "Best of You 🏆"]
];

const BADGES = [
  { id: "first", e: "🌱", n: "First Step", d: "Finish your first lesson", f: S => S.done.length >= 1 },
  { id: "w_sunnah", e: "🌙", n: "Best of You", d: "Clear World 1", f: S => worldDone(S, "sunnah") },
  { id: "w_anger", e: "🧯", n: "Strongman", d: "Clear Anger Mastery", f: S => worldDone(S, "anger") },
  { id: "w_ego", e: "👑", n: "Ego Slayer", d: "Clear Crush the Ego", f: S => worldDone(S, "ego") },
  { id: "w_listen", e: "👂", n: "All Ears", d: "Clear Master Listener", f: S => worldDone(S, "listen") },
  { id: "w_all", e: "🏆", n: "Best Husband", d: "Clear every world", f: S => WORLDS.every(w => worldDone(S, w.id)) },
  { id: "deeds10", e: "💝", n: "Love Banker", d: "Log 10 real deeds", f: S => S.deedTotal >= 10 },
  { id: "deeds100", e: "💎", n: "Love Millionaire", d: "Log 100 real deeds", f: S => S.deedTotal >= 100 },
  { id: "calm5", e: "🧘", n: "Cool Head", d: "Finish 5 calm-down sessions", f: S => S.calms >= 5 },
  { id: "cook1", e: "👨‍🍳", n: "Chef for Her", d: "Cook a full recipe in Cook mode", f: S => S.cooked >= 1 },
  { id: "cook10", e: "🍽️", n: "Kitchen Hero", d: "Cook 10 recipes", f: S => S.cooked >= 10 },
  { id: "streak7", e: "🔥", n: "On Fire", d: "7-day streak", f: S => S.best >= 7 },
  { id: "streak30", e: "🌋", n: "Unstoppable", d: "30-day streak", f: S => S.best >= 30 },
  { id: "listen1", e: "🎧", n: "Bookworm", d: "Play an audiobook", f: S => S.listened >= 1 },
  { id: "combo10", e: "⚡", n: "Combo King", d: "10 correct in a row", f: S => S.bestCombo >= 10 },
  { id: "repair", e: "🩹", n: "Repair Pro", d: "Log 5 apologies / calm moments", f: S => (S.deedCount.sorry || 0) + (S.deedCount.calm || 0) >= 5 }
];

const HATS = [
  { id: "none", e: "", n: "No hat", p: 0 },
  { id: "kufi", e: "🧢", n: "Cap", p: 40 },
  { id: "crown", e: "👑", n: "Crown", p: 150 },
  { id: "chef", e: "👨‍🍳", n: "Chef", p: 80 },
  { id: "grad", e: "🎓", n: "Scholar", p: 120 },
  { id: "rose", e: "🌹", n: "Rose", p: 60 },
  { id: "moon", e: "🌙", n: "Crescent", p: 100 }
];
