const LESSONS_A1 = [
  {
    id: 1,
    level: "A1",
    module: "Module 1: Alphabet, Reading & First Contacts",
    type: "Lecture",
    title: "Lesson 1: The Cyrillic Alphabet",
    summary: "True friends, false friends, unique letters, and hard/soft signs (Ъ & Ь).",
    image: "lesson1-sounds.webp",
    content: `
      <p>Welcome to your first step in Russian! The Russian alphabet uses the <strong>Cyrillic script</strong> and consists of <strong>33 letters</strong>: 10 vowels, 21 consonants, and 2 silent signs.</p>
      <h2>1. True Friends (Look & Sound Like English)</h2>
      <div class="ru-box">
        <div class="ru-word">А а &nbsp;|&nbsp; К к &nbsp;|&nbsp; М м &nbsp;|&nbsp; О о &nbsp;|&nbsp; Т т</div>
        <div class="ru-meaning">Example: <strong>ма́ма</strong> (ma-ma — mom), <strong>кот</strong> (kot — cat), <strong>том</strong> (tom — volume)</div>
      </div>
      <h2>2. False Friends (Look Like English, Sound Different!)</h2>
      <table class="grammar-table">
        <tr><th>Cyrillic</th><th>Sounds Like</th><th>Example & Meaning</th></tr>
        <tr><td><strong>В в</strong></td><td><strong>V</strong> as in <em>vet</em></td><td><strong>вот</strong> (vot — here is)</td></tr>
        <tr><td><strong>Е е</strong></td><td><strong>YE</strong> as in <em>yes</em></td><td><strong>нет</strong> (nyet — no)</td></tr>
        <tr><td><strong>Н н</strong></td><td><strong>N</strong> as in <em>no</em></td><td><strong>нос</strong> (nos — nose)</td></tr>
        <tr><td><strong>Р р</strong></td><td>Rolled <strong>R</strong></td><td><strong>рот</strong> (rot — mouth)</td></tr>
        <tr><td><strong>С с</strong></td><td><strong>S</strong> as in <em>sun</em></td><td><strong>сок</strong> (sok — juice)</td></tr>
        <tr><td><strong>У у</strong></td><td><strong>OO</strong> as in <em>boot</em></td><td><strong>тут</strong> (toot — here)</td></tr>
        <tr><td><strong>Х х</strong></td><td><strong>KH</strong> as in Scottish <em>loch</em></td><td><strong>хор</strong> (khor — choir)</td></tr>
      </table>
      <h2>3. Unique Cyrillic Letters</h2>
      <ul>
        <li><strong>Б б</strong> (B), <strong>Г г</strong> (G), <strong>Д д</strong> (D), <strong>Ж ж</strong> (ZH as in <em>measure</em>), <strong>З з</strong> (Z)</li>
        <li><strong>И и</strong> (EE as in <em>see</em>), <strong>Й й</strong> (short Y as in <em>boy</em>), <strong>Л л</strong> (L), <strong>П п</strong> (P), <strong>Ф ф</strong> (F)</li>
        <li><strong>Ц ц</strong> (TS as in <em>cats</em>), <strong>Ч ч</strong> (CH as in <em>chair</em>), <strong>Ш ш</strong> (SH), <strong>Щ щ</strong> (soft SHCH)</li>
        <li><strong>Ы ы</strong> (deep vowel between <em>i</em> and <em>u</em>), <strong>Э э</strong> (E as in <em>met</em>), <strong>Ю ю</strong> (YU), <strong>Я я</strong> (YA)</li>
      </ul>
      <h2>4. The Two Silent Signs: Ь and Ъ</h2>
      <p>The <strong>Soft Sign (Ь)</strong> makes the preceding consonant soft (palatalized), while the <strong>Hard Sign (Ъ)</strong> acts as a brief pause separating a consonant from a soft vowel.</p>
    `,
    quiz: [
      { q: "How is the Cyrillic word «НЕТ» pronounced?", options: ["Net (as in internet)", "Nyet (like 'no')", "Vet"], correct: 1, explain: "Н sounds like N, and Е sounds like YE, giving 'nyet'." },
      { q: "Which letter makes the preceding consonant soft?", options: ["Ъ (Hard sign)", "Ь (Soft sign)", "Ы"], correct: 1, explain: "Ь (мя́гкий знак) softens the consonant before it." }
    ]
  },
  {
    id: 2,
    level: "A1",
    module: "Module 1: Alphabet, Reading & First Contacts",
    type: "Lecture",
    title: "Lesson 2: Reading Rules & Word Stress",
    summary: "Why word stress matters, vowel reduction (О → А), and final consonant devoicing.",
    image: "lesson2-stress.webp",
    content: `
      <p>Every Russian word of two or more syllables has one stressed syllable, marked in this course with an accent (<strong>а́, о́, у́...</strong>).</p>
      <h2>1. Vowel Reduction (Unstressed О → А)</h2>
      <p>When the letter <strong>О</strong> is unstressed, it is pronounced like a short <strong>А</strong>.</p>
      <div class="ru-box">
        <div class="ru-word">молоко́ &nbsp;→&nbsp; [малако́]</div>
        <div class="ru-translit">ma-la-KO</div>
        <div class="ru-meaning">milk (only the final <strong>о́</strong> keeps its full sound)</div>
      </div>
      <h2>2. Final Consonant Devoicing</h2>
      <p>Voiced consonants (<strong>Б, В, Г, Д, Ж, З</strong>) at the end of a word sound voiceless (<strong>П, Ф, К, Т, Ш, С</strong>):</p>
      <ul>
        <li><strong>друг</strong> (friend) → pronounced <em>[друк]</em> (drook)</li>
        <li><strong>го́род</strong> (city) → pronounced <em>[го́рат]</em> (GO-rat)</li>
        <li><strong>хлеб</strong> (bread) → pronounced <em>[хлеп]</em> (khlyep)</li>
      </ul>
    `,
    quiz: [
      { q: "How is «хорошо́» pronounced in natural Russian?", options: ["kho-ro-sho", "kha-ra-SHO", "KHO-ra-sha"], correct: 1, explain: "Unstressed О reduces to А, while final stressed О́ keeps its sound." },
      { q: "How does the final letter sound in «го́род» (city)?", options: ["Like D", "Like T", "Like Z"], correct: 1, explain: "Final voiced Д devoices to Т at the end of a word." }
    ]
  },
  {
    id: 3,
    level: "A1",
    module: "Module 1: Alphabet, Reading & First Contacts",
    type: "Seminar",
    title: "Lesson 3: Greetings, Introductions & Etiquette",
    summary: "Formal (Вы) vs. informal (ты) speech and polite everyday phrases.",
    image: "lesson3-etiquette.webp",
    content: `
      <p>Russian distinguishes between informal <strong>ты</strong> (friends, family) and polite/formal <strong>Вы</strong> (strangers, elders, tutors).</p>
      <table class="grammar-table">
        <tr><th>Russian</th><th>Pronunciation</th><th>Meaning</th></tr>
        <tr><td><strong>Здра́вствуйте!</strong></td><td>ZDRAST-vuy-tye</td><td>Hello! (Formal / Polite)</td></tr>
        <tr><td><strong>Приве́т!</strong></td><td>pree-VYET</td><td>Hi! (Informal)</td></tr>
        <tr><td><strong>До́брое у́тро!</strong></td><td>DOB-ra-ye OOT-ra</td><td>Good morning!</td></tr>
        <tr><td><strong>До́брый день!</strong></td><td>DOB-ry dyen</td><td>Good afternoon!</td></tr>
        <tr><td><strong>До́брый ве́чер!</strong></td><td>DOB-ry VYE-cher</td><td>Good evening!</td></tr>
        <tr><td><strong>Спаси́бо!</strong></td><td>spa-SEE-ba</td><td>Thank you!</td></tr>
        <tr><td><strong>Пожа́луйста.</strong></td><td>pa-ZHA-lus-ta</td><td>Please / You're welcome.</td></tr>
        <tr><td><strong>До свида́ния!</strong></td><td>da svee-DA-nee-ya</td><td>Goodbye! (Polite)</td></tr>
      </table>
      <div class="ru-box">
        <p><strong>— Здра́вствуйте! Меня́ зову́т Русла́н. А как вас зову́т?</strong><br>
        <span class="ru-meaning">Hello! My name is Ruslan. And what is your name? (formal)</span></p>
        <p><strong>— О́чень прия́тно! Меня́ зову́т А́нна.</strong><br>
        <span class="ru-meaning">Nice to meet you! My name is Anna.</span></p>
      </div>
    `,
    quiz: [
      { q: "Which greeting should you use when meeting a new adult or tutor?", options: ["Приве́т!", "Здра́вствуйте!", "Пока́!"], correct: 1, explain: "«Здра́вствуйте!» is the standard polite greeting." },
      { q: "How do you say 'My name is...' in Russian?", options: ["Как дела́?", "Меня́ зову́т...", "О́чень прия́тно"], correct: 1, explain: "«Меня́ зову́т...» literally means 'They call me...'." }
    ]
  },
  {
    id: 4,
    level: "A1",
    module: "Module 1: Alphabet, Reading & First Contacts",
    type: "Lecture",
    title: "Lesson 4: Personal Pronouns & Noun Gender",
    summary: "How to identify masculine, feminine, and neuter nouns by their endings.",
    image: "lesson4-gender.webp",
    content: `
      <h2>1. Personal Pronouns</h2>
      <table class="grammar-table">
        <tr><th>Singular</th><th>Plural</th></tr>
        <tr><td><strong>я</strong> — I</td><td><strong>мы</strong> — we</td></tr>
        <tr><td><strong>ты</strong> — you (informal)</td><td><strong>вы</strong> — you (plural / polite)</td></tr>
        <tr><td><strong>он</strong> (he) / <strong>она́</strong> (she) / <strong>оно́</strong> (it)</td><td><strong>они́</strong> — they</td></tr>
      </table>
      <h2>2. Grammatical Gender of Nouns</h2>
      <ul>
        <li><strong>Masculine (он):</strong> Ends in a consonant or <strong>-й</strong> → <em>дом</em> (house), <em>стол</em> (table), <em>чай</em> (tea).</li>
        <li><strong>Feminine (она́):</strong> Ends in <strong>-а</strong> or <strong>-я</strong> → <em>кни́га</em> (book), <em>вода́</em> (water), <em>земля́</em> (earth).</li>
        <li><strong>Neuter (оно́):</strong> Ends in <strong>-о</strong> or <strong>-е</strong> → <em>окно́</em> (window), <em>мо́ре</em> (sea), <em>письмо́</em> (letter).</li>
      </ul>
      <p><em>Note:</em> Nouns ending in <strong>-ь</strong> can be masculine (<em>слова́рь</em> — dictionary) or feminine (<em>тетра́дь</em> — notebook).</p>
    `,
    quiz: [
      { q: "What gender is the word «окно́» (window)?", options: ["Masculine", "Feminine", "Neuter"], correct: 2, explain: "Nouns ending in -о or -е are neuter (оно́)." },
      { q: "What gender is the word «кни́га» (book)?", options: ["Masculine", "Feminine", "Neuter"], correct: 1, explain: "Nouns ending in -а or -я are feminine (она́)." }
    ]
  },
  {
    id: 5,
    level: "A1",
    module: "Module 1: Alphabet, Reading & First Contacts",
    type: "Practice",
    title: "Lesson 5: Who Is It? What Is It?",
    summary: "Animate (кто?) vs. inanimate (что?) nouns and building sentences without 'to be'.",
    image: "lesson5-who-what.webp",
    content: `
      <h2>1. Zero Verb 'To Be' in the Present Tense</h2>
      <p>In Russian, the verb "to be" (am / is / are) is omitted in the present tense:</p>
      <div class="ru-box">
        <div class="ru-word">Э́то дом. &nbsp;|&nbsp; Я студе́нт. &nbsp;|&nbsp; Он врач.</div>
        <div class="ru-meaning">This is a house. | I am a student. | He is a doctor.</div>
      </div>
      <h2>2. Кто э́то? (Who is it?) vs. Что э́то? (What is it?)</h2>
      <ul>
        <li>Use <strong>Кто э́то?</strong> for people and animals: <em>Кто э́то? — Э́то мой друг. Э́то кот.</em></li>
        <li>Use <strong>Что э́то?</strong> for objects and places: <em>Что э́то? — Э́то кни́га и стол.</em></li>
      </ul>
      <p><strong>Location Pointers:</strong> <strong>Тут / здесь</strong> (here), <strong>Там</strong> (there), <strong>Вот</strong> (here is).</p>
    `,
    quiz: [
      { q: "Which question do you ask about a cat (кот)?", options: ["Что э́то?", "Кто э́то?", "Где э́то?"], correct: 1, explain: "Both people and animals are animate in Russian and answer «Кто?»." },
      { q: "How do you say 'This is tea' in Russian?", options: ["Э́то чай.", "Э́то есть чай.", "Кто чай?"], correct: 0, explain: "Russian omits 'is' in the present tense: «Э́то чай»." }
    ]
  },
  {
    id: 6,
    level: "A1",
    module: "Module 1: Alphabet, Reading & First Contacts",
    type: "Test",
    title: "Lesson 6: Module 1 Checkpoint Test",
    summary: "Verify your mastery of reading rules, greetings, pronouns, and gender.",
    image: "lesson6-test.webp",
    content: `<p>Complete this checkpoint test to confirm your foundation before moving to plural forms and verbs.</p>`,
    quiz: [
      { q: "1. What is the gender of «у́тро» (morning)?", options: ["Masculine", "Feminine", "Neuter"], correct: 2, explain: "Ends in -о → Neuter." },
      { q: "2. How is «спаси́бо» stressed?", options: ["СПА-си-бо", "спа-СИ-бо", "спа-си-БО"], correct: 1, explain: "Stress falls on the second syllable: спаси́бо." },
      { q: "3. Which pronoun means 'they'?", options: ["мы", "вы", "они́"], correct: 2, explain: "они́ = they, мы = we, вы = you." },
      { q: "4. Complete: «___ э́то? — Э́то мой па́спорт.»", options: ["Кто", "Что", "Как"], correct: 1, explain: "A passport is an inanimate object → «Что э́то?»." }
    ]
  },
  {
    id: 7,
    level: "A1",
    module: "Module 2: The World Around Us & Daily Actions",
    type: "Lecture",
    title: "Lesson 7: Plural Nouns & Key Exceptions",
    summary: "Forming plurals with -ы / -и and irregular masculine plurals in -а́.",
    image: "lesson7-plurals.webp",
    content: `
      <h2>1. Standard Plural Endings (-ы and -и)</h2>
      <p>Add or replace the ending with <strong>-ы</strong> (after hard consonants) or <strong>-и</strong> (after soft consonants, <strong>-ь, -й</strong>, and after <strong>г, к, х, ж, ч, ш, щ</strong>):</p>
      <ul>
        <li>стол → стол<strong>ы́</strong> (tables), ла́мпа → ла́мп<strong>ы</strong> (lamps)</li>
        <li>кни́га → кни́г<strong>и</strong> (books), слова́рь → словар<strong>и́</strong> (dictionaries)</li>
      </ul>
      <h2>2. Neuter Plurals (-а and -я)</h2>
      <p>Neuter nouns change <strong>-о → -а</strong> and <strong>-е → -я</strong>: <em>окно́ → о́кн<strong>а</strong></em>, <em>мо́ре → мор<strong>я́</strong></em>.</p>
      <h2>3. Essential Irregular Plurals</h2>
      <table class="grammar-table">
        <tr><th>Singular</th><th>Plural</th><th>Meaning</th></tr>
        <tr><td>дом</td><td><strong>дома́</strong></td><td>houses</td></tr>
        <tr><td>го́род</td><td><strong>города́</strong></td><td>cities</td></tr>
        <tr><td>друг</td><td><strong>друзья́</strong></td><td>friends</td></tr>
        <tr><td>челове́к</td><td><strong>лю́ди</strong></td><td>person → people</td></tr>
        <tr><td>ребёнок</td><td><strong>де́ти</strong></td><td>child → children</td></tr>
      </table>
    `,
    quiz: [
      { q: "What is the plural of «кни́га» (book)?", options: ["кни́гы", "кни́ги", "кни́га"], correct: 1, explain: "After г, к, х, ж, ч, ш, щ we write И instead of Ы: кни́ги." },
      { q: "What is the plural of «го́род» (city)?", options: ["го́роды", "города́", "городи́"], correct: 1, explain: "«Го́род» takes the irregular stressed ending -а́: города́." }
    ]
  },
  {
    id: 8,
    level: "A1",
    module: "Module 2: The World Around Us & Daily Actions",
    type: "Lecture",
    title: "Lesson 8: Possessive Pronouns & Numbers 0–100",
    summary: "Saying 'my, your, our' by gender and counting from 0 to 100.",
    image: "lesson8-numbers.webp",
    content: `
      <h2>1. Possessive Pronouns</h2>
      <table class="grammar-table">
        <tr><th>Owner</th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
        <tr><td>I (my)</td><td><strong>мой</strong> дом</td><td><strong>моя́</strong> кни́га</td><td><strong>моё</strong> окно́</td><td><strong>мои́</strong> друзья́</td></tr>
        <tr><td>You (your)</td><td><strong>твой</strong></td><td><strong>твоя́</strong></td><td><strong>твоё</strong></td><td><strong>твои́</strong></td></tr>
        <tr><td>We (our)</td><td><strong>наш</strong></td><td><strong>на́ша</strong></td><td><strong>на́ше</strong></td><td><strong>на́ши</strong></td></tr>
        <tr><td>You pl./pol.</td><td><strong>ваш</strong></td><td><strong>ва́ша</strong></td><td><strong>ва́ше</strong></td><td><strong>ва́ши</strong></td></tr>
      </table>
      <p><strong>Good news:</strong> <strong>его́</strong> (his), <strong>её</strong> (her), and <strong>их</strong> (their) NEVER change form!</p>
      <h2>2. Cardinal Numbers 0–100</h2>
      <ul>
        <li><strong>0–10:</strong> 0 ноль, 1 оди́н (одна́/одно́), 2 два (две), 3 три, 4 четы́ре, 5 пять, 6 шесть, 7 семь, 8 во́семь, 9 де́вять, 10 де́сять.</li>
        <li><strong>11–19:</strong> 11 оди́ннадцать, 12 двена́дцать, 13 трина́дцать, 14 четы́рнадцать, 15 пятна́дцать, 16 шестна́дцать, 17 семна́дцать, 18 восемна́дцать, 19 девятна́дцать.</li>
        <li><strong>Tens:</strong> 20 два́дцать, 30 три́дцать, 40 со́рок, 50 пятьдеся́т, 60 шестьдеся́т, 70 се́мьдесят, 80 во́семьдесят, 90 девяно́сто, 100 сто.</li>
      </ul>
    `,
    quiz: [
      { q: "How do you say 'my book' (кни́га — feminine)?", options: ["мой кни́га", "моя́ кни́га", "моё кни́га"], correct: 1, explain: "Since «кни́га» is feminine, we use «моя́»." },
      { q: "Which number is «со́рок»?", options: ["14", "40", "100"], correct: 1, explain: "Со́рок = 40." }
    ]
  },
  {
    id: 9,
    level: "A1",
    module: "Module 2: The World Around Us & Daily Actions",
    type: "Lecture",
    title: "Lesson 9: Present Tense Verbs (1st & 2nd Conjugation)",
    summary: "How Russian verbs change by person in the present tense.",
    image: "lesson9-verbs.webp",
    content: `
      <p>Russian has only <strong>one present tense</strong> (<em>я чита́ю</em> = "I read" / "I am reading"). Most verbs follow one of two patterns:</p>
      <table class="grammar-table">
        <tr><th>Pronoun</th><th>1st Conjugation: чита́ть (to read)</th><th>2nd Conjugation: говори́ть (to speak)</th></tr>
        <tr><td><strong>я</strong></td><td>чита́<strong>ю</strong></td><td>говор<strong>ю́</strong></td></tr>
        <tr><td><strong>ты</strong></td><td>чита́<strong>ешь</strong></td><td>говор<strong>и́шь</strong></td></tr>
        <tr><td><strong>он / она́</strong></td><td>чита́<strong>ет</strong></td><td>говор<strong>и́т</strong></td></tr>
        <tr><td><strong>мы</strong></td><td>чита́<strong>ем</strong></td><td>говор<strong>и́м</strong></td></tr>
        <tr><td><strong>вы</strong></td><td>чита́<strong>ете</strong></td><td>говор<strong>и́те</strong></td></tr>
        <tr><td><strong>они́</strong></td><td>чита́<strong>ют</strong></td><td>говор<strong>я́т</strong></td></tr>
      </table>
      <p><strong>Other common 1st Conjugation verbs:</strong> рабо́тать (to work), знать (to know), понима́ть (to understand), де́лать (to do/make).</p>
    `,
    quiz: [
      { q: "Complete: «Мы ___ по-ру́сски.» (говори́ть)", options: ["говори́м", "говори́те", "говоря́т"], correct: 0, explain: "For «мы», 2nd conjugation verbs end in -им: говори́м." },
      { q: "Complete: «Она́ ___ в о́фисе.» (рабо́тать)", options: ["рабо́таю", "рабо́тает", "рабо́тают"], correct: 1, explain: "For «он/она́», 1st conjugation verbs end in -ет: рабо́тает." }
    ]
  },
  {
    id: 10,
    level: "A1",
    module: "Module 2: The World Around Us & Daily Actions",
    type: "Seminar",
    title: "Lesson 10: Family, Professions & Nationalities",
    summary: "Introducing your family and talking about work and languages.",
    image: "lesson10-family.webp",
    content: `
      <h2>Family Vocabulary</h2>
      <p><strong>семья́</strong> (family), <strong>ма́ма / мать</strong> (mother), <strong>па́па / оте́ц</strong> (father), <strong>роди́тели</strong> (parents), <strong>брат</strong> (brother), <strong>сестра́</strong> (sister), <strong>муж</strong> (husband), <strong>жена́</strong> (wife), <strong>сын</strong> (son), <strong>дочь</strong> (daughter).</p>
      <h2>Reading Sample: About Myself</h2>
      <div class="ru-box">
        <p><strong>Приве́т! Меня́ зову́т Марк. Я из Ло́ндона, я англича́нин. Я программи́ст и рабо́таю до́ма. Э́то моя́ семья́: моя́ жена́ Э́мма и наш сын Ле́о. Э́мма врач. Мы изуча́ем ру́сский язы́к и уже́ немно́го говори́м по-ру́сски!</strong></p>
        <div class="ru-meaning">Hi! My name is Mark. I am from London, I am English. I am a programmer and I work from home. This is my family: my wife Emma and our son Leo. Emma is a doctor. We are studying the Russian language and already speak a little Russian!</div>
      </div>
      <p><em>Tip:</em> Notice the difference between <strong>ру́сский язы́к</strong> (Russian language — noun phrase) and <strong>говори́ть по-ру́сски</strong> (to speak Russian — adverb).</p>
    `,
    quiz: [
      { q: "Which phrase means 'to speak Russian'?", options: ["говори́ть ру́сский", "говори́ть по-ру́сски", "изуча́ть по-ру́сски"], correct: 1, explain: "With «говори́ть», «чита́ть», «понима́ть» we use «по-ру́сски»." }
    ]
  },
  {
    id: 11,
    level: "A1",
    module: "Module 2: The World Around Us & Daily Actions",
    type: "Practice",
    title: "Lesson 11: My Daily Routine & Days of the Week",
    summary: "Days of the week, parts of the day, and describing your daily schedule.",
    image: "lesson11-routine.webp",
    content: `
      <h2>1. Days of the Week (Дни неде́ли)</h2>
      <p>In Russian, days of the week are not capitalized. To say "on Monday", use <strong>в + Accusative</strong>:</p>
      <ul>
        <li><strong>понеде́льник</strong> (Monday) → в понеде́льник</li>
        <li><strong>вто́рник</strong> (Tuesday) → во вто́рник</li>
        <li><strong>среда́</strong> (Wednesday) → в сре́ду</li>
        <li><strong>четве́рг</strong> (Thursday) → в четве́рг</li>
        <li><strong>пя́тница</strong> (Friday) → в пя́тницу</li>
        <li><strong>суббо́та</strong> (Saturday) → в суббо́ту</li>
        <li><strong>воскресе́нье</strong> (Sunday) → в воскресе́нье</li>
      </ul>
      <h2>2. Parts of the Day (When?)</h2>
      <div class="ru-box">
        <div class="ru-word">у́тром (in the morning) &nbsp;|&nbsp; днём (in the afternoon) &nbsp;|&nbsp; ве́чером (in the evening) &nbsp;|&nbsp; но́чью (at night)</div>
        <div class="ru-meaning">Example: <strong>У́тром я пью ко́фе, а ве́чером я чита́ю кни́гу.</strong> (In the morning I drink coffee, and in the evening I read a book.)</div>
      </div>
    `,
    quiz: [
      { q: "How do you say 'in the evening' in Russian?", options: ["ве́чер", "ве́чером", "в ве́чер"], correct: 1, explain: "Parts of the day take the Instrumental form without a preposition: у́тром, днём, ве́чером, но́чью." }
    ]
  },
  {
    id: 12,
    level: "A1",
    module: "Module 2: The World Around Us & Daily Actions",
    type: "Test",
    title: "Lesson 12: Module 2 Checkpoint Test",
    summary: "Check your knowledge of plurals, possessives, numbers, and present tense verbs.",
    image: "lesson12-test.webp",
    content: `<p>Review everything from Module 2 before moving on to adjectives and Russian cases.</p>`,
    quiz: [
      { q: "1. Choose the right possessive: «___ окно́» (our window)", options: ["наш", "на́ша", "на́ше"], correct: 2, explain: "«Окно́» is neuter → «на́ше окно́»." },
      { q: "2. Complete: «Они́ хорошо́ ___ по-ру́сски.» (понима́ть)", options: ["понима́ет", "понима́ем", "понима́ют"], correct: 2, explain: "1st conjugation for «они́» → понима́ют." },
      { q: "3. What is the plural of «челове́к» (person)?", options: ["челове́ки", "лю́ди", "де́ти"], correct: 1, explain: "Челове́к → лю́ди (irregular plural)." }
    ]
  },
  {
    id: 13,
    level: "A1",
    module: "Module 3: City Life, Shopping & First Cases",
    type: "Lecture",
    title: "Lesson 13: Adjectives & Colors",
    summary: "Describing objects and people with gender/number agreement.",
    image: "lesson13-adjectives.webp",
    content: `
      <p>Russian adjectives always agree in <strong>gender</strong> and <strong>number</strong> with the noun they describe:</p>
      <table class="grammar-table">
        <tr><th>Gender / Number</th><th>Ending</th><th>Example ("new")</th></tr>
        <tr><td>Masculine (како́й?)</td><td><strong>-ый / -ий / -о́й</strong></td><td>но́в<strong>ый</strong> дом, большо́й го́род</td></tr>
        <tr><td>Feminine (кака́я?)</td><td><strong>-ая / -яя</strong></td><td>но́в<strong>ая</strong> маши́на, си́н<strong>яя</strong> ру́чка</td></tr>
        <tr><td>Neuter (како́е?)</td><td><strong>-ое / -ее</strong></td><td>но́в<strong>ое</strong> пальто́, хоро́ш<strong>ее</strong> у́тро</td></tr>
        <tr><td>Plural (каки́е?)</td><td><strong>-ые / -ие</strong></td><td>но́в<strong>ые</strong> кни́ги, ру́сск<strong>ие</strong> слова́</td></tr>
      </table>
      <h2>Essential Colors</h2>
      <p><strong>бе́лый</strong> (white), <strong>чёрный</strong> (black), <strong>кра́сный</strong> (red), <strong>си́ний</strong> (dark blue), <strong>голубо́й</strong> (light blue), <strong>зелёный</strong> (green), <strong>жёлтый</strong> (yellow), <strong>кори́чневый</strong> (brown).</p>
    `,
    quiz: [
      { q: "How do you say 'red book' (кни́га — feminine)?", options: ["кра́сный кни́га", "кра́сная кни́га", "кра́сное кни́га"], correct: 1, explain: "Feminine nouns require the -ая ending: кра́сная кни́га." }
    ]
  },
  {
    id: 14,
    level: "A1",
    module: "Module 3: City Life, Shopping & First Cases",
    type: "Lecture",
    title: "Lesson 14: The Prepositional Case (Где? О чём?)",
    summary: "Expressing location with в and на and talking about topics.",
    image: "lesson14-prepositional.webp",
    content: `
      <p>The <strong>Prepositional Case (Предло́жный паде́ж)</strong> is used with prepositions <strong>в</strong> (in/at) and <strong>на</strong> (on/at) to answer <strong>Где? (Where?)</strong>, and with <strong>о / об</strong> (about).</p>
      <h2>Standard Ending: -Е</h2>
      <ul>
        <li>Москва́ → в Москв<strong>е́</strong> (in Moscow)</li>
        <li>стол → на стол<strong>е́</strong> (on the table)</li>
        <li>о́фис → в о́фис<strong>е</strong> (in the office)</li>
        <li>мо́ре → на мо́р<strong>е</strong> (at the sea)</li>
      </ul>
      <p><strong>Special Endings:</strong> Nouns ending in <strong>-ия, -ий, -ие</strong> take <strong>-ии</strong>: <em>Росси́я → в Росси́<strong>и</strong></em>, <em>зда́ние → в зда́н<strong>ии</strong></em>.</p>
    `,
    quiz: [
      { q: "Complete: «Я живу́ в ___ .» (Ло́ндон)", options: ["Ло́ндон", "Ло́ндоне", "Ло́ндона"], correct: 1, explain: "Standard Prepositional ending is -е: в Ло́ндоне." },
      { q: "How do you say 'in Russia' (Росси́я)?", options: ["в Росси́е", "в Росси́и", "на Росси́и"], correct: 1, explain: "Nouns ending in -ия change to -ии in the Prepositional case: в Росси́и." }
    ]
  },

    {
    id: 15,
    level: "A1",
    module: "Module 3: City Life, Shopping & First Cases",
    type: "Lecture",
    title: "Lesson 15: The Accusative Case (Кого? Что?)",
    summary: "Direct objects in everyday sentences (reading a book, loving coffee).",
    image: "lesson15-accusative.webp",
    content: `
      <p>The <strong>Accusative Case (Вини́тельный паде́ж)</strong> marks the direct object of an action (after verbs like <em>чита́ть, люби́ть, знать, покупа́ть, ви́деть</em>).</p>
      <table class="grammar-table">
        <tr><th>Noun Type</th><th>Rule</th><th>Example</th></tr>
        <tr><td>Feminine (-а / -я)</td><td><strong>-а → -у</strong>, <strong>-я → -ю</strong></td><td>кни́га → Я чита́ю кни́г<strong>у</strong>.<br>ма́ма → Я люблю́ ма́м<strong>у</strong>.</td></tr>
        <tr><td>Masculine Inanimate & Neuter</td><td><strong>No change!</strong></td><td>ко́фе → Я пью ко́фе.<br>письмо́ → Я пишу́ письмо́.</td></tr>
        <tr><td>Masculine Animate (people/animals)</td><td><strong>-а / -я</strong> (like Genitive)</td><td>брат → Я зна́ю бра́т<strong>а</strong>.<br>кот → Я ви́жу кот<strong>а́</strong>.</td></tr>
      </table>
    `,
    quiz: [
      { q: "Complete: «У́тром я чита́ю ___ .» (газе́та — newspaper)", options: ["газе́та", "газе́ту", "газе́те"], correct: 1, explain: "Feminine -а changes to -у for direct objects in the Accusative: газе́ту." }
    ]
  },
  {
    id: 16,
    level: "A1",
    module: "Module 3: City Life, Shopping & First Cases",
    type: "Lecture",
    title: "Lesson 16: Past & Future Tense Basics",
    summary: "Forming the past tense with -л- and the compound future with бу́ду.",
    image: "lesson16-tenses.webp",
    content: `
      <h2>1. The Past Tense (Very Easy!)</h2>
      <p>Drop <strong>-ть</strong> from the infinitive and add <strong>-л</strong> (masculine), <strong>-ла</strong> (feminine), <strong>-ло</strong> (neuter), or <strong>-ли</strong> (plural):</p>
      <div class="ru-box">
        <div class="ru-word">чита́ть → Он чита́л. &nbsp;|&nbsp; Она́ чита́ла. &nbsp;|&nbsp; Они́ чита́ли.</div>
        <div class="ru-meaning">He read / was reading. | She read. | They read.</div>
      </div>
      <h2>2. Compound Future Tense (бу́ду + Infinitive)</h2>
      <p>Conjugate <strong>быть</strong> (бу́ду, бу́дешь, бу́дет, бу́дем, бу́дете, бу́дут) + any imperfective infinitive:</p>
      <ul>
        <li><strong>За́втра я бу́ду рабо́тать.</strong> — Tomorrow I will work.</li>
        <li><strong>Мы бу́дем изуча́ть ру́сский язы́к.</strong> — We will study Russian.</li>
      </ul>
    `,
    quiz: [
      { q: "Complete: «Вчера́ А́нна ___ в теа́тре.» (быть)", options: ["был", "была́", "бы́ли"], correct: 1, explain: "Past tense agrees with gender: Anna (feminine) → была́." }
    ]
  },
  {
    id: 17,
    level: "A1",
    module: "Module 3: City Life, Shopping & First Cases",
    type: "Seminar",
    title: "Lesson 17: At the Café & Grocery Store",
    summary: "Ordering food politely, menu vocabulary, and asking prices.",
    image: "lesson17-cafe.webp",
    content: `
      <h2>Key Food & Drink Words</h2>
      <p><strong>вода́</strong> (water), <strong>чай</strong> (tea), <strong>ко́фе</strong> (coffee), <strong>сок</strong> (juice), <strong>хлеб</strong> (bread), <strong>сыр</strong> (cheese), <strong>суп</strong> (soup), <strong>сала́т</strong> (salad), <strong>ры́ба</strong> (fish), <strong>мя́со</strong> (meat), <strong>я́блоко</strong> (apple).</p>
      <h2>Dialogue: Ordering in a Café</h2>
      <div class="ru-box">
        <p><strong>— Здра́вствуйте! Да́йте, пожа́луйста, зелёный чай, сала́т и ры́бу.</strong><br>
        <span class="ru-meaning">Hello! Please give me green tea, a salad, and fish. (Accusative: ры́ба → ры́бу!)</span></p>
        <p><strong>— Хорошо́. Что-нибудь ещё?</strong><br>
        <span class="ru-meaning">Certainly. Anything else?</span></p>
        <p><strong>— Нет, спаси́бо. Ско́лько э́то сто́ит?</strong><br>
        <span class="ru-meaning">No, thank you. How much does it cost?</span></p>
      </div>
    `,
    quiz: [
      { q: "How do you ask 'How much does it cost?' in Russian?", options: ["Что э́то?", "Ско́лько э́то сто́ит?", "Где меню́?"], correct: 1, explain: "«Ско́лько э́то сто́ит?» is the standard phrase to ask for a price." }
    ]
  },
  {
    id: 18,
    level: "A1",
    module: "Module 3: City Life, Shopping & First Cases",
    type: "Test",
    title: "Lesson 18: Final Level A1 Assessment",
    summary: "Comprehensive Level A1 exam covering all modules from alphabet to cases.",
    image: "lesson18-a1-exam.webp",
    content: `<p>You have reached the end of Level A1! Complete this final check before advancing to Level A2.</p>`,
    quiz: [
      { q: "1. Complete: «Моя́ сестра́ живёт в ___ .» (Пари́ж)", options: ["Пари́ж", "Пари́же", "Пари́жу"], correct: 1, explain: "Prepositional case for location: в Пари́же." },
      { q: "2. Complete: «Я люблю́ ___ му́зыку.» (класси́ческий)", options: ["класси́ческая", "класси́ческую", "класси́ческое"], correct: 1, explain: "Feminine Accusative ending for adjectives is -ую: класси́ческую му́зыку." },
      { q: "3. Complete: «За́втра мы ___ отдыха́ть.»", options: ["бу́ду", "бу́дем", "бы́ли"], correct: 1, explain: "Future tense for «мы»: бу́дем отдыха́ть." }
    ]
  }
];
