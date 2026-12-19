const LESSONS_A2 = [
  {
    id: 19,
    level: "A2",
    module: "Module 4: The Russian Case System in Action",
    type: "Lecture",
    title: "Lesson 19: The Genitive Case (Кого? Чего?)",
    summary: "Possession, absence (у меня́ нет...), and counting with numbers.",
    image: "lesson19-genitive.webp",
    content: `
      <p>The <strong>Genitive Case (Роди́тельный паде́ж)</strong> is one of the most versatile cases in Russian. It expresses <strong>absence</strong> (<em>нет</em>), <strong>possession</strong> ("of"), <strong>origin</strong> (<em>из</em>), and <strong>quantity</strong>.</p>
      <h2>1. Standard Singular Endings</h2>
      <table class="grammar-table">
        <tr><th>Gender</th><th>Ending</th><th>Examples</th></tr>
        <tr><td>Masculine & Neuter</td><td><strong>-а / -я</strong></td><td>брат → нет бра́т<strong>а</strong>, окно́ → нет окн<strong>а́</strong>, чай → ча́шка ча́<strong>я</strong></td></tr>
        <tr><td>Feminine</td><td><strong>-ы / -и</strong></td><td>вода́ → нет вод<strong>ы́</strong>, кни́га → нет кни́г<strong>и</strong></td></tr>
      </table>
      <h2>2. Expressing Absence: У меня́ нет + Genitive</h2>
      <div class="ru-box">
        <div class="ru-word">У меня́ нет вре́мени. &nbsp;|&nbsp; Сего́дня нет дождя́.</div>
        <div class="ru-meaning">I have no time. | There is no rain today.</div>
      </div>
      <h2>3. Counting Rules (1, 2–4, 5+)</h2>
      <ul>
        <li><strong>1:</strong> Nominative singular → <em>оди́н рубль, одна́ мину́та</em></li>
        <li><strong>2, 3, 4:</strong> Genitive singular → <em>два рубля́, три мину́ты</em></li>
        <li><strong>5–20, мно́го, ма́ло:</strong> Genitive plural → <em>пять рубле́й, мно́го мину́т</em></li>
      </ul>
    `,
    quiz: [
      { q: "Complete: «У меня́ нет ___ .» (маши́на — car)", options: ["маши́на", "маши́ну", "маши́ны"], correct: 2, explain: "After «нет» we use the Genitive case: маши́на → маши́ны." },
      { q: "Choose the right form: «Три ___» (час — hour)", options: ["час", "часа́", "часо́в"], correct: 1, explain: "Numbers 2, 3, 4 require Genitive singular: три часа́." }
    ]
  },
  {
    id: 20,
    level: "A2",
    module: "Module 4: The Russian Case System in Action",
    type: "Lecture",
    title: "Lesson 20: The Dative Case (Кому? Чему?)",
    summary: "Recipients, stating age (мне 30 лет), and expressing feelings (мне хо́лодно).",
    image: "lesson20-dative.webp",
    content: `
      <p>The <strong>Dative Case (Да́тельный паде́ж)</strong> marks the recipient of an action ("to/for someone") and is essential for talking about age, feelings, and necessity.</p>
      <h2>1. Singular Endings & Personal Pronouns</h2>
      <ul>
        <li><strong>Masculine & Neuter: -у / -ю</strong> → друг → дру́г<strong>у</strong>, мо́ре → мо́р<strong>ю</strong></li>
        <li><strong>Feminine: -е</strong> (or <strong>-и</strong> after <em>-ия / -ь</em>) → сестра́ → сестр<strong>е́</strong>, Мари́я → Мари́<strong>и</strong></li>
        <li><strong>Pronouns:</strong> <strong>мне</strong> (to me), <strong>тебе́</strong> (to you), <strong>ему́</strong> (to him), <strong>ей</strong> (to her), <strong>нам</strong> (to us), <strong>вам</strong> (to you), <strong>им</strong> (to them).</li>
      </ul>
      <h2>2. Key Dative Constructions</h2>
      <div class="ru-box">
        <div class="ru-word">Мне три́дцать лет. &nbsp;|&nbsp; Мне интере́сно. &nbsp;|&nbsp; Нам ну́жно идти́.</div>
        <div class="ru-meaning">I am 30 years old. | It is interesting to me. | We need to go.</div>
      </div>
    `,
    quiz: [
      { q: "Complete: «___ два́дцать пять лет.» (She is 25 years old)", options: ["Она́", "Её", "Ей"], correct: 2, explain: "Age requires the Dative pronoun: Ей 25 лет." },
      { q: "Complete: «Я звоню́ ___ .» (ма́ма)", options: ["ма́ма", "ма́ме", "ма́му"], correct: 1, explain: "Звони́ть (to call) takes the Dative case: ма́ме." }
    ]
  },
  {
    id: 21,
    level: "A2",
    module: "Module 4: The Russian Case System in Action",
    type: "Lecture",
    title: "Lesson 21: The Instrumental Case (Кем? Чем? С кем?)",
    summary: "Companionship (с дру́гом), professions, and instruments of action.",
    image: "lesson21-instrumental.webp",
    content: `
      <p>The <strong>Instrumental Case (Твори́тельный паде́ж)</strong> expresses companionship (<strong>с</strong> — with), professions after <em>быть / рабо́тать / стать</em>, and tools.</p>
      <h2>1. Singular Endings</h2>
      <table class="grammar-table">
        <tr><th>Gender</th><th>Ending</th><th>Examples</th></tr>
        <tr><td>Masculine & Neuter</td><td><strong>-ом / -ем</strong></td><td>друг → с дру́г<strong>ом</strong>, молоко́ → с молок<strong>о́м</strong></td></tr>
        <tr><td>Feminine</td><td><strong>-ой / -ей</strong></td><td>сестра́ → с сестр<strong>о́й</strong>, А́нна → с А́нн<strong>ой</strong></td></tr>
      </table>
      <h2>2. Practical Examples</h2>
      <ul>
        <li><strong>Я пью ко́фе с молоко́м и са́харом.</strong> — I drink coffee with milk and sugar.</li>
        <li><strong>Мой оте́ц рабо́тает инжене́ром.</strong> — My father works as an engineer.</li>
        <li><strong>Мы пи́шем ру́чкой.</strong> — We write with a pen.</li>
      </ul>
    `,
    quiz: [
      { q: "How do you say 'tea with lemon' (лимо́н)?", options: ["чай с лимо́н", "чай с лимо́ном", "чай с лимо́не"], correct: 1, explain: "Masculine nouns take -ом in the Instrumental case: с лимо́ном." }
    ]
  },
  {
    id: 22,
    level: "A2",
    module: "Module 4: The Russian Case System in Action",
    type: "Seminar",
    title: "Lesson 22: Visiting Friends, Holidays & Restaurants",
    summary: "Wishes, congratulations, and polite table conversation in Russian.",
    image: "lesson22-hospitality.webp",
    content: `
      <p>Russian hospitality has warm traditions. Notice how the Instrumental case appears naturally in holiday wishes (<em>Поздравля́ю с...</em> + Instrumental):</p>
      <div class="ru-box">
        <div class="ru-word">С днём рожде́ния! &nbsp;|&nbsp; С Но́вым го́дом! &nbsp;|&nbsp; Прия́тного аппети́та!</div>
        <div class="ru-meaning">Happy Birthday! | Happy New Year! | Bon appétit! (Genitive)</div>
      </div>
      <h2>Dialogue: At a Friend's Home</h2>
      <div class="ru-box">
        <p><strong>— Проходи́те, пожа́луйста! Вот та́почки. Хоти́те чай с пиро́жным?</strong><br>
        <span class="ru-meaning">Come on in, please! Here are slippers. Would you like tea with pastry?</span></p>
        <p><strong>— С удово́льствием! Како́й вку́сный торт!</strong><br>
        <span class="ru-meaning">With pleasure! What a delicious cake!</span></p>
      </div>
    `,
    quiz: [
      { q: "Which phrase means 'Happy Birthday!'?", options: ["С Но́вым го́дом!", "С днём рожде́ния!", "С удово́льствием!"], correct: 1, explain: "«С днём рожде́ния!» literally means '[I congratulate you] with the day of birth!'." }
    ]
  },
  {
    id: 23,
    level: "A2",
    module: "Module 4: The Russian Case System in Action",
    type: "Practice",
    title: "Lesson 23: All 6 Cases Navigator",
    summary: "Complete visual comparison of all 6 Russian cases with a single model noun.",
    image: "lesson23-cases-map.webp",
    content: `
      <p>Use this master reference table to see how a single noun changes across all six cases:</p>
      <table class="grammar-table">
        <tr><th>Case</th><th>Question</th><th>Model: сестра́ (sister)</th><th>Context Example</th></tr>
        <tr><td><strong>1. Nominative</strong></td><td>Кто? Что?</td><td>сестр<strong>а́</strong></td><td>Э́то моя́ сестра́.</td></tr>
        <tr><td><strong>2. Genitive</strong></td><td>Кого́? Чего́?</td><td>сестр<strong>ы́</strong></td><td>У меня́ нет сестры́.</td></tr>
        <tr><td><strong>3. Dative</strong></td><td>Кому́? Чему́?</td><td>сестр<strong>е́</strong></td><td>Я звоню́ сестре́.</td></tr>
        <tr><td><strong>4. Accusative</strong></td><td>Кого́? Что?</td><td>сестр<strong>у́</strong></td><td>Я люблю́ сестру́.</td></tr>
        <tr><td><strong>5. Instrumental</strong></td><td>Кем? Чем?</td><td>сестр<strong>о́й</strong></td><td>Я гуля́ю с сестро́й.</td></tr>
        <tr><td><strong>6. Prepositional</strong></td><td>О ком? Где?</td><td>о сестр<strong>е́</strong></td><td>Я ду́маю о сестре́.</td></tr>
      </table>
    `,
    quiz: [
      { q: "Which case is used in «Я ду́маю о сестре́» (I am thinking about my sister)?", options: ["Dative", "Prepositional", "Genitive"], correct: 1, explain: "Preposition «о / об» (about) always requires the Prepositional case." }
    ]
  },
  {
    id: 24,
    level: "A2",
    module: "Module 4: The Russian Case System in Action",
    type: "Test",
    title: "Lesson 24: Module 4 Checkpoint Test",
    summary: "Verify your mastery of Genitive, Dative, Instrumental, and Prepositional cases.",
    image: "lesson24-test.webp",
    content: `<p>Check your understanding of the Russian case system before moving to verb aspects and motion.</p>`,
    quiz: [
      { q: "1. Complete: «Моя́ сестра́ рабо́тает ___ .» (врач)", options: ["врач", "врачо́м", "врачу́"], correct: 1, explain: "Professions after «рабо́тать» take the Instrumental case: врачо́м." },
      { q: "2. Complete: «В ко́мнате мно́го ___ .» (кни́га)", options: ["кни́ги", "книг", "кни́гам"], correct: 1, explain: "«Мно́го» requires Genitive plural (zero ending for feminine -а nouns): мно́го книг." },
      { q: "3. Complete: «___ ну́жно купи́ть биле́ты.» (We need to buy tickets)", options: ["Мы", "Нас", "Нам"], correct: 2, explain: "Necessity with «ну́жно / на́до» uses the Dative pronoun: Нам ну́жно." }
    ]
  },
  {
    id: 25,
    level: "A2",
    module: "Module 5: Motion, Time & Verb Aspects",
    type: "Lecture",
    title: "Lesson 25: Verb Aspects (Imperfective vs. Perfective)",
    summary: "Ongoing process and habit (НСВ) vs. completed single result (СВ).",
    image: "lesson25-aspects.webp",
    content: `
      <p>Almost every Russian verb comes in an <strong>aspectual pair</strong>: <strong>Imperfective (НСВ)</strong> focuses on the process, duration, or repetition, while <strong>Perfective (СВ)</strong> focuses on a single completed result.</p>
      <table class="grammar-table">
        <tr><th>Imperfective (Process / Habit)</th><th>Perfective (Completed Result)</th><th>Meaning</th></tr>
        <tr><td>чита́ть (<em>Я чита́л кни́гу 2 часа́.</em>)</td><td><strong>про</strong>чита́ть (<em>Я прочита́л кни́гу!</em>)</td><td>to read → to finish reading</td></tr>
        <tr><td>де́лать</td><td><strong>с</strong>де́лать</td><td>to do/make → to get done</td></tr>
        <tr><td>писа́ть</td><td><strong>на</strong>писа́ть</td><td>to write → to finish writing</td></tr>
        <tr><td>покупа́ть</td><td><strong>купи́ть</strong></td><td>to buy (repeatedly) → to buy (once)</td></tr>
        <tr><td>говори́ть</td><td><strong>сказа́ть</strong></td><td>to speak/talk → to say/tell</td></tr>
      </table>
    `,
    quiz: [
      { q: "Which verb fits: «Вчера́ я весь ве́чер ___ письмо́, но не ___ его́.»", options: ["написа́л / писа́л", "писа́л / написа́л", "писа́л / писа́ть"], correct: 1, explain: "Process all evening = Imperfective (писа́л); lack of finished result = Perfective (не написа́л)." }
    ]
  },
  {
    id: 26,
    level: "A2",
    module: "Module 5: Motion, Time & Verb Aspects",
    type: "Lecture",
    title: "Lesson 26: Simple Future (Perfective) & Imperatives",
    summary: "Expressing completed future actions and making polite requests.",
    image: "lesson26-imperative.webp",
    content: `
      <h2>1. Simple Future Tense (Perfective Verbs)</h2>
      <p>Perfective verbs have <strong>no present tense</strong>. When you conjugate a Perfective verb with standard endings, it automatically refers to a <strong>completed action in the future</strong>:</p>
      <ul>
        <li><strong>За́втра я прочита́ю эту статью́.</strong> — Tomorrow I will finish reading this article.</li>
        <li><strong>Мы ку́пим биле́ты онла́йн.</strong> — We will buy the tickets online.</li>
      </ul>
      <h2>2. Polite Imperatives (Requests & Instructions)</h2>
      <p>To make a polite request (Вы-form), add <strong>-ите</strong> or <strong>-те</strong> to the verb stem:</p>
      <div class="ru-box">
        <div class="ru-word">Скажи́те, пожа́луйста... &nbsp;|&nbsp; Помоги́те мне! &nbsp;|&nbsp; Пиши́те!</div>
        <div class="ru-meaning">Tell me, please... | Help me! | Write!</div>
      </div>
    `,
    quiz: [
      { q: "What time does «Я сде́лаю э́то за́втра» refer to?", options: ["Present", "Past", "Future"], correct: 2, explain: "Conjugating a Perfective verb (сде́лать) expresses the simple future." }
    ]
  },
  {
    id: 27,
    level: "A2",
    module: "Module 5: Motion, Time & Verb Aspects",
    type: "Lecture",
    title: "Lesson 27: Unprefixed Verbs of Motion (Идти́/Ходи́ть, Е́хать/Е́здить)",
    summary: "On foot vs. by transport, one-way motion vs. round trips, and Куда́? vs. Где?",
    image: "lesson27-motion-basic.webp",
    content: `
      <p>Russian distinguishes between moving <strong>on foot</strong> and <strong>by transport</strong>, as well as moving in <strong>one direction right now</strong> vs. <strong>regularly / round trips</strong>:</p>
      <table class="grammar-table">
        <tr><th>Mode</th><th>One-way (Right now)</th><th>Multi-directional / Habitual</th></tr>
        <tr><td><strong>On foot</strong></td><td><strong>идти́</strong> (Я иду́ в парк.)</td><td><strong>ходи́ть</strong> (Я хожу́ в парк ка́ждый день.)</td></tr>
        <tr><td><strong>By transport</strong></td><td><strong>е́хать</strong> (Мы е́дем в Москву́.)</td><td><strong>е́здить</strong> (Мы е́здим в Москву́ ча́сто.)</td></tr>
      </table>
      <h2>Crucial Rule: Куда́? (Accusative) vs. Где? (Prepositional)</h2>
      <p>Motion toward a destination answers <strong>Куда́? (Where to?)</strong> and uses <strong>в / на + Accusative</strong>: <em>Я иду́ в библиоте́к<strong>у</strong>.</em> Static location answers <strong>Где?</strong> and uses <strong>Prepositional</strong>: <em>Я в библиоте́к<strong>е</strong>.</em></p>
    `,
    quiz: [
      { q: "Complete: «Ка́ждое у́тро я ___ на рабо́ту на метро́.»", options: ["иду́", "е́ду", "е́зжу"], correct: 2, explain: "Regular trip by transport requires the habitual transport verb: е́зжу." }
    ]
  },

  {
    id: 28,
    level: "A2",
    module: "Module 5: Motion, Time & Verb Aspects",
    type: "Lecture",
    title: "Lesson 28: Prefixed Verbs of Motion (Прийти́, Уйти́, Войти́, Вы́йти)",
    summary: "Spatial prefixes showing arrival, departure, entering, exiting, and dropping by.",
    image: "lesson28-motion-prefixes.webp",
    content: `
      <p>Adding spatial prefixes to <strong>идти́ / ходи́ть</strong> and <strong>е́хать / е́здить</strong> creates precise meanings of direction:</p>
      <table class="grammar-table">
        <tr><th>Prefix</th><th>Meaning</th><th>On Foot (PF / IMPF)</th><th>Example</th></tr>
        <tr><td><strong>при-</strong></td><td>Arrival</td><td>прийти́ / приходи́ть</td><td>Он пришёл домо́й в 6 часо́в.</td></tr>
        <tr><td><strong>у-</strong></td><td>Departure</td><td>уйти́ / уходи́ть</td><td>А́нна уже́ ушла́ с рабо́ты.</td></tr>
        <tr><td><strong>в- (во-)</strong></td><td>Entering</td><td>войти́ / входи́ть</td><td>Войди́те в ко́мнату!</td></tr>
        <tr><td><strong>вы-</strong></td><td>Exiting</td><td>вы́йти / выходи́ть</td><td>Мы вы́шли из метро́.</td></tr>
        <tr><td><strong>за-</strong></td><td>Dropping by / behind</td><td>зайти́ / заходи́ть</td><td>Заходи́те в го́сти!</td></tr>
        <tr><td><strong>пере-</strong></td><td>Crossing</td><td>перейти́ / переходи́ть</td><td>Перейти́ у́лицу (че́рез доро́гу).</td></tr>
      </table>
    `,
    quiz: [
      { q: "Which verb means 'to exit / step out' (on foot)?", options: ["войти́", "вы́йти", "прийти́"], correct: 1, explain: "Prefix вы- + идти́ = вы́йти (to exit)." }
    ]
  },
  {
    id: 29,
    level: "A2",
    module: "Module 5: Motion, Time & Verb Aspects",
    type: "Seminar",
    title: "Lesson 29: Getting Around & Traveling",
    summary: "Asking for directions, buying train/plane tickets, and hotel check-in.",
    image: "lesson29-travel.webp",
    content: `
      <h2>Navigation Phrases</h2>
      <ul>
        <li><strong>Скажи́те, пожа́луйста, где нахо́дится метро́ / вокза́л?</strong> — Excuse me, where is the metro / train station?</li>
        <li><strong>Иди́те пря́мо, пото́м поверни́те напра́во / нале́во.</strong> — Go straight, then turn right / left.</li>
        <li><strong>Мне ну́жен биле́т туда́ и обра́тно.</strong> — I need a round-trip ticket.</li>
      </ul>
      <h2>Dialogue: Hotel Check-In</h2>
      <div class="ru-box">
        <p><strong>— Здра́вствуйте! У меня́ заброни́рован но́мер на и́мя Марк Смит.</strong><br>
        <span class="ru-meaning">Hello! I have a room reserved under the name Mark Smith.</span></p>
        <p><strong>— До́брый ве́чер! Ваш па́спорт, пожа́луйста. Вот ключ от но́мера 305. За́втрак с семи́ до десяти́ часо́в.</strong><br>
        <span class="ru-meaning">Good evening! Your passport, please. Here is the key to room 305. Breakfast is from 7 to 10 o'clock.</span></p>
      </div>
    `,
    quiz: [
      { q: "How do you say 'turn left' in Russian?", options: ["поверни́те напра́во", "поверни́те нале́во", "иди́те пря́мо"], correct: 1, explain: "Нале́во = to the left; напра́во = to the right." }
    ]
  },
  {
    id: 30,
    level: "A2",
    module: "Module 5: Motion, Time & Verb Aspects",
    type: "Test",
    title: "Lesson 30: Module 5 Checkpoint Test",
    summary: "Check your command of verb aspects and unprefixed/prefixed verbs of motion.",
    image: "lesson30-test.webp",
    content: `<p>Test your progress on Module 5 before entering the final module of Level A2.</p>`,
    quiz: [
      { q: "1. Complete: «Сего́дня ве́чером мы ___ в кино́.» (going on foot right now / planned)", options: ["хо́дим", "идём", "е́здим"], correct: 1, explain: "Specific single trip on foot → идём." },
      { q: "2. Complete: «По́езд ___ в Москву́ у́тром.» (arrived)", options: ["уе́хал", "прие́хал", "перее́хал"], correct: 1, explain: "Arrival by transport = прие́хал." }
    ]
  },
  {
    id: 31,
    level: "A2",
    module: "Module 6: Complex Sentences & Real Communication",
    type: "Lecture",
    title: "Lesson 31: Numbers 100+, Ordinal Numbers, Time & Dates",
    summary: "Counting into the thousands/millions, ordinal numbers, clock time, and calendar dates.",
    image: "lesson31-time-numbers.webp",
    content: `
      <h2>1. Large Cardinal Numbers (100 – 1,000,000)</h2>
      <ul>
        <li><strong>Hundreds:</strong> 100 сто, 200 две́сти, 300 три́ста, 400 четы́реста, 500 пятьсо́т, 600 шестьсо́т, 700 семьсо́т, 800 восемьсо́т, 900 девятьсо́т.</li>
        <li><strong>Thousands & Millions:</strong> 1,000 ты́сяча (2 ты́сячи, 5 ты́сяч), 1,000,000 миллио́н.</li>
      </ul>
      <h2>2. Ordinal Numbers (Agree Like Adjectives!)</h2>
      <p><strong>пе́рвый</strong> (1st), <strong>второ́й</strong> (2nd), <strong>тре́тий</strong> (3rd), <strong>четвёртый</strong> (4th), <strong>пя́тый</strong> (5th), <strong>шесто́й</strong> (6th), <strong>седьмо́й</strong> (7th), <strong>восьмо́й</strong> (8th), <strong>девя́тый</strong> (9th), <strong>деся́тый</strong> (10th).</p>
      <p><em>Example:</em> пе́рв<strong>ый</strong> эта́ж (1st floor), пе́рв<strong>ая</strong> у́лица (1st street), пе́рв<strong>ое</strong> мая (May 1st — Neuter Genitive for dates!).</p>
      <h2>3. Clock Time & Time Expressions</h2>
      <div class="ru-box">
        <div class="ru-word">Кото́рый час? — Сейча́с два часа́. / Пять часо́в.</div>
        <div class="ru-meaning">What time is it? — It is 2 o'clock. / 5 o'clock.</div>
      </div>
      <p><strong>Key prepositions:</strong> <strong>че́рез час</strong> (in an hour), <strong>час наза́д</strong> (an hour ago), <strong>с девяти́ до шести́</strong> (from 9 to 6).</p>
    `,
    quiz: [
      { q: "How do you say '200' in Russian?", options: ["двасто", "две́сти", "двухсо́т"], correct: 1, explain: "200 = две́сти, 300 = три́ста, 400 = четы́реста." },
      { q: "Which phrase means 'in two hours' (future)?", options: ["два часа́ наза́д", "че́рез два часа́", "в два часа́"], correct: 1, explain: "«Че́рез + Accusative» expresses future duration ('in X time')." }
    ]
  },
  {
    id: 32,
    level: "A2",
    module: "Module 6: Complex Sentences & Real Communication",
    type: "Lecture",
    title: "Lesson 32: Comparative & Superlative Degrees",
    summary: "Comparing qualities (бо́льше, лу́чше, интере́снее) and forming superlatives.",
    image: "lesson32-comparatives.webp",
    content: `
      <h2>1. Simple Comparative (-ее / -ей)</h2>
      <p>Drop the adjective ending and add <strong>-ее</strong> (invariable for all genders/numbers): <em>краси́вый → краси́в<strong>ее</strong></em> (prettier), <em>интере́сный → интере́сн<strong>ее</strong></em> (more interesting), <em>бы́стрый → быстр<strong>е́е</strong></em> (faster).</p>
      <h2>2. Essential Irregular Comparatives</h2>
      <table class="grammar-table">
        <tr><th>Base Adjective</th><th>Comparative</th><th>Meaning</th></tr>
        <tr><td>хоро́ший</td><td><strong>лу́чше</strong></td><td>better</td></tr>
        <tr><td>плохо́й</td><td><strong>ху́же</strong></td><td>worse</td></tr>
        <tr><td>большо́й</td><td><strong>бо́льше</strong></td><td>bigger / more</td></tr>
        <tr><td>ма́ленький</td><td><strong>ме́ньше</strong></td><td>smaller / less</td></tr>
        <tr><td>дорого́й</td><td><strong>доро́же</strong></td><td>more expensive</td></tr>
        <tr><td>дешёвый</td><td><strong>деше́вле</strong></td><td>cheaper</td></tr>
      </table>
      <h2>3. Superlative Degree (са́мый + Adjective)</h2>
      <p>Add <strong>са́мый / са́мая / са́мое / са́мые</strong> before the base adjective: <em>са́мый краси́вый го́род</em> (the most beautiful city).</p>
    `,
    quiz: [
      { q: "What is the comparative form of «хоро́ший» (good)?", options: ["хороше́е", "лу́чше", "бо́льше"], correct: 1, explain: "Хоро́ший → лу́чше (better)." }
    ]
  },

  {
    id: 33,
    level: "A2",
    module: "Module 6: Complex Sentences & Real Communication",
    type: "Lecture",
    title: "Lesson 33: Complex Sentences & Conjunctions",
    summary: "Expressing cause, consequence, purpose, and conditions (потому́ что, что́бы, е́сли, кото́рый).",
    image: "lesson33-conjunctions.webp",
    content: `
      <p>Connecting ideas smoothly is the hallmark of Level A2. Notice that in Russian, <strong>a comma is always placed before these conjunctions</strong>:</p>
      <table class="grammar-table">
        <tr><th>Conjunction</th><th>Meaning</th><th>Example</th></tr>
        <tr><td><strong>потому́ что</strong></td><td>because</td><td>Я изуча́ю ру́сский, <strong>потому́ что</strong> люблю́ культу́ру.</td></tr>
        <tr><td><strong>поэ́тому</strong></td><td>therefore / so</td><td>Сего́дня дождь, <strong>поэ́тому</strong> мы остаёмся до́ма.</td></tr>
        <tr><td><strong>что́бы</strong></td><td>in order to / so that</td><td>Я прие́хал в Москву́, <strong>что́бы</strong> учи́ться.</td></tr>
        <tr><td><strong>е́сли</strong></td><td>if</td><td><strong>Е́сли</strong> бу́дет вре́мя, я позвоню́ тебе́.</td></tr>
        <tr><td><strong>хотя́</strong></td><td>although</td><td>Он пошёл гуля́ть, <strong>хотя́</strong> на у́лице хо́лодно.</td></tr>
        <tr><td><strong>кото́рый</strong></td><td>who / which / that</td><td>Э́то кни́га, <strong>кото́рую</strong> я чита́ю сейча́с.</td></tr>
      </table>
    `,
    quiz: [
      { q: "Complete: «Я хочу́ купи́ть биле́т, ___ пое́хать в Санкт-Петербу́рг.»", options: ["потому́ что", "что́бы", "хотя́"], correct: 1, explain: "Purpose ('in order to') is expressed with «что́бы» + infinitive." }
    ]
  },
  {
    id: 34,
    level: "A2",
    module: "Module 6: Complex Sentences & Real Communication",
    type: "Seminar",
    title: "Lesson 34: Health, Weather & Hobbies",
    summary: "Talking to a doctor, discussing seasons and weather, and sharing your interests.",
    image: "lesson34-lifestyle.webp",
    content: `
      <h2>1. At the Doctor's (У врача́)</h2>
      <div class="ru-box">
        <div class="ru-word">Что у вас боли́т? — У меня́ боли́т голова́ / го́рло.</div>
        <div class="ru-meaning">What hurts? — I have a headache / sore throat.</div>
      </div>
      <p><strong>Useful health phrases:</strong> <em>У меня́ температу́ра</em> (I have a fever), <em>Я простуди́лся / простуди́лась</em> (I caught a cold), <em>мне ну́жен рецеп́т</em> (I need a prescription).</p>
      <h2>2. Weather & Seasons</h2>
      <p><strong>зимо́й</strong> (in winter — хо́лодно, идёт снег), <strong>весно́й</strong> (in spring — тепло́), <strong>ле́том</strong> (in summer — жа́рко, све́тит со́лнце), <strong>о́сенью</strong> (in autumn — идёт дождь, ве́трено).</p>
      <h2>3. Hobbies & Interests</h2>
      <p>Use <strong>интересова́ться + Instrumental</strong> or <strong>люблю́ + Infinitive</strong>: <em>Я интересу́юсь исто́рией и литерату́рой. В свобо́дное вре́мя я люблю́ игра́ть в ша́хматы и чита́ть.</em></p>
    `,
    quiz: [
      { q: "How do you say 'I have a headache' in Russian?", options: ["Я болю́ голова́.", "У меня́ боли́т голова́.", "Мне голова́ боли́т."], correct: 1, explain: "Russian uses «У меня́ боли́т + Nominative»: У меня́ боли́т голова́." }
    ]
  },
  {
    id: 35,
    level: "A2",
    module: "Module 6: Complex Sentences & Real Communication",
    type: "Practice",
    title: "Lesson 35: Guided Reading Workshop",
    summary: "Adapted Level A2 story combining cases, verb aspects, and motion verbs.",
    image: "lesson35-reading.webp",
    content: `
      <h2>Story: Путеше́ствие в Су́здаль (A Trip to Suzdal)</h2>
      <div class="ru-box">
        <p><strong>В про́шлую суббо́ту мы с дру́гом реши́ли пое́хать в стари́нный ру́сский го́род Су́здаль. У́тром мы се́ли на по́езд во Влади́мир, а пото́м пере́сели на авто́бус. Пого́да была́ прекра́сная: све́тило я́ркое со́лнце, хотя́ было немно́го прохла́дно.</strong></p>
        <p class="ru-meaning">Last Saturday my friend and I decided to go to the ancient Russian town of Suzdal. In the morning we took a train to Vladimir, and then transferred to a bus. The weather was wonderful: the bright sun was shining, although it was a little chilly.</p>
        <p><strong>Мы долго гуля́ли по ти́хим у́лицам, смотре́ли на дре́вние бе́лые це́ркви и зашли́ в ма́ленькое кафе́. Там мы заказа́ли горя́чий борщ и чай с мёдом. Ве́чером мы верну́лись домо́й уста́лые, но о́чень дово́льные!</strong></p>
        <p class="ru-meaning">We walked along the quiet streets for a long time, looked at the ancient white churches, and dropped into a small café. There we ordered hot borscht and tea with honey. In the evening we returned home tired, but very happy!</p>
      </div>
    `,
    quiz: [
      { q: "How did the friends get from Vladimir to Suzdal?", options: ["Пешко́м (on foot)", "На авто́бусе (by bus)", "На самолёте (by plane)"], correct: 1, explain: "The text says: «...а пото́м пере́сели на авто́бус» (transferred to a bus)." }
    ]
  },
  {
    id: 36,
    level: "A2",
    module: "Module 6: Complex Sentences & Real Communication",
    type: "Test",
    title: "Lesson 36: Final Course Exam (A1–A2) & Path to Level B1",
    summary: "Final certification exam covering the complete A1–A2 syllabus.",
    image: "lesson36-final-exam.webp",
    content: `
      <p>Congratulations on reaching the final lesson of <strong>Clear Russian: A1–A2</strong>! Complete this final exam to test your readiness for Intermediate Russian (Level B1).</p>
    `,
    quiz: [
      { q: "1. Complete: «Мы встре́тимся ___ полчаса́.» (in half an hour)", options: ["наза́д", "че́рез", "с"], correct: 1, explain: "Future time offset: че́рез полчаса́." },
      { q: "2. Complete: «Э́тот слова́рь гора́здо ___ , чем тот.» (better)", options: ["хороше́е", "лу́чше", "са́мый лу́чший"], correct: 1, explain: "Comparative of хоро́ший is лу́чше." },
      { q: "3. Complete: «Я интересу́юсь ру́сской ___ .» (литерату́ра)", options: ["литерату́ра", "литерату́ру", "литерату́рой"], correct: 2, explain: "Интересова́ться takes the Instrumental case: литерату́рой." },
      { q: "4. Complete: «Когда́ мы ___ в о́фис, совеща́ние уже́ началось.» (arrived on foot)", options: ["ушли́", "пришли́", "вы́шли"], correct: 1, explain: "Arrival on foot (plural past) = пришли́." }
    ]
  }
];
