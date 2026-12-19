const SENTENCE_BUILDERS = [
  {
    level: "A1",
    en: "Hello! My name is Ruslan.",
    ru: ["Здра́вствуйте!", "Меня́", "зову́т", "Русла́н."],
    hint: "Start with the polite greeting, then 'Меня́ зову́т...'."
  },
  {
    level: "A1",
    en: "In the morning I drink hot coffee.",
    ru: ["У́тром", "я", "пью", "горя́чий", "ко́фе."],
    hint: "Time expression (У́тром) + pronoun + verb + masculine adjective + noun."
  },
  {
    level: "A1",
    en: "My sister lives in Moscow.",
    ru: ["Моя́", "сестра́", "живёт", "в", "Москве́."],
    hint: "Use the Prepositional case for location: в Москве́."
  },
  {
    level: "A1",
    en: "Please give me green tea and fish.",
    ru: ["Да́йте,", "пожа́луйста,", "зелёный", "чай", "и", "ры́бу."],
    hint: "Feminine noun 'ры́ба' changes to 'ры́бу' in the Accusative case."
  },
  {
    level: "A2",
    en: "I have no free time today.",
    ru: ["Сего́дня", "у", "меня́", "нет", "свобо́дного", "вре́мени."],
    hint: "Absence requires 'у меня́ нет' + Genitive case."
  },
  {
    level: "A2",
    en: "Tomorrow we will buy tickets online.",
    ru: ["За́втра", "мы", "ку́пим", "биле́ты", "онла́йн."],
    hint: "Use the Perfective future verb 'ку́пим' for a completed future action."
  },
  {
    level: "A2",
    en: "I am studying Russian because I love literature.",
    ru: ["Я", "изуча́ю", "ру́сский", "язы́к,", "потому́", "что", "люблю́", "литерату́ру."],
    hint: "Connect the clauses with 'потому́ что' (because)."
  },
  {
    level: "A2",
    en: "Excuse me, where is the train station?",
    ru: ["Скажи́те,", "пожа́луйста,", "где", "нахо́дится", "вокза́л?"],
    hint: "Polite imperative 'Скажи́те, пожа́луйста' + 'где нахо́дится'."
  }
];

const CLOZE_DIALOGUES = [
  {
    title: "Dialogue 1: In a Moscow Café (Level A1)",
    lines: [
      {
        speaker: "Официа́нт:",
        before: "Здра́вствуйте! Что вы бу́дете зака́зывать? У нас есть вку́сный",
        options: ["суп", "су́пу", "су́пе"],
        answer: "суп",
        after: "и све́жий сала́т.",
        en: "Hello! What will you order? We have delicious soup and fresh salad."
      },
      {
        speaker: "Гость:",
        before: "Да́йте, пожа́луйста, сала́т и",
        options: ["ры́ба", "ры́бу", "ры́бе"],
        answer: "ры́бу",
        after: ". А та́кже ча́шку ча́я.",
        en: "Please give me a salad and fish. And also a cup of tea."
      },
      {
        speaker: "Официа́нт:",
        before: "Хорошо́! Вы хоти́те чай с",
        options: ["лимо́н", "лимо́ном", "лимо́не"],
        answer: "лимо́ном",
        after: "?",
        en: "Certainly! Would you like tea with lemon?"
      }
    ]
  },
  {
    title: "Dialogue 2: Planning a Trip (Level A2)",
    lines: [
      {
        speaker: "А́нна:",
        before: "Приве́т! Куда́ ты",
        options: ["хо́дишь", "идёшь", "е́здил"],
        answer: "идёшь",
        after: "сейча́с?",
        en: "Hi! Where are you going (on foot right now)?"
      },
      {
        speaker: "Марк:",
        before: "Я иду́ на вокза́л,",
        options: ["потому́ что", "что́бы", "хотя́"],
        answer: "что́бы",
        after: "купи́ть биле́т в Су́здаль.",
        en: "I am going to the station in order to buy a ticket to Suzdal."
      },
      {
        speaker: "А́нна:",
        before: "Отли́чно! Когда́ вы",
        options: ["уе́дете", "прие́дете", "перее́дете"],
        answer: "прие́дете",
        after: "обра́тно в Москву́?",
        en: "Great! When will you arrive back in Moscow?"
      }
    ]
  }
];

const PLACEMENT_TEST = [
  {
    q: "1. How is the Cyrillic word «МОЛОКО́» pronounced?",
    options: ["mo-lo-ko", "ma-la-KO", "MO-la-ka"],
    correct: 1,
    points: 1
  },
  {
    q: "2. Choose the correct possessive pronoun: «___ окно́» (my window)",
    options: ["мой", "моя́", "моё"],
    correct: 2,
    points: 1
  },
  {
    q: "3. Complete: «Мы ___ по-ру́сски.» (speak)",
    options: ["говори́м", "говори́те", "говоря́т"],
    correct: 0,
    points: 1
  },
  {
    q: "4. Complete: «Моя́ сестра́ живёт в ___ .» (Ло́ндон)",
    options: ["Ло́ндон", "Ло́ндоне", "Ло́ндона"],
    correct: 1,
    points: 1
  },
  {
    q: "5. Complete: «У́тром я чита́ю ___ .» (кни́га)",
    options: ["кни́га", "кни́гу", "кни́ге"],
    correct: 1,
    points: 1
  },
  {
    q: "6. Complete: «У меня́ нет ___ .» (вре́мя — time)",
    options: ["вре́мя", "вре́мени", "вре́менем"],
    correct: 1,
    points: 2
  },
  {
    q: "7. Complete: «___ два́дцать во́семь лет.» (He is 28 years old)",
    options: ["Он", "Его́", "Ему́"],
    correct: 2,
    points: 2
  },
  {
    q: "8. Choose the right verb: «Вчера́ я весь ве́чер ___ статью́, но не закончил её.»",
    options: ["написа́л", "писа́л", "пишу́"],
    correct: 1,
    points: 2
  },
  {
    q: "9. Complete: «Ка́ждый день мы ___ на рабо́ту на метро́.»",
    options: ["идём", "е́дем", "е́здим"],
    correct: 2,
    points: 2
  },
  {
    q: "10. Complete: «Я интересу́юсь ру́сской ___ .» (культу́ра)",
    options: ["культу́ра", "культу́ру", "культу́рой"],
    correct: 2,
    points: 2
  }
];
const VOCAB_BANK = [
  // A1 Core Vocabulary
  { id: "v1", level: "A1", topic: "Greetings & Etiquette", ru: "Здра́вствуйте", tr: "zdrast-vuy-tye", en: "Hello (formal / polite)" },
  { id: "v2", level: "A1", topic: "Greetings & Etiquette", ru: "Приве́т", tr: "pree-vyet", en: "Hi (informal)" },
  { id: "v3", level: "A1", topic: "Greetings & Etiquette", ru: "Спаси́бо", tr: "spa-see-ba", en: "Thank you" },
  { id: "v4", level: "A1", topic: "Greetings & Etiquette", ru: "Пожа́луйста", tr: "pa-zha-lus-ta", en: "Please / You're welcome" },
  { id: "v5", level: "A1", topic: "Greetings & Etiquette", ru: "Извини́те", tr: "eez-vee-nee-tye", en: "Excuse me / Sorry (formal)" },
  { id: "v6", level: "A1", topic: "Greetings & Etiquette", ru: "До свида́ния", tr: "da svee-da-nee-ya", en: "Goodbye (formal)" },
  { id: "v7", level: "A1", topic: "People & Family", ru: "челове́к (мн. лю́ди)", tr: "che-la-vyek", en: "person (pl. people)" },
  { id: "v8", level: "A1", topic: "People & Family", ru: "семья́", tr: "seem-ya", en: "family" },
  { id: "v9", level: "A1", topic: "People & Family", ru: "ма́ма / мать", tr: "ma-ma / mat", en: "mom / mother" },
  { id: "v10", level: "A1", topic: "People & Family", ru: "па́па / оте́ц", tr: "pa-pa / a-tyets", en: "dad / father" },
  { id: "v11", level: "A1", topic: "People & Family", ru: "друг (мн. друзья́)", tr: "drook", en: "friend" },
  { id: "v12", level: "A1", topic: "People & Family", ru: "преподава́тель", tr: "pre-pa-da-va-tyel", en: "teacher / tutor" },
  { id: "v13", level: "A1", topic: "Home & Objects", ru: "дом (мн. дома́)", tr: "dom", en: "house / home" },
  { id: "v14", level: "A1", topic: "Home & Objects", ru: "кварти́ра", tr: "kvar-tee-ra", en: "apartment / flat" },
  { id: "v15", level: "A1", topic: "Home & Objects", ru: "ко́мната", tr: "kom-na-ta", en: "room" },
  { id: "v16", level: "A1", topic: "Home & Objects", ru: "стол", tr: "stol", en: "table / desk" },
  { id: "v17", level: "A1", topic: "Home & Objects", ru: "окно́", tr: "ak-no", en: "window" },
  { id: "v18", level: "A1", topic: "Home & Objects", ru: "кни́га", tr: "knee-ga", en: "book" },
  { id: "v19", level: "A1", topic: "Home & Objects", ru: "слова́рь", tr: "sla-var", en: "dictionary" },
  { id: "v20", level: "A1", topic: "Home & Objects", ru: "телефо́н", tr: "tye-lye-fon", en: "phone" },
  { id: "v21", level: "A1", topic: "Food & Drinks", ru: "вода́", tr: "va-da", en: "water" },
  { id: "v22", level: "A1", topic: "Food & Drinks", ru: "чай", tr: "chay", en: "tea" },
  { id: "v23", level: "A1", topic: "Food & Drinks", ru: "ко́фе", tr: "ko-fye", en: "coffee" },
  { id: "v24", level: "A1", topic: "Food & Drinks", ru: "молоко́", tr: "ma-la-ko", en: "milk" },
  { id: "v25", level: "A1", topic: "Food & Drinks", ru: "хлеб", tr: "khlyep", en: "bread" },
  { id: "v26", level: "A1", topic: "Food & Drinks", ru: "ры́ба", tr: "ry-ba", en: "fish" },
  { id: "v27", level: "A1", topic: "Food & Drinks", ru: "мя́со", tr: "mya-sa", en: "meat" },
  { id: "v28", level: "A1", topic: "Food & Drinks", ru: "я́блоко", tr: "yab-la-ka", en: "apple" },
  { id: "v29", level: "A1", topic: "Essential Verbs", ru: "чита́ть", tr: "chee-tat", en: "to read" },
  { id: "v30", level: "A1", topic: "Essential Verbs", ru: "писа́ть", tr: "pee-sat", en: "to write" },
  { id: "v31", level: "A1", topic: "Essential Verbs", ru: "говори́ть", tr: "ga-va-reet", en: "to speak / talk" },
  { id: "v32", level: "A1", topic: "Essential Verbs", ru: "понима́ть", tr: "pa-nee-mat", en: "to understand" },
  { id: "v33", level: "A1", topic: "Essential Verbs", ru: "знать", tr: "znat", en: "to know" },
  { id: "v34", level: "A1", topic: "Essential Verbs", ru: "рабо́тать", tr: "ra-bo-tat", en: "to work" },
  { id: "v35", level: "A1", topic: "Essential Verbs", ru: "изуча́ть", tr: "ee-zoo-chat", en: "to study (a subject)" },
  { id: "v36", level: "A1", topic: "Time & City", ru: "сего́дня", tr: "see-vod-nya", en: "today" },
  { id: "v37", level: "A1", topic: "Time & City", ru: "вчера́", tr: "fche-ra", en: "yesterday" },
  { id: "v38", level: "A1", topic: "Time & City", ru: "за́втра", tr: "zaf-tra", en: "tomorrow" },
  { id: "v39", level: "A1", topic: "Time & City", ru: "го́род", tr: "go-rat", en: "city" },
  { id: "v40", level: "A1", topic: "Time & City", ru: "магази́н", tr: "ma-ga-zeen", en: "shop / store" },

  // A2 Core Vocabulary
  { id: "v41", level: "A2", topic: "Motion & Travel", ru: "идти́ / ходи́ть", tr: "eed-tee / kha-deet", en: "to go (on foot)" },
  { id: "v42", level: "A2", topic: "Motion & Travel", ru: "е́хать / е́здить", tr: "ye-khat / yez-deet", en: "to go (by transport)" },
  { id: "v43", level: "A2", topic: "Motion & Travel", ru: "прийти́ / приходи́ть", tr: "preey-tee", en: "to arrive (on foot)" },
  { id: "v44", level: "A2", topic: "Motion & Travel", ru: "вокза́л", tr: "vag-zal", en: "railway station" },
  { id: "v45", level: "A2", topic: "Motion & Travel", ru: "аэропо́рт", tr: "a-e-ra-port", en: "airport" },
  { id: "v46", level: "A2", topic: "Motion & Travel", ru: "биле́т", tr: "bee-lyet", en: "ticket" },
  { id: "v47", level: "A2", topic: "Motion & Travel", ru: "гости́ница / оте́ль", tr: "gas-tee-nee-tsa", en: "hotel" },
  { id: "v48", level: "A2", topic: "Motion & Travel", ru: "путеше́ствие", tr: "poo-tye-shest-vee-ye", en: "journey / trip" },
  { id: "v49", level: "A2", topic: "Aspect Pairs", ru: "де́лать / сде́лать", tr: "dye-lat / zdye-lat", en: "to do / make (impf/pf)" },
  { id: "v50", level: "A2", topic: "Aspect Pairs", ru: "покупа́ть / купи́ть", tr: "pa-koo-pat / koo-peet", en: "to buy (impf/pf)" },
  { id: "v51", level: "A2", topic: "Aspect Pairs", ru: "говори́ть / сказа́ть", tr: "ga-va-reet / ska-zat", en: "to say / tell (impf/pf)" },
  { id: "v52", level: "A2", topic: "Aspect Pairs", ru: "брать / взять", tr: "brat / vzyat", en: "to take (impf/pf)" },
  { id: "v53", level: "A2", topic: "Health & Weather", ru: "здоро́вье", tr: "zda-rov-ye", en: "health" },
  { id: "v54", level: "A2", topic: "Health & Weather", ru: "врач", tr: "vrach", en: "doctor" },
  { id: "v55", level: "A2", topic: "Health & Weather", ru: "апте́ка", tr: "ap-tye-ka", en: "pharmacy" },
  { id: "v56", level: "A2", topic: "Health & Weather", ru: "пого́да", tr: "pa-go-da", en: "weather" },
  { id: "v57", level: "A2", topic: "Health & Weather", ru: "дождь", tr: "dozht", en: "rain" },
  { id: "v58", level: "A2", topic: "Health & Weather", ru: "снег", tr: "snyek", en: "snow" },
  { id: "v59", level: "A2", topic: "Abstract & Conjunctions", ru: "вре́мя", tr: "vrye-mya", en: "time" },
  { id: "v60", level: "A2", topic: "Abstract & Conjunctions", ru: "потому́ что", tr: "pa-ta-moo shta", en: "because" },
  { id: "v61", level: "A2", topic: "Abstract & Conjunctions", ru: "поэ́тому", tr: "pa-e-ta-moo", en: "therefore / so" },
  { id: "v62", level: "A2", topic: "Abstract & Conjunctions", ru: "что́бы", tr: "shto-by", en: "in order to / so that" },
  { id: "v63", level: "A2", topic: "Abstract & Conjunctions", ru: "интересова́ться", tr: "een-tye-rye-sa-vat-sa", en: "to be interested in (+Instr.)" },
  { id: "v64", level: "A2", topic: "Abstract & Conjunctions", ru: "литерату́ра", tr: "lee-tye-ra-too-ra", en: "literature" }
];
