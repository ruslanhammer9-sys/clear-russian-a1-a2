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

      <h2>3. Unique Cyrillic Letters & The 10-Vowel System</h2>
      <p>Russian vowels come in <strong>5 hard/soft pairs</strong>. Hard vowels keep the preceding consonant firm, while soft vowels palatalize (soften) it:</p>
      <table class="grammar-table">
        <tr><th>Hard Series</th><td><strong>А</strong> (a)</td><td><strong>О</strong> (o)</td><td><strong>У</strong> (oo)</td><td><strong>Э</strong> (e)</td><td><strong>Ы</strong> (y)</td></tr>
        <tr><th>Soft Series</th><td><strong>Я</strong> (ya)</td><td><strong>Ё</strong> (yo)</td><td><strong>Ю</strong> (yu)</td><td><strong>Е</strong> (ye)</td><td><strong>И</strong> (ee)</td></tr>
      </table>
      <ul>
        <li><strong>Consonants:</strong> <strong>Б б</strong> (B), <strong>Г г</strong> (G), <strong>Д д</strong> (D), <strong>Ж ж</strong> (ZH as in <em>measure</em>), <strong>З з</strong> (Z), <strong>Й й</strong> (short Y as in <em>boy</em>), <strong>Л л</strong> (L), <strong>П п</strong> (P), <strong>Ф ф</strong> (F), <strong>Ц ц</strong> (TS as in <em>cats</em>), <strong>Ч ч</strong> (CH as in <em>chair</em>), <strong>Ш ш</strong> (SH), <strong>Щ щ</strong> (soft SHCH).</li>
      </ul>

      <h2>4. Pronunciation Mastery: «Ы» vs «И» (Tutor's Lifehack)</h2>
      <p>Most learners confuse <strong>И</strong> (<em>ee</em> as in <em>see</em>) and <strong>Ы</strong>, turning Russian words like <strong>блины́</strong> (pancakes) into <em>«blini»</em> or <strong>макаро́ны</strong> (pasta) into <em>«macaroni»</em>. In Russian, confusing these two sounds changes the actual meaning of words!</p>
      <div class="ru-box">
        <div class="ru-word">How to Pronounce «Ы» Physically:</div>
        <div class="ru-meaning">
          1. Touch the tip of your tongue lightly with a clean finger or pencil and push it slightly back into your mouth.<br>
          2. Keep your lips in a wide smile and try to say English <em>«ee»</em>. Because your tongue is pulled back, your mouth will naturally produce a deep, authentic Russian <strong>[ы]</strong>!
        </div>
      </div>
      <table class="grammar-table">
        <tr><th>With «Ы» (Hard Consonant)</th><th>With «И» (Soft Consonant)</th></tr>
        <tr><td><strong>мы́ло</strong> (my-lo — soap)</td><td><strong>ми́ло</strong> (mee-lo — cute / sweet)</td></tr>
        <tr><td><strong>быть</strong> (byt' — to be)</td><td><strong>бить</strong> (beet' — to hit / beat)</td></tr>
        <tr><td><strong>сын</strong> (syn — son)</td><td><strong>си́ний</strong> (see-neey — blue)</td></tr>
        <tr><td><strong>блины́</strong> (bly-ny — pancakes)</td><td><strong>макаро́ны</strong> (ma-ka-ro-ny — pasta)</td></tr>
      </table>

      <h2>5. Core Spelling Rule: The 7-Letter Rule & Silent Signs (Ь, Ъ)</h2>
      <p><strong>The 7-Letter Spelling Rule:</strong> After the consonants <strong>Г, К, Х, Ж, Ч, Ш, Щ</strong>, you must <strong>NEVER write «Ы»</strong> — always write <strong>«И»</strong> instead (e.g., <strong>кни́ги</strong> — books, <strong>ножи́</strong> — knives).</p>
      <p><strong>Silent Signs:</strong> The <strong>Soft Sign (Ь)</strong> softens the consonant before it (<strong>мать</strong> — mother, <strong>день</strong> — day), while the <strong>Hard Sign (Ъ)</strong> creates a tiny pause separating a hard consonant from a soft vowel (<strong>объе́кт</strong> — object).</p>
    `,
    quiz: [
      { q: "How is the Cyrillic word «НЕТ» pronounced?", options: ["Net (as in internet)", "Nyet (like 'no')", "Vet"], correct: 1, explain: "Н sounds like N, and Е sounds like YE, giving 'nyet'." },
      { q: "Which letter makes the preceding consonant soft?", options: ["Ъ (Hard sign)", "Ь (Soft sign)", "Ы"], correct: 1, explain: "Ь (мя́гкий знак) softens the consonant before it." },
      { q: "According to the 7-Letter Spelling Rule, which letter must follow Г, К, Х, Ж, Ч, Ш, Щ?", options: ["Ы (e.g., книгы)", "И (e.g., книги)", "Ъ"], correct: 1, explain: "After Г, К, Х, Ж, Ч, Ш, Щ, Russian spelling always uses И instead of Ы." }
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
      <p>Every Russian word of two or more syllables has one stressed syllable, marked in this course with an accent (<strong>а́, о́, у́...</strong>). Unlike French or Polish, Russian word stress is <strong>free and mobile</strong> — it can fall on any syllable and shift when the word changes form.</p>

      <h2>1. Why Stress Changes Meaning (Minimal Pairs)</h2>
      <p>Misplacing the stress in Russian can completely change the meaning of a word:</p>
      <table class="grammar-table">
        <tr><th>Stress Pattern A</th><th>Stress Pattern B</th></tr>
        <tr><td><strong>за́мок</strong> (ZA-mok) — castle</td><td><strong>замо́к</strong> (za-MOK) — lock</td></tr>
        <tr><td><strong>му́ка</strong> (MOO-ka) — torment / agony</td><td><strong>мука́</strong> (moo-KA) — flour</td></tr>
        <tr><td><strong>у́же</strong> (OO-zhe) — narrower</td><td><strong>уже́</strong> (oo-ZHE) — already</td></tr>
        <tr><td><strong>пла́чу</strong> (PLA-choo) — I am crying</td><td><strong>плачу́</strong> (pla-CHOO) — I am paying</td></tr>
      </table>

      <h2>2. Vowel Reduction: Unstressed «О → А» and «Е / Я → И»</h2>
      <p>Russian vowels are pronounced clearly <strong>only when stressed</strong>. Unstressed vowels weaken (reduce) in two main ways:</p>
      <ul>
        <li><strong>Unstressed О sounds like a short А:</strong> <strong>молоко́</strong> → <em>[малако́]</em> (ma-la-KO — milk), <strong>вода́</strong> → <em>[вада́]</em> (va-DA — water).</li>
        <li><strong>Unstressed Е and Я sound like a short И (after soft consonants):</strong> <strong>сестра́</strong> → <em>[систра́]</em> (sees-TRA — sister), <strong>девя́тый</strong> → <em>[дивя́тый]</em> (dee-VYA-tyy — ninth), <strong>язы́к</strong> → <em>[йизы́к]</em> (yee-ZYK — language).</li>
      </ul>
      <div class="ru-box">
        <div class="ru-word">Special Rule for «Ё»: Always Stressed!</div>
        <div class="ru-meaning">The letter <strong>Ё ё</strong> is <strong>always stressed</strong> in every Russian word (e.g., <strong>всё</strong> — everything, <strong>ещё</strong> — still/more). Note: in everyday Russian books and signs, the two dots above <strong>ё</strong> are often omitted and written as <strong>е</strong>, though it is still pronounced <em>[yo]</em>!</div>
      </div>

      <h2>3. Consonant Assimilation: Devoicing & Voicing</h2>
      <p>Russian pairs 6 voiced consonants (<strong>Б, В, Г, Д, Ж, З</strong>) with 6 voiceless counterparts (<strong>П, Ф, К, Т, Ш, С</strong>). They change their sound in two positions:</p>
      <ul>
        <li><strong>At the end of a word (Final Devoicing):</strong> voiced consonants become voiceless:<br>
        <strong>друг</strong> → <em>[друк]</em> (friend), <strong>го́род</strong> → <em>[го́рат]</em> (city), <strong>хлеб</strong> → <em>[хлеп]</em> (bread).</li>
        <li><strong>Before another consonant (Assimilation):</strong> a voiced consonant before a voiceless one becomes voiceless (<strong>авто́бус</strong> → <em>[афто́бус]</em> — bus, <strong>ло́жка</strong> → <em>[ло́шка]</em> — spoon), while a voiceless consonant before a voiced one becomes voiced (<strong>сде́лать</strong> → <em>[зд’э́лать]</em> — to do).</li>
      </ul>

      <h2>4. Core Spelling Rule: How to Verify Unstressed Letters</h2>
      <p>Russian spelling is <strong>morphological</strong> — words keep their root spelling even when pronunciation changes. To check whether to write <strong>О</strong> or <strong>А</strong>, or <strong>Б</strong> or <strong>П</strong>, change the word so that the unclear letter becomes stressed or stands before a vowel:</p>
      <table class="grammar-table">
        <tr><th>Heard Sound</th><th>Correct Spelling</th><th>Verification Word</th></tr>
        <tr><td><em>[вада́]</em></td><td>в<strong>о</strong>да́ (water)</td><td>в<strong>о́</strong>ды (waters — stressed О!)</td></tr>
        <tr><td><em>[систра́]</em></td><td>с<strong>е</strong>стра́ (sister)</td><td>с<strong>ё</strong>стры (sisters — stressed Ё!)</td></tr>
        <tr><td><em>[хлеп]</em></td><td>хле<strong>б</strong> (bread)</td><td>хле<strong>ба́</strong> (loaves — Б before vowel!)</td></tr>
        <tr><td><em>[го́рат]</em></td><td>го́ро<strong>д</strong> (city)</td><td>горо<strong>да́</strong> (cities — Д before vowel!)</td></tr>
      </table>
    `,
    quiz: [
      { q: "How is «хорошо́» pronounced in natural Russian?", options: ["kho-ro-sho", "kha-ra-SHO", "KHO-ra-sha"], correct: 1, explain: "Unstressed О reduces to А, while final stressed О́ keeps its sound." },
      { q: "How does the final letter sound in «го́род» (city)?", options: ["Like D", "Like T", "Like Z"], correct: 1, explain: "Final voiced Д devoices to Т at the end of a word." },
      { q: "How is the unstressed «Е» pronounced in «сестра́» (sister)?", options: ["Like a clear E (se-stra)", "Like a short И (sees-TRA)", "Like O"], correct: 1, explain: "Unstressed Е after a soft consonant reduces to a short И sound." },
      { q: "Which Russian vowel is ALWAYS stressed in every word?", options: ["Э", "Ё", "Ы"], correct: 1, explain: "The letter Ё is always stressed in Russian words." }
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
     <p>Russian social etiquette revolves around a fundamental grammatical and cultural distinction between informal <strong>ты</strong> (singular <em>you</em> — used with friends, children, and close family) and polite/formal <strong>Вы</strong> (used with strangers, elders, teachers, and in professional settings).</p>

      <h2>1. Essential Greetings & Time-of-Day Grammar</h2>
      <p>Notice how the adjective <strong>до́брый</strong> (good/kind) changes its ending to match the grammatical gender of the time of day:</p>
      <table class="grammar-table">
        <tr><th>Russian</th><th>Pronunciation</th><th>Meaning & Grammar Note</th></tr>
        <tr><td><strong>Здра́вствуйте!</strong></td><td>ZDRAST-vuy-tye</td><td>Hello! (Formal / Plural — literally <em>"Be healthy!"</em>)</td></tr>
        <tr><td><strong>Приве́т!</strong></td><td>pree-VYET</td><td>Hi! (Informal — use only with friends & peers)</td></tr>
        <tr><td><strong>До́бр<u>ое</u> у́тро!</strong></td><td>DOB-ra-ye OOT-ra</td><td>Good morning! (<strong>у́тро</strong> is neuter → ending <strong>-ое</strong>)</td></tr>
        <tr><td><strong>До́бр<u>ый</u> день!</strong></td><td>DOB-ry dyen'</td><td>Good afternoon! (<strong>день</strong> is masculine → ending <strong>-ый</strong>)</td></tr>
        <tr><td><strong>До́бр<u>ый</u> ве́чер!</strong></td><td>DOB-ry VYE-cher</td><td>Good evening! (<strong>ве́чер</strong> is masculine → ending <strong>-ый</strong>)</td></tr>
        <tr><td><strong>Споко́йной но́чи!</strong></td><td>spa-KOY-nay NO-chee</td><td>Good night! (Said before going to sleep)</td></tr>
        <tr><td><strong>Спаси́бо!</strong></td><td>spa-SEE-ba</td><td>Thank you! (From <em>Спаси́ Бог</em> — "God save you")</td></tr>
        <tr><td><strong>Пожа́луйста.</strong></td><td>pa-ZHA-lus-ta</td><td>Please / You're welcome.</td></tr>
        <tr><td><strong>До свида́ния!</strong></td><td>da svee-DA-nee-ya</td><td>Goodbye! (Polite — literally <em>"Until our next meeting"</em>)</td></tr>
        <tr><td><strong>Пока́!</strong></td><td>pa-KA</td><td>Bye! (Informal — for friends)</td></tr>
      </table>

      <h2>2. Spelling & Silent Consonants Rule</h2>
      <p>Russian spelling preserves historical root letters even when consonant clusters simplify in speech:</p>
      <ul>
        <li><strong>Здра́<u>в</u>ствуйте:</strong> The first <strong>В</strong> comes from the root <em>здра́вие</em> (health), but it is <strong>completely silent</strong> in pronunciation: <em>[здра́ствуйт’э]</em>. Never skip it when writing!</li>
        <li><strong>Пожа́лу<u>й</u>ста:</strong> In natural speech, the <strong>Й</strong> is softly absorbed: <em>[пажа́луста]</em>.</li>
        <li><strong>«Вы» vs «вы» Capitalization Rule:</strong> When addressing <strong>one person</strong> politely in letters, emails, or messages, <strong>Вы / Вас / Вам</strong> is capitalized. When addressing <strong>two or more people</strong> (plural), lowercase <strong>вы</strong> is used.</li>
      </ul>

      <h2>3. Grammar of Introductions: No «To Be» & «Меня́ зову́т...»</h2>
      <p>In the present tense, Russian omits the verb <em>"to be"</em> (am / is / are). Simply combine the pronoun and your name or profession: <strong>Я Русла́н</strong> (<em>I [am] Ruslan</em>), <strong>Э́то А́нна</strong> (<em>This [is] Anna</em>).</p>
      <p>To ask and state names, Russian uses the structure <strong>[Accusative Pronoun] + зову́т + [Name]</strong> (literally: <em>"[They] call me..."</em>):</p>
      <table class="grammar-table">
        <tr><th>Russian Phrase</th><th>Pronunciation</th><th>Meaning</th></tr>
        <tr><td><strong>Как <u>вас</u> зову́т?</strong></td><td>kak vas za-VOOT</td><td>What is your name? (Formal / Plural)</td></tr>
        <tr><td><strong>Как <u>тебя́</u> зову́т?</strong></td><td>kak tee-BYA za-VOOT</td><td>What is your name? (Informal)</td></tr>
        <tr><td><strong><u>Меня́</u> зову́т Русла́н.</strong></td><td>mee-NYA za-VOOT Roos-LAN</td><td>My name is Ruslan.</td></tr>
        <tr><td><strong><u>Его́</u> зову́т Ива́н.</strong></td><td>yee-VO za-VOOT ee-VAN</td><td>His name is Ivan. (Note: <strong>г</strong> sounds like <strong>в</strong>!)</td></tr>
        <tr><td><strong><u>Её</u> зову́т А́нна.</strong></td><td>yee-YO za-VOOT AN-na</td><td>Her name is Anna.</td></tr>
      </table>

      <h2>4. Cultural Tip: How to Answer «Как дела́?»</h2>
      <div class="ru-box">
        <p><strong>— Здра́вствуйте! Меня́ зову́т Русла́н. А как вас зову́т?</strong><br>
        <span class="ru-meaning">Hello! My name is Ruslan. And what is your name? (formal)</span></p>
        <p><strong>— О́чень прия́тно! Меня́ зову́т А́нна. Как у вас дела́?</strong><br>
        <span class="ru-meaning">Nice to meet you! My name is Anna. How are you doing?</span></p>
        <p><strong>— Спаси́бо, хорошо́! А у вас?</strong><br>
        <span class="ru-meaning">Thank you, well! And you?</span></p>
      </div>
      <p><strong>Tutor's Cultural Note:</strong> Unlike English <em>"How are you?"</em>, Russian <strong>Как дела́?</strong> (<em>How are things?</em>) is a genuine question, not just a passing greeting. Common natural replies are <strong>Хорошо́</strong> (Good), <strong>Норма́льно</strong> (Fine / Okay), or <strong>Отли́чно!</strong> (Great!).</p>
    `,
    quiz: [
      { q: "Which greeting should you use when meeting a new adult or tutor?", options: ["Приве́т!", "Здра́вствуйте!", "Пока́!"], correct: 1, explain: "«Здра́вствуйте!» is the standard polite greeting." },
      { q: "How do you say 'My name is...' in Russian?", options: ["Как дела́?", "Меня́ зову́т...", "О́чень прия́тно"], correct: 1, explain: "«Меня́ зову́т...» literally means 'They call me...'." },
      { q: "Why does «До́брое у́тро» end in -ое while «До́брый день» ends in -ый?", options: ["У́тро is neuter, while день is masculine", "У́тро is plural, while день is singular", "It depends on formal vs informal speech"], correct: 0, explain: "Adjectives agree in gender with the noun: у́тро (neuter) takes -ое, день (masculine) takes -ый." },
      { q: "Which letter is silent when pronouncing «Здра́вствуйте»?", options: ["З", "The first В", "Т"], correct: 1, explain: "The first В is written for historical spelling (здра́вие), but pronounced [здра́ствуйт’э]." }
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
       <p>Every Russian noun belongs to one of three grammatical genders: <strong>masculine</strong>, <strong>feminine</strong>, or <strong>neuter</strong>. Unlike English, grammatical gender applies to <strong>all nouns</strong> — including inanimate objects and abstract ideas — and determines the endings of adjectives, pronouns, and past-tense verbs.</p>

      <h2>1. Personal Pronouns & Replacing Nouns</h2>
      <table class="grammar-table">
        <tr><th>Singular</th><th>Plural</th></tr>
        <tr><td><strong>я</strong> — I</td><td><strong>мы</strong> — we</td></tr>
        <tr><td><strong>ты</strong> — you (informal singular)</td><td><strong>вы</strong> — you (plural / polite singular)</td></tr>
        <tr><td><strong>он</strong> (he / it masc.)<br><strong>она́</strong> (she / it fem.)<br><strong>оно́</strong> (it neut.)</td><td><strong>они́</strong> — they (all genders)</td></tr>
      </table>
      <div class="ru-box">
        <div class="ru-word">Important Difference from English «It»:</div>
        <div class="ru-meaning">In English, every object is <em>"it"</em>. In Russian, you must match the noun's gender:<br>
        • Где стол? — Вот <strong>он</strong>. (Where is the table? — Here <em>he [it]</em> is.)<br>
        • Где кни́га? — Вот <strong>она́</strong>. (Where is the book? — Here <em>she [it]</em> is.)<br>
        • Где окно́? — Вот <strong>оно́</strong>. (Where is the window? — Here <em>it</em> is.)</div>
      </div>

      <h2>2. How to Identify Noun Gender by Ending</h2>
      <table class="grammar-table">
        <tr><th>Gender</th><th>Typical Endings</th><th>Examples</th></tr>
        <tr><td><strong>Masculine (он)</strong></td><td>Hard consonant or <strong>-й</strong></td><td><strong>дом</strong> (house), <strong>стол</strong> (table), <strong>чай</strong> (tea), <strong>музе́й</strong> (museum)</td></tr>
        <tr><td><strong>Feminine (она́)</strong></td><td><strong>-а</strong> or <strong>-я</strong></td><td><strong>кни́га</strong> (book), <strong>вода́</strong> (water), <strong>земля́</strong> (earth), <strong>семья́</strong> (family)</td></tr>
        <tr><td><strong>Neuter (оно́)</strong></td><td><strong>-о</strong>, <strong>-е</strong>, or <strong>-ё</strong></td><td><strong>окно́</strong> (window), <strong>мо́ре</strong> (sea), <strong>письмо́</strong> (letter), <strong>зда́ние</strong> (building)</td></tr>
      </table>

      <h2>3. Key Exceptions & Spelling Clues</h2>
      <ul>
        <li><strong>Biological Gender Wins (Masculine Nouns in -а / -я):</strong> Nouns referring to male people are <strong>always masculine</strong> even if they end in <strong>-а</strong> or <strong>-я</strong>: <strong>па́па</strong> (dad), <strong>дя́дя</strong> (uncle), <strong>де́душка</strong> (grandfather), <strong>мужчи́на</strong> (man), and short male names like <strong>Са́ша, Ва́ня, Ми́ша</strong>.</li>
        <li><strong>Neuter Nouns Ending in -мя:</strong> A small group of 10 nouns ending in <strong>-мя</strong> are <strong>neuter (оно́)</strong>, not feminine! The two most common are <strong>и́мя</strong> (first name) and <strong>вре́мя</strong> (time) → <em>моё и́мя</em> (my name).</li>
        <li><strong>Foreign Indeclinable Words:</strong> Borrowed nouns ending in <strong>-о, -е, -и, -у</strong> are <strong>neuter</strong>: <strong>метро́</strong> (subway), <strong>такси́</strong> (taxi), <strong>меню́</strong> (menu), <strong>кино́</strong> (cinema). <em>Exception:</em> <strong>ко́фе</strong> (coffee) is traditionally masculine (<em>чёрный ко́фе</em>).</li>
      </ul>

      <h2>4. The Soft Sign (-Ь) & Spelling Rule</h2>
      <p>Nouns ending in <strong>-ь</strong> can be either masculine (<strong>слова́рь</strong> — dictionary, <strong>день</strong> — day) or feminine (<strong>тетра́дь</strong> — notebook, <strong>дверь</strong> — door), so you learn their gender with the word. However, Russian spelling gives you two reliable shortcuts:</p>
      <ul>
        <li><strong>Hushing Consonants + Ь (Ж, Ч, Ш, Щ):</strong> If a noun ends in <strong>-жь, -чь, -шь, -щь</strong>, it is <strong>100% feminine</strong> (<strong>ночь</strong> — night, <strong>вещь</strong> — thing, <strong>мышь</strong> — mouse). Without <strong>-ь</strong>, it is <strong>100% masculine</strong> (<strong>нож</strong> — knife, <strong>врач</strong> — doctor, <strong>душ</strong> — shower).</li>
        <li><strong>Suffix Clues:</strong> Nouns ending in <strong>-ость / -есть</strong> are always feminine (<strong>но́вость</strong> — news, <strong>ра́дость</strong> — joy), while professions in <strong>-тель</strong> are masculine (<strong>учи́тель</strong> — teacher).</li>
      </ul>
    `,
    quiz: [
      { q: "What gender is the word «окно́» (window)?", options: ["Masculine", "Feminine", "Neuter"], correct: 2, explain: "Nouns ending in -о or -е are neuter (оно́)." },
      { q: "What gender is the word «кни́га» (book)?", options: ["Masculine", "Feminine", "Neuter"], correct: 1, explain: "Nouns ending in -а or -я are feminine (она́)." },
      { q: "What gender is «па́па» (dad) or «дя́дя» (uncle)?", options: ["Feminine (because of -а/-я)", "Masculine (biological gender overrides the ending)", "Neuter"], correct: 1, explain: "Nouns denoting male persons (па́па, дя́дя, де́душка) are always masculine." },
      { q: "How do you say «Where is the book? — Here it is» in Russian?", options: ["Где кни́га? — Вот оно́.", "Где кни́га? — Вот она́.", "Где кни́га? — Вот он."], correct: 1, explain: "Since «кни́га» is feminine, it is replaced by «она́»." }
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
       <p>In Russian, building basic identification sentences is remarkably clean and direct: there are <strong>no articles</strong> (<em>a, an, the</em>) and <strong>no present-tense verb "to be"</strong> (<em>am, is, are</em>).</p>

      <h2>1. Zero Verb «To Be» & The Dash Punctuation Rule (—)</h2>
      <p>Simply place the subject and noun side by side. Note the spelling and punctuation rules:</p>
      <div class="ru-box">
        <div class="ru-word">Э́то дом. &nbsp;|&nbsp; Я студе́нт. &nbsp;|&nbsp; Москва́ — столи́ца.</div>
        <div class="ru-meaning">This is a house. | I am a student. | Moscow is the capital.</div>
      </div>
      <ul>
        <li><strong>No Articles:</strong> <strong>Э́то кни́га</strong> means both <em>"This is a book"</em> and <em>"This is the book"</em> depending on context.</li>
        <li><strong>Punctuation Rule (Em-Dash —):</strong> When both the subject and predicate are nouns (e.g., <strong>Мой брат — врач</strong> — <em>My brother is a doctor</em>), Russian writes a dash (<strong>—</strong>) to replace the missing verb <em>"is"</em>. After pronouns like <strong>я, он, э́то</strong>, no dash is needed.</li>
      </ul>

      <h2>2. «Кто э́то?» vs. «Что э́то?» & Spelling Exception</h2>
      <table class="grammar-table">
        <tr><th>Question</th><th>Pronunciation</th><th>Used For</th><th>Examples</th></tr>
        <tr><td><strong>Кто э́то?</strong></td><td>kto E-ta</td><td><strong>Animate nouns:</strong> people, professions, and all animals</td><td><strong>Э́то врач.</strong> (doctor)<br><strong>Э́то кот и соба́ка.</strong> (cat & dog)</td></tr>
        <tr><td><strong>Что э́то?</strong></td><td><strong>shto</strong> E-ta</td><td><strong>Inanimate nouns:</strong> objects, places, concepts, plants</td><td><strong>Э́то стол.</strong> (table)<br><strong>Э́то го́род.</strong> (city)</td></tr>
      </table>
      <p><strong>Critical Reading Rule:</strong> The word <strong>Что</strong> is spelled with <strong>Ч</strong>, but it is <strong>ALWAYS pronounced [што] (shto)</strong> — never <em>[chto]</em>!</p>

      <h2>3. Yes/No Questions & Negation («Не»)</h2>
      <ul>
        <li><strong>Asking Yes/No Questions (No Helper Verbs!):</strong> Russian does not use <em>"Is this...?"</em> or change word order. Simply raise your voice sharply on the key word:<br>
        Statement: <strong>Э́то банк.</strong> (falling tone) → Question: <strong>Э́то ба́нк?</strong> (sharp rise on <em>банк</em>).</li>
        <li><strong>Negation Rule (Частица «НЕ»):</strong> Place the negative particle <strong>не</strong> (pronounced <em>[ни]</em>) <strong>directly before</strong> the word you negate:<br>
        <em>— Э́то банк? — Нет, э́то <strong>не</strong> банк, э́то музе́й.</em> (No, this is not a bank, this is a museum.)</li>
      </ul>

      <h2>4. Tutor's Tip: «Э́то» vs. «Э́тот / Э́та» & Location Pointers</h2>
      <p>Do not confuse the invariable pointer <strong>Э́то</strong> (<em>"This is... / These are..."</em>) with demonstrative adjectives (<em>"this specific item"</em>):</p>
      <ul>
        <li><strong>Э́то</strong> never changes, even for feminine or plural nouns: <strong>Э́то кни́га</strong> (This is a book), <strong>Э́то столы́</strong> (These are tables).</li>
        <li><strong>Location Pointers:</strong> <strong>Тут / здесь</strong> (here — static location), <strong>Там</strong> (there), <strong>Вот</strong> (here is / here you go — used when pointing at or handing over something).</li>
      </ul>
    `,
    quiz: [
      { q: "Which question do you ask about a cat (кот)?", options: ["Что э́то?", "Кто э́то?", "Где э́то?"], correct: 1, explain: "Both people and animals are animate in Russian and answer «Кто?»." },
      { q: "How do you say 'This is tea' in Russian?", options: ["Э́то чай.", "Э́то есть чай.", "Кто чай?"], correct: 0, explain: "Russian omits 'is' in the present tense: «Э́то чай»." },
      { q: "How is the question word «Что» pronounced in natural Russian?", options: ["chto", "shto", "kto"], correct: 1, explain: "«Что» is a classic reading exception and is always pronounced [што] (shto)." },
      { q: "How do you say 'This is not a museum' in Russian?", options: ["Э́то музей не.", "Не э́то музей.", "Э́то не музе́й."], correct: 2, explain: "The negative particle «не» is always placed directly before the word being negated." }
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
    content: `<p>Before taking the Module 1 Checkpoint Test, review this quick-reference summary of the core spelling, pronunciation, and grammar rules you have mastered in Lessons 1–5:</p>
      <div class="ru-box">
        <div class="ru-word">Module 1 Golden Rules Cheat Sheet</div>
        <div class="ru-meaning">
          1. <strong>7-Letter Spelling Rule:</strong> After <strong>Г, К, Х, Ж, Ч, Ш, Щ</strong>, always write <strong>И</strong> — never <strong>Ы</strong> (<em>кни́ги, ножи́</em>).<br>
          2. <strong>Vowel Reduction:</strong> Unstressed <strong>О → [а]</strong> (<em>молоко́ → [малако́]</em>); unstressed <strong>Е, Я → [и]</strong> (<em>сестра́ → [систра́]</em>). <strong>Ё</strong> is always stressed.<br>
          3. <strong>Consonants:</strong> Voiced consonants devoice at the end of words (<em>го́род → [го́рат]</em>). <strong>Что</strong> is pronounced <em>[што]</em>; the first <strong>В</strong> in <strong>здра́вствуйте</strong> is silent.<br>
          4. <strong>Noun Gender:</strong> Consonant/<strong>-й</strong> = Masculine (<em>стол, чай</em>); <strong>-а/-я</strong> = Feminine (<em>кни́га</em>), except male persons (<em>па́па, дя́дя</em> = Masc.); <strong>-о/-е/-мя</strong> = Neuter (<em>окно́, и́мя</em>).<br>
          5. <strong>Sentence Structure:</strong> No articles, no present-tense <em>"to be"</em> (use <strong>—</strong> between two nouns: <em>Мой брат — врач</em>), and place <strong>не</strong> directly before the negated word.
        </div>
      </div>
      <p>Complete all 8 questions below to verify your foundation before advancing to Module 2 (plurals, numbers, and verb conjugation).</p>
    `,
    quiz: [
      { q: "1. What is the grammatical gender of «у́тро» (morning)?", options: ["Masculine", "Feminine", "Neuter"], correct: 2, explain: "Nouns ending in -о or -е are neuter (оно́)." },
      { q: "2. How is «спаси́бо» stressed?", options: ["СПА-си-бо", "спа-СИ-бо", "спа-си-БО"], correct: 1, explain: "Stress falls on the second syllable: спаси́бо." },
      { q: "3. Which pronoun means 'they'?", options: ["мы", "вы", "они́"], correct: 2, explain: "они́ = they, мы = we, вы = you." },
      { q: "4. Complete: «___ э́то? — Э́то мой па́спорт.»", options: ["Кто", "Что (pronounced [што])", "Как"], correct: 1, explain: "A passport is an inanimate object → «Что э́то?» (pronounced [што])." },
      { q: "5. Which spelling follows the 7-Letter Rule?", options: ["кни́гы", "кни́ги", "кни́гъ"], correct: 1, explain: "After Г, К, Х, Ж, Ч, Ш, Щ, Russian spelling always uses И instead of Ы." },
      { q: "6. How is «молоко́» (milk) pronounced in natural Russian?", options: ["mo-lo-KO", "ma-la-KO", "MO-la-ka"], correct: 1, explain: "Unstressed О reduces to a short А sound: [малако́]." },
      { q: "7. What is the grammatical gender of «па́па» (dad) and «дя́дя» (uncle)?", options: ["Feminine", "Masculine", "Neuter"], correct: 1, explain: "Biological male gender overrides the -а/-я ending, so they are masculine." },
      { q: "8. How do you say 'This is not a bank' in Russian?", options: ["Э́то банк не.", "Не э́то банк.", "Э́то не банк."], correct: 2, explain: "The negative particle «не» is placed directly before the word it negates." }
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
      <p>Forming plural nouns in Russian follows clear rules based on the noun's gender, final letter, and core spelling restrictions.</p>

      <h2>1. Masculine & Feminine Plurals (-ы vs. -и)</h2>
      <p>Most masculine and feminine nouns take <strong>-ы</strong> or <strong>-и</strong> in the plural:</p>
      <table class="grammar-table">
        <tr><th>Ending</th><th>When to Use</th><th>Examples (Singular → Plural)</th></tr>
        <tr><td><strong>-ы</strong></td><td>After hard consonants (except 7-letter rule) &amp; replacing <strong>-а</strong></td><td><strong>стол → столы́</strong> (tables)<br><strong>блин → блины́</strong> (pancakes)<br><strong>ла́мпа → ла́мпы</strong> (lamps)<br><strong>макаро́ны</strong> (pasta — always plural)</td></tr>
        <tr><td><strong>-и</strong></td><td>After soft consonants (<strong>-ь, -й</strong>), replacing <strong>-я</strong>, or after <strong>Г, К, Х, Ж, Ч, Ш, Щ</strong></td><td><strong>слова́рь → словари́</strong> (dictionaries)<br><strong>музе́й → музе́и</strong> (museums)<br><strong>неде́ля → неде́ли</strong> (weeks)<br><strong>кни́га → кни́ги</strong> (books — 7-letter rule!)<br><strong>нож → ножи́</strong> (knives — 7-letter rule!)</td></tr>
      </table>
      <div class="ru-box">
        <div class="ru-word">Tutor's Pronunciation Alert: «Блины́» &amp; «Макаро́ны»</div>
        <div class="ru-meaning">Never pronounce the ending <strong>-ы</strong> as <em>"ee"</em>! Saying <em>«blini»</em> or <em>«macaroni»</em> softens the preceding consonant and sounds unnatural. Keep your tongue pulled back so <strong>н</strong> stays hard: <strong>бли-ны́</strong>, <strong>ма-ка-ро́-ны</strong>.</div>
      </div>

      <h2>2. Neuter Plurals (-а and -я) &amp; Stress Shifts</h2>
      <p>Neuter nouns replace <strong>-о → -а</strong> and <strong>-е → -я</strong>. Notice that two-syllable neuter nouns very often <strong>shift their stress</strong> to the opposite syllable in the plural:</p>
      <ul>
        <li><strong>окно́ → о́кна</strong> (window → windows — stress shifts forward)</li>
        <li><strong>письмо́ → пи́сьма</strong> (letter → letters — stress shifts forward)</li>
        <li><strong>сло́во → слова́</strong> (word → words — stress shifts to the ending)</li>
        <li><strong>мо́ре → моря́</strong> (sea → seas), <strong>зда́ние → зда́ния</strong> (building → buildings)</li>
      </ul>

      <h2>3. Spelling Rule: Fleeting Vowels (Бе́глые гла́сные)</h2>
      <p>When adding a plural ending to certain masculine nouns, an internal <strong>о, е, or ё</strong> in the final syllable drops out to make pronunciation smoother:</p>
      <ul>
        <li><strong>день → дни</strong> (day → days), <strong>оте́ц → отцы́</strong> (father → fathers)</li>
        <li><strong>пода́рок → пода́рки</strong> (gift → gifts — note <strong>-ки</strong> via the 7-letter rule!)</li>
        <li><strong>ковёр → ковры́</strong> (carpet → carpets)</li>
      </ul>

      <h2>4. Essential Irregular Plurals &amp; Indeclinable Nouns</h2>
      <table class="grammar-table">
        <tr><th>Pattern</th><th>Singular → Plural</th><th>Meaning</th></tr>
        <tr><td>Stressed <strong>-а́ / -я́</strong></td><td><strong>дом → дома́</strong>, <strong>го́род → города́</strong><br><strong>глаз → глаза́</strong>, <strong>учи́тель → учителя́</strong></td><td>houses, cities,<br>eyes, teachers</td></tr>
        <tr><td>Ending in <strong>-ья</strong></td><td><strong>друг → друзья́</strong>, <strong>брат → бра́тья</strong><br><strong>стул → сту́лья</strong>, <strong>сын → сыновья́</strong></td><td>friends, brothers,<br>chairs, sons</td></tr>
        <tr><td>Different Root</td><td><strong>челове́к → лю́ди</strong><br><strong>ребёнок → де́ти</strong></td><td>person → people<br>child → children</td></tr>
      </table>
      <p><strong>Indeclinable Foreign Nouns:</strong> Borrowed words ending in <strong>-о, -е, -и, -у</strong> never change in the plural: <strong>одно́ такси́ → два такси́</strong> (taxis), <strong>меню́</strong> (menus), <strong>метро́</strong> (subways), <strong>пальто́</strong> (coats).</p>
    `,
    quiz: [
      { q: "What is the plural of «кни́га» (book)?", options: ["кни́гы", "кни́ги", "кни́га"], correct: 1, explain: "After г, к, х, ж, ч, ш, щ we write И instead of Ы: кни́ги." },
      { q: "What is the plural of «го́род» (city)?", options: ["го́роды", "города́", "городи́"], correct: 1, explain: "«Го́род» takes the irregular stressed ending -а́: города́." },
      { q: "What happens to the vowel «о» in «пода́рок» (gift) when forming the plural?", options: ["It stays: пода́роки", "It drops out (fleeting vowel): пода́рки", "It changes to а: пода́раки"], correct: 1, explain: "The fleeting vowel «о» drops out, and «к» takes «и» by the 7-letter spelling rule: пода́рки." },
      { q: "How does «такси́» (taxi) change in the plural?", options: ["такси́ы", "такси́ (it is indeclinable)", "такся́"], correct: 1, explain: "Foreign nouns ending in -и, -о, -е, -у are indeclinable and keep the same form in the plural." }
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
      <p>In Russian, possessive pronouns (<em>my, your, our</em>) act like adjectives: they must match the <strong>gender and number of the object owned</strong> — not the gender of the speaker!</p>

      <h2>1. Possessive Pronouns &amp; Asking «Whose?» (Чей?)</h2>
      <table class="grammar-table">
        <tr><th>Owner / Question</th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
        <tr><td>Whose? (<strong>Чей?</strong>)</td><td><strong>чей</strong> дом?</td><td><strong>чья</strong> кни́га?</td><td><strong>чьё</strong> окно́?</td><td><strong>чьи</strong> ве́щи?</td></tr>
        <tr><td>I (my)</td><td><strong>мой</strong> дом</td><td><strong>моя́</strong> кни́га</td><td><strong>моё</strong> окно́</td><td><strong>мои́</strong> друзья́</td></tr>
        <tr><td>You sg. (your)</td><td><strong>твой</strong></td><td><strong>твоя́</strong></td><td><strong>твоё</strong></td><td><strong>твои́</strong></td></tr>
        <tr><td>We (our)</td><td><strong>наш</strong></td><td><strong>на́ша</strong></td><td><strong>на́ше</strong></td><td><strong>на́ши</strong></td></tr>
        <tr><td>You pl./pol. (your)</td><td><strong>ваш</strong></td><td><strong>ва́ша</strong></td><td><strong>ва́ше</strong></td><td><strong>ва́ши</strong></td></tr>
      </table>
      <ul>
        <li><strong>Gender Agreement Rule:</strong> Both a man and a woman say <strong>моя́ маши́на</strong> (my car — feminine) and <strong>мой па́спорт</strong> (my passport — masculine).</li>
        <li><strong>Invariable 3rd-Person Forms:</strong> <strong>его́</strong> (his/its — pronounced <em>[йиво́]</em>!), <strong>её</strong> (her), and <strong>их</strong> (their) <strong>NEVER change</strong> regardless of gender or plural.</li>
        <li><strong>Spelling Rule (5- &amp; 7-Letter Rules):</strong> After <strong>Ш</strong>, we write <strong>на́ши / ва́ши</strong> with <strong>И</strong> (7-letter rule), and unstressed <strong>на́ше / ва́ше</strong> with <strong>Е</strong> instead of <strong>О</strong> (5-letter spelling rule).</li>
      </ul>

      <h2>2. Cardinal Numbers 0–100 &amp; Gender of 1 and 2</h2>
      <ul>
        <li><strong>0–10:</strong> 0 ноль, 1 <strong>оди́н / одна́ / одно́</strong>, 2 <strong>два / две</strong>, 3 три, 4 четы́ре, 5 пять, 6 шесть, 7 семь, 8 во́семь, 9 де́вять, 10 де́сять.</li>
        <li><strong>11–19 (Suffix -надцать):</strong> 11 оди́ннадцать, 12 двена́дцать, 13 трина́дцать, 14 четы́рнадцать, 15 пятна́дцать, 16 шестна́дцать, 17 семна́дцать, 18 восемна́дцать, 19 девятна́дцать.</li>
        <li><strong>Tens (20–100):</strong> 20 два́дцать, 30 три́дцать, 40 <strong>со́рок</strong>, 50 пятьдеся́т, 60 шестьдеся́т, 70 се́мьдесят, 80 во́семьдесят, 90 <strong>девяно́сто</strong>, 100 <strong>сто</strong>.</li>
      </ul>
      <div class="ru-box">
        <div class="ru-word">Gender Rules for Numbers 1 and 2:</div>
        <div class="ru-meaning">
          • <strong>1</strong> changes for all 3 genders: <strong>оди́н</strong> стол (m.), <strong>одна́</strong> кни́га (f.), <strong>одно́</strong> окно́ (n.).<br>
          • <strong>2</strong> distinguishes feminine: <strong>два</strong> стола́ / <strong>два</strong> окна́ (m. &amp; n.), but <strong>две</strong> кни́ги (f.).
        </div>
      </div>

      <h2>3. Critical Spelling Rules for Russian Numbers</h2>
      <p>Russian numbers have three classic spelling traps that every learner should know:</p>
      <table class="grammar-table">
        <tr><th>Spelling Trap</th><th>Rule</th><th>Correct Spelling</th></tr>
        <tr><td><strong>Where does «Ь» go?</strong></td><td>Numbers <strong>15–19</strong> have <strong>Ь</strong> only at the <strong>end</strong> (never in the middle). Tens <strong>50, 60, 70, 80</strong> have <strong>Ь</strong> only in the <strong>middle</strong> (never at the end).</td><td>15: пятна́дцат<strong>ь</strong><br>50: пят<strong>ь</strong>деся́т<br>80: восем<strong>ь</strong>деся́т</td></tr>
        <tr><td><strong>Double «НН» in 11</strong></td><td>Formed from <em>оди́н + на + дцать</em> ("one on ten"), keeping both <strong>н</strong>'s.</td><td>оди<strong>нн</strong>адцать</td></tr>
        <tr><td><strong>Unique Tens (40 &amp; 90)</strong></td><td>Unlike 20/30 (<em>-дцать</em>) or 50–80 (<em>-десят</em>), 40 and 90 use unique words.</td><td>40 = <strong>со́рок</strong><br>90 = <strong>девяно́сто</strong></td></tr>
      </table>
    `,
    quiz: [
      { q: "How do you say 'my book' (кни́га — feminine)?", options: ["мой кни́га", "моя́ кни́га", "моё кни́га"], correct: 1, explain: "Since «кни́га» is feminine, we use «моя́»." },
      { q: "Which number is «со́рок»?", options: ["14", "40", "100"], correct: 1, explain: "Со́рок = 40." },
      { q: "How do you say 'two books' (кни́га — feminine) in Russian?", options: ["два кни́ги", "две кни́ги", "двое кни́ги"], correct: 1, explain: "For feminine nouns, number 2 takes the form «две»: две кни́ги." },
      { q: "Which spelling of the number 50 follows the Russian soft-sign rule?", options: ["пятдеся́ть", "пя́тьдесят", "пятна́дцать"], correct: 1, explain: "Tens 50–80 put the soft sign Ь in the middle and none at the end: пятьдеся́т." }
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
       <p>Russian has only <strong>one present tense</strong> — meaning <em>я чита́ю</em> translates as both <em>"I read"</em> (habitual) and <em>"I am reading"</em> (right now). Every regular verb follows one of two conjugation patterns.</p>

      <h2>1. How to Identify 1st vs. 2nd Conjugation</h2>
      <ul>
        <li><strong>1st Conjugation (Е-group):</strong> Almost all verbs ending in <strong>-ать, -ять, -еть, -овать, -уть</strong> in the infinitive (e.g., <strong>чита́ть</strong> — to read, <strong>рабо́тать</strong> — to work, <strong>знать</strong> — to know, <strong>понима́ть</strong> — to understand, <strong>де́лать</strong> — to do/make, <strong>гуля́ть</strong> — to walk).</li>
        <li><strong>2nd Conjugation (И-group):</strong> Almost all verbs ending in <strong>-ить</strong> (e.g., <strong>говори́ть</strong> — to speak, <strong>люби́ть</strong> — to love, <strong>учи́ть</strong> — to study/teach, <strong>звони́ть</strong> — to call), plus high-frequency exceptions in <strong>-еть/-ать</strong>: <strong>ви́деть</strong> (to see), <strong>смотре́ть</strong> (to watch), <strong>слы́шать</strong> (to hear), <strong>спать</strong> (to sleep).</li>
      </ul>

      <h2>2. Present Tense Endings Table</h2>
      <table class="grammar-table">
        <tr><th>Pronoun</th><th>1st Conjugation: чита́ть (to read)</th><th>2nd Conjugation: говори́ть (to speak)</th></tr>
        <tr><td><strong>я</strong></td><td>чита́<strong>ю</strong> (or <strong>-у</strong>)</td><td>говор<strong>ю́</strong> (or <strong>-у</strong>)</td></tr>
        <tr><td><strong>ты</strong></td><td>чита́<strong>ешь</strong> (or <strong>-ёшь</strong>)</td><td>говор<strong>и́шь</strong></td></tr>
        <tr><td><strong>он / она́ / оно́</strong></td><td>чита́<strong>ет</strong> (or <strong>-ёт</strong>)</td><td>говор<strong>и́т</strong></td></tr>
        <tr><td><strong>мы</strong></td><td>чита́<strong>ем</strong> (or <strong>-ём</strong>)</td><td>говор<strong>и́м</strong></td></tr>
        <tr><td><strong>вы</strong></td><td>чита́<strong>ете</strong> (or <strong>-ёте</strong>)</td><td>говор<strong>и́те</strong></td></tr>
        <tr><td><strong>они́</strong></td><td>чита́<strong>ют</strong> (or <strong>-ут</strong>)</td><td>говор<strong>я́т</strong> (or <strong>-ат</strong>)</td></tr>
      </table>

      <h2>3. Three Essential Spelling &amp; Mutation Rules</h2>
      <ul>
        <li><strong>Mandatory Soft Sign (-Ь) in the «Ты» Form:</strong> The second-person singular (<strong>ты</strong>) <strong>ALWAYS ends in -шь</strong> (with a soft sign <strong>Ь</strong>) in every Russian verb: <strong>ты чита́еш<u>ь</u></strong>, <strong>ты говори́ш<u>ь</u></strong>. Never omit the <strong>Ь</strong> in writing!</li>
        <li><strong>The 5-Letter Spelling Rule (Учи́ть — to study/teach):</strong> After hushing consonants <strong>Ж, Ч, Ш, Щ</strong>, Russian spelling forbids <strong>Ю</strong> and <strong>Я</strong>, replacing them with <strong>У</strong> and <strong>А</strong>: <strong>я уч<u>у́</u></strong> (I study), <strong>они́ у́ч<u>ат</u></strong> (they study).</li>
        <li><strong>Consonant Mutations in the «Я» Form (2nd Conjugation):</strong> When a 2nd-conjugation stem ends in <strong>б, в, п, ф, м</strong>, an extra <strong>-л-</strong> appears <em>only</em> in the <strong>я</strong> form: <strong>люби́ть</strong> (to love) → <strong>я лю<u>бл</u>ю́</strong>, <strong>ты лю́<u>б</u>ишь</strong>, <strong>они́ лю́<u>б</u>ят</strong>. Similarly, <strong>д → ж</strong> in <strong>ви́деть</strong> (to see): <strong>я ви́<u>ж</u>у</strong>, <strong>ты ви́<u>д</u>ишь</strong>.</li>
      </ul>
      <div class="ru-box">
        <div class="ru-word">Note on Stressed 1st Conjugation (-ёшь, -ёт, -ём, -ёте):</div>
        <div class="ru-meaning">When the ending of a 1st-conjugation verb is stressed, <strong>е</strong> becomes <strong>ё</strong>: <strong>жить</strong> (to live) → <strong>я живу́, ты жив<u>ё</u>шь, он жив<u>ё</u>т, мы жив<u>ё</u>м, вы жив<u>ё</u>те, они́ живу́т</strong>.</div>
      </div>
    `,
    quiz: [
      { q: "Complete: «Мы ___ по-ру́сски.» (говори́ть)", options: ["говори́м", "говори́те", "говоря́т"], correct: 0, explain: "For «мы», 2nd conjugation verbs end in -им: говори́м." },
      { q: "Complete: «Она́ ___ в о́фисе.» (рабо́тать)", options: ["рабо́таю", "рабо́тает", "рабо́тают"], correct: 1, explain: "For «он/она́», 1st conjugation verbs end in -ет: рабо́тает." },
      { q: "Which spelling is ALWAYS required for the «ты» form of any Russian verb?", options: ["ты чита́еш (without Ь)", "ты чита́ешь (with Ь)", "ты чита́ешъ"], correct: 1, explain: "Every 2nd-person singular (ты) verb in Russian must end with a soft sign: -ешь or -ишь." },
      { q: "How do you say 'I love' (люби́ть) and 'you love' in Russian?", options: ["я люби́ю, ты лю́бишь", "я люблю́, ты лю́бишь", "я лю́бю, ты лю́бишь"], correct: 1, explain: "In 2nd conjugation, stem labials (б, в, п, ф, м) add -л- in the «я» form only: я люблю́." }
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
      <p>Talking about your family, profession, and languages in Russian requires mastering three important grammar and spelling rules that differ sharply from English.</p>

      <h2>1. Family Vocabulary &amp; Soft-Sign Nouns</h2>
      <p><strong>семья́</strong> (family), <strong>ма́ма / мать</strong> (mother), <strong>па́па / оте́ц</strong> (father), <strong>роди́тели</strong> (parents), <strong>брат</strong> (brother), <strong>сестра́</strong> (sister), <strong>муж</strong> (husband), <strong>жена́</strong> (wife), <strong>сын</strong> (son), <strong>дочь</strong> (daughter), <strong>ба́бушка</strong> (grandmother), <strong>де́душка</strong> (grandfather).</p>
      <p><em>Spelling &amp; Gender Note:</em> Both <strong>мать</strong> (mother) and <strong>дочь</strong> (daughter) end in <strong>-ть / -чь</strong> and are feminine (with <strong>дочь</strong> following the rule that all nouns ending in <em>ж, ч, ш, щ + ь</em> are feminine).</p>

      <h2>2. Professions: Masculine vs. Feminine Forms</h2>
      <p>In Russian, professions fall into two groups depending on whether they have a separate feminine ending:</p>
      <table class="grammar-table">
        <tr><th>Group</th><th>Masculine (Он)</th><th>Feminine (Она́)</th><th>Meaning</th></tr>
        <tr><td><strong>Same Form for Both</strong><br>(Most modern/office jobs)</td><td>врач<br>программи́ст<br>инжене́р / ме́неджер</td><td><strong>врач</strong> (<em>Она́ врач</em>)<br><strong>программи́ст</strong><br><strong>инжене́р / ме́неджер</strong></td><td>doctor<br>programmer<br>engineer / manager</td></tr>
        <tr><td><strong>Separate Feminine Form</strong><br>(Suffixes <strong>-ка, -ица, -иса</strong>)</td><td>студе́нт<br>учи́тель<br>перево́дчик<br>актёр</td><td>студе́нт<strong>ка</strong><br>учи́тель<strong>ница</strong><br>перево́дч<strong>ица</strong><br>актр<strong>и́са</strong></td><td>student<br>teacher<br>translator<br>actor / actress</td></tr>
      </table>

      <h2>3. Nationalities &amp; Critical Capitalization Rule</h2>
      <p><strong>Orthography Rule (Lowercase Letters!):</strong> Unlike English, Russian names of <strong>nationalities and languages are NEVER capitalized</strong> unless they begin a sentence (only country names like <strong>Росси́я</strong> or <strong>А́нглия</strong> take a capital letter):</p>
      <ul>
        <li><strong>Америка́нец / америка́нка</strong> (American), <strong>англича́нин / англича́нка</strong> (English), <strong>испа́нец / испа́нка</strong> (Spanish), <strong>не́мец / не́мка</strong> (German), <strong>францу́з / францу́женка</strong> (French), <strong>ту́рок / турча́нка</strong> (Turkish), <strong>ара́б / ара́бка</strong> (Arab), <strong>кита́ец / китая́нка</strong> (Chinese).</li>
        <li><strong>Special Case — «Ру́сский / ру́сская»:</strong> Unlike other nationalities (which are nouns), <strong>ру́сский</strong> (m.) / <strong>ру́сская</strong> (f.) is grammatically an adjective: <em>Он ру́сский. Она́ ру́сская.</em></li>
      </ul>

      <h2>4. Spelling Rule: «Ру́сский язы́к» vs. «По-ру́сски» (Hyphen Rule!)</h2>
      <div class="ru-box">
        <p><strong>Приве́т! Меня́ зову́т Марк. Я из Ло́ндона, я англича́нин. Я программи́ст и рабо́таю до́ма. Э́то моя́ семья́: моя́ жена́ Э́мма и наш сын Ле́о. Э́мма врач. Мы изуча́ем ру́сский язы́к и уже́ немно́го говори́м по-ру́сски!</strong></p>
        <div class="ru-meaning">Hi! My name is Mark. I am from London, I am English. I am a programmer and I work from home. This is my family: my wife Emma and our son Leo. Emma is a doctor. We are studying the Russian language and already speak a little Russian!</div>
      </div>
      <ul>
        <li><strong>Hyphen Spelling Rule (Правописание наречий с ПО-):</strong> Adverbs formed with the prefix <strong>по-</strong> and ending in <strong>-и</strong> (<em>how? in what language?</em>) are <strong>ALWAYS written with a hyphen (-)</strong>: <strong>по-ру́сски, по-англи́йски, по-испа́нски, по-неме́цки, по-ара́бски</strong>.</li>
        <li><strong>Verb Choice:</strong> Use <strong>по-ру́сски</strong> after <em>говори́ть</em> (to speak), <em>чита́ть</em> (to read), <em>писа́ть</em> (to write), <em>понима́ть</em> (to understand). Use <strong>ру́сский язы́к</strong> after <em>учи́ть / изуча́ть</em> (to study), <em>знать</em> (to know), <em>люби́ть</em> (to love).</li>
      </ul>
    `,
    quiz: [
      { q: "Which phrase means 'to speak Russian'?", options: ["говори́ть ру́сский", "говори́ть по-ру́сски", "изуча́ть по-ру́сски"], correct: 1, explain: "With «говори́ть», «чита́ть», «понима́ть» we use the hyphenated adverb «по-ру́сски»." },
      { q: "Which spelling follows Russian capitalization and hyphenation rules?", options: ["Я говорю По-Русски.", "Я говорю по-ру́сски.", "Я говорю по русски."], correct: 1, explain: "Languages are never capitalized in Russian, and adverbs starting with по- and ending in -и always take a hyphen: по-ру́сски." },
      { q: "How do you say 'She is a doctor' in Russian?", options: ["Она́ врачка.", "Она́ врач.", "Она́ врачица."], correct: 1, explain: "Many modern professions like «врач», «программи́ст», and «инжене́р» keep the exact same form for both men and women." },
      { q: "How do you say 'She is Russian'?", options: ["Она́ ру́сский.", "Она́ ру́сская.", "Она́ русскиня."], correct: 1, explain: "«Ру́сский» behaves like an adjective and takes the feminine ending -ая: Она́ ру́сская." }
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
      <p>To talk about your weekly schedule and daily routine in Russian, you need to combine <strong>days of the week</strong>, <strong>parts of the day</strong>, and everyday action verbs. Note that Russian <strong>never capitalizes</strong> days of the week or months.</p>

      <h2>1. Days of the Week &amp; the «В + Accusative» Rule</h2>
      <p>To say <em>"on [day]"</em>, use the preposition <strong>в</strong> + Accusative case. Watch how the ending changes depending on the noun's gender:</p>
      <table class="grammar-table">
        <tr><th>Day &amp; Gender</th><th>«On [Day]» (Когда́?)</th><th>Grammar &amp; Spelling Note</th></tr>
        <tr><td><strong>понеде́льник</strong> (m.) — Monday</td><td><strong>в</strong> понеде́льник</td><td>Masculine inanimate → no change</td></tr>
        <tr><td><strong>вто́рник</strong> (m.) — Tuesday</td><td><strong>во</strong> вто́рник</td><td>Preposition <strong>в</strong> adds <strong>-о</strong> before <em>вт-</em>!</td></tr>
        <tr><td><strong>среда́</strong> (f.) — Wednesday</td><td><strong>в сре́ду</strong></td><td>Feminine <strong>-а → -у</strong> + stress shifts to 1st syllable!</td></tr>
        <tr><td><strong>четве́рг</strong> (m.) — Thursday</td><td><strong>в</strong> четве́рг</td><td>Masculine inanimate → no change</td></tr>
        <tr><td><strong>пя́тница</strong> (f.) — Friday</td><td><strong>в пя́тницу</strong></td><td>Feminine <strong>-а → -у</strong></td></tr>
        <tr><td><strong>суббо́та</strong> (f.) — Saturday</td><td><strong>в суббо́ту</strong></td><td>Feminine <strong>-а → -у</strong> (note double <strong>бб</strong>!)</td></tr>
        <tr><td><strong>воскресе́нье</strong> (n.) — Sunday</td><td><strong>в</strong> воскресе́нье</td><td>Neuter → no change (note soft sign <strong>ь</strong>)</td></tr>
      </table>
      <ul>
        <li><strong>Spelling Rule (Preposition «Во»):</strong> When the preposition <strong>в</strong> stands before a word starting with <strong>в + consonant</strong> (like <em>вто́рник</em>), Russian adds a fleeting vowel <strong>о</strong> → <strong>во вто́рник</strong> (pronounced <em>[ва фто́рник]</em>) so the consonants do not clash.</li>
        <li><strong>Everyday Time Words:</strong> <strong>сего́дня</strong> (today — pronounced <em>[сиво́дня]</em>!), <strong>за́втра</strong> (tomorrow), <strong>вчера́</strong> (yesterday), <strong>ка́ждый день</strong> (every day).</li>
      </ul>

      <h2>2. Parts of the Day (No Preposition Needed!)</h2>
      <p>To say <em>"in the morning / afternoon / evening / at night"</em>, Russian does <strong>not</strong> use a preposition — instead, the noun takes the Instrumental case ending:</p>
      <div class="ru-box">
        <div class="ru-word">у́тром (in the morning) &nbsp;|&nbsp; днём (in the afternoon) &nbsp;|&nbsp; ве́чером (in the evening) &nbsp;|&nbsp; но́чью (at night)</div>
        <div class="ru-meaning">Example: <strong>У́тром я пью ко́фе, днём я рабо́таю, а ве́чером чита́ю кни́гу.</strong> (In the morning I drink coffee, in the afternoon I work, and in the evening I read a book.)</div>
      </div>
      <p><em>Spelling Note:</em> In <strong>но́ч<u>ь</u>ю</strong>, the feminine noun <em>ночь</em> keeps its soft sign <strong>Ь</strong> before the ending <strong>-ю</strong>. In <strong>днём</strong>, the fleeting vowel <em>е</em> of <em>день</em> drops out and the stressed ending takes <strong>ё</strong>.</p>

      <h2>3. Essential Daily Routine Verbs (1st &amp; 3rd Person)</h2>
      <table class="grammar-table">
        <tr><th>Infinitive</th><th>Я (I)</th><th>Он / Она́ (He / She)</th><th>Meaning</th></tr>
        <tr><td><strong>встава́ть</strong></td><td>я встаю́</td><td>он/она́ встаёт</td><td>to get up / wake up</td></tr>
        <tr><td><strong>за́втракать</strong></td><td>я за́втракаю</td><td>он/она́ за́втракает</td><td>to have breakfast</td></tr>
        <tr><td><strong>обе́дать</strong></td><td>я обе́даю</td><td>он/она́ обе́дает</td><td>to have lunch</td></tr>
        <tr><td><strong>у́жинать</strong></td><td>я у́жинаю</td><td>он/она́ у́жинает</td><td>to have dinner</td></tr>
        <tr><td><strong>отдыха́ть</strong></td><td>я отдыха́ю</td><td>он/она́ отдыха́ет</td><td>to rest / relax</td></tr>
        <tr><td><strong>спать</strong> (2nd conj.)</td><td>я сплю (<em>+л</em>)</td><td>он/она́ спит</td><td>to sleep</td></tr>
      </table>
    `,
    quiz: [
      { q: "How do you say 'in the evening' in Russian?", options: ["ве́чер", "ве́чером", "в ве́чер"], correct: 1, explain: "Parts of the day take the Instrumental form without a preposition: у́тром, днём, ве́чером, но́чью." },
      { q: "How do you say 'on Friday' (пя́тница — feminine) in Russian?", options: ["в пя́тница", "в пя́тницу", "во пя́тницу"], correct: 1, explain: "Feminine days of the week change -а to -у after «в»: в пя́тницу." },
      { q: "Which preposition form is required before «вто́рник» (Tuesday)?", options: ["в вто́рник", "во вто́рник", "на вто́рник"], correct: 1, explain: "Before words starting with «в + consonant», the preposition «в» adds «о»: во вто́рник." },
      { q: "Which spelling is correct for 'at night' and 'Saturday'?", options: ["но́чю / субо́та", "но́чью / суббо́та", "но́чью / субо́тта"], correct: 1, explain: "«Но́чью» keeps the soft sign Ь after ч, and «суббо́та» is spelled with double бб." }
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
    content: `<p>Before taking the Module 2 Checkpoint Test, review this quick-reference summary of the core spelling, grammar, and pronunciation rules from Lessons 7–11:</p>
      <div class="ru-box">
        <div class="ru-word">Module 2 Golden Rules Cheat Sheet</div>
        <div class="ru-meaning">
          1. <strong>Plural Nouns &amp; «Ы» vs «И»:</strong> Keep <strong>-ы</strong> hard (<em>блины́, макаро́ны</em>); use <strong>-и</strong> after soft consonants and <strong>Г, К, Х, Ж, Ч, Ш, Щ</strong> (<em>кни́ги, пода́рки</em>). Remember irregulars: <em>дома́, города́, друзья́, лю́ди, де́ти</em>.<br>
          2. <strong>Possessives &amp; Numbers:</strong> Match object gender (<em>мой / моя́ / моё / мои́</em>; <em>оди́н / одна́ / одно́</em>; <em>два / две</em>). Spelling trap: <strong>15–19</strong> end in <strong>-ь</strong> (<em>пятна́дцать</em>); <strong>50–80</strong> put <strong>-ь</strong> in the middle (<em>пятьдеся́т</em>).<br>
          3. <strong>Present Tense Verbs:</strong> 1st Conj. (<em>-ю/-у, -ешь, -ет, -ем, -ете, -ют/-ут</em>); 2nd Conj. (<em>-ю/-у, -ишь, -ит, -им, -ите, -ят/-ат</em>). Always write <strong>-шь</strong> with <strong>Ь</strong> for <strong>ты</strong> (<em>чита́ешь, говори́шь</em>).<br>
          4. <strong>Languages &amp; Hyphens:</strong> Never capitalize nationalities or languages; always hyphenate <strong>по-ру́сски, по-англи́йски</strong>.<br>
          5. <strong>Time &amp; Schedule:</strong> Feminine days change <strong>-а → -у</strong> after <strong>в</strong> (<em>в сре́ду, в пя́тницу, в суббо́ту</em>; <strong>во</strong> вто́рник). Parts of the day take no preposition: <em>у́тром, днём, ве́чером, но́чью</em>.
        </div>
      </div>
      <p>Complete all 8 questions below to verify your mastery before entering Module 3 (adjectives and the Russian case system).</p>
    `,
    quiz: [
      { q: "1. Choose the right possessive: «___ окно́» (our window)", options: ["наш", "на́ша", "на́ше"], correct: 2, explain: "«Окно́» is neuter → «на́ше окно́»." },
      { q: "2. Complete: «Они́ хорошо́ ___ по-ру́сски.» (понима́ть)", options: ["понима́ет", "понима́ем", "понима́ют"], correct: 2, explain: "1st conjugation for «они́» → понима́ют." },
      { q: "3. What is the plural of «челове́к» (person)?", options: ["челове́ки", "лю́ди", "де́ти"], correct: 1, explain: "Челове́к → лю́ди (irregular plural)." },
      { q: "4. How do you say 'two books' (кни́га — feminine)?", options: ["два кни́ги", "две кни́ги", "двое кни́ги"], correct: 1, explain: "Number 2 takes the feminine form «две» before feminine nouns." },
      { q: "5. Which spelling of 70 follows the Russian soft-sign rule?", options: ["семдеся́ть", "се́мьдесят", "семна́дцать"], correct: 1, explain: "Tens 50–80 place the soft sign Ь in the middle and none at the end: се́мьдесят." },
      { q: "6. Complete: «Ты хорошо́ ___ по-ру́сски.» (говори́ть)", options: ["говори́ш", "говори́шь", "говори́те"], correct: 1, explain: "The «ты» form of every Russian verb must end with a soft sign: -ишь / -ешь." },
      { q: "7. How do you say 'on Wednesday' (среда́ — feminine)?", options: ["в среда́", "в сре́ду", "во сре́ду"], correct: 1, explain: "Feminine days change -а to -у after «в», and «среда́» shifts its stress to the first syllable: в сре́ду." },
      { q: "8. Which phrase is spelled correctly according to Russian rules?", options: ["Я чита́ю по русски.", "Я чита́ю По-Русски.", "Я чита́ю по-ру́сски."], correct: 2, explain: "Languages are lowercase and adverbs with по- + -и always take a hyphen: по-ру́сски." }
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
      <p>Russian adjectives describe qualities and colors, and they <strong>always agree in gender and number</strong> with the noun they modify. Usually, adjectives stand <strong>before</strong> the noun (<em>но́вый дом</em> — a new house).</p>

      <h2>1. Four Adjective Ending Patterns (Question: Како́й?)</h2>
      <p>To ask <em>"What kind of / Which?"</em>, use <strong>Како́й?</strong> (m.), <strong>Кака́я?</strong> (f.), <strong>Како́е?</strong> (n.), or <strong>Каки́е?</strong> (pl.). Adjective endings follow four predictable stem types:</p>
      <table class="grammar-table">
        <tr><th>Stem Type</th><th>Masculine (Како́й?)</th><th>Feminine (Кака́я?)</th><th>Neuter (Како́е?)</th><th>Plural (Каки́е?)</th></tr>
        <tr><td><strong>Hard Stem</strong><br>(<em>но́вый</em> — new)</td><td>но́в<strong>ый</strong> дом</td><td>но́в<strong>ая</strong> маши́на</td><td>но́в<strong>ое</strong> пальто́</td><td>но́в<strong>ые</strong> кни́ги</td></tr>
        <tr><td><strong>Stressed Ending</strong><br>(<em>большо́й</em> — big)</td><td>больш<strong>о́й</strong> го́род</td><td>больш<strong>а́я</strong> страна́</td><td>больш<strong>о́е</strong> окно́</td><td>больш<strong>и́е</strong> дома́</td></tr>
        <tr><td><strong>Soft Stem</strong><br>(<em>си́ний</em> — dark blue)</td><td>си́н<strong>ий</strong> каранда́ш</td><td>си́н<strong>яя</strong> ру́чка</td><td>си́н<strong>ее</strong> мо́ре</td><td>си́н<strong>ие</strong> глаза́</td></tr>
        <tr><td><strong>7-Letter Stem</strong><br>(<em>ру́сский</em> — Russian)</td><td>ру́сск<strong>ий</strong> язы́к</td><td>ру́сск<strong>ая</strong> ку́хня</td><td>ру́сск<strong>ое</strong> сло́во</td><td>ру́сск<strong>ие</strong> лю́ди</td></tr>
      </table>

      <h2>2. Two Key Spelling Rules for Adjectives</h2>
      <ul>
        <li><strong>The 7-Letter Spelling Rule (Г, К, Х, Ж, Ч, Ш, Щ):</strong> Adjectives whose stem ends in any of these 7 consonants can <strong>never</strong> take <strong>-ый</strong> or <strong>-ые</strong> — they always take <strong>-ий</strong> and <strong>-ие</strong> instead: <strong>ру́сск<u>ий</u> / ру́сск<u>ие</u></strong>, <strong>больш<u>и́е</u></strong> (big), <strong>плох<u>и́е</u></strong> (bad), <strong>дорог<u>и́е</u></strong> (expensive).</li>
        <li><strong>The 5-Letter Spelling Rule (Ж, Ч, Ш, Щ, Ц) in Neuter:</strong> After these 5 consonants, stressed neuter endings take <strong>-о́е</strong> (<strong>больш<u>о́е</u></strong> окно́ — big window), while <strong>unstressed</strong> neuter endings must take <strong>-ее</strong> instead of <em>-ое</em>: <strong>хоро́ш<u>ее</u></strong> у́тро (good morning), <strong>све́ж<u>ее</u></strong> молоко́ (fresh milk).</li>
      </ul>

      <h2>3. Essential Colors &amp; Cultural / Spelling Notes</h2>
      <p><strong>бе́лый</strong> (white), <strong>чёрный</strong> (black), <strong>кра́сный</strong> (red), <strong>си́ний</strong> (dark blue), <strong>голубо́й</strong> (light / sky blue), <strong>зелёный</strong> (green), <strong>жёлтый</strong> (yellow), <strong>кори́чневый</strong> (brown), <strong>се́рый</strong> (grey), <strong>ора́нжевый</strong> (orange).</p>
      <div class="ru-box">
        <div class="ru-word">Cultural &amp; Spelling Tips on Russian Colors:</div>
        <div class="ru-meaning">
          • <strong>Two Separate Blues:</strong> Unlike English, Russian treats <strong>си́ний</strong> (dark/navy blue) and <strong>голубо́й</strong> (light/sky blue) as two completely distinct basic colors, not shades of one color.<br>
          • <strong>Spelling with «Ё»:</strong> Notice that <strong>ч<u>ё</u>рный</strong> (black), <strong>зел<u>ё</u>ный</strong> (green), and <strong>ж<u>ё</u>лтый</strong> (yellow) are all spelled with stressed <strong>ё</strong> (not <em>о</em>) because they relate to root words with <em>е</em> (<em>черне́ть, зе́лень, желте́ть</em>).
        </div>
      </div>
    `,
    quiz: [
      { q: "How do you say 'red book' (кни́га — feminine)?", options: ["кра́сный кни́га", "кра́сная кни́га", "кра́сное кни́га"], correct: 1, explain: "Feminine nouns require the -ая ending: кра́сная кни́га." },
      { q: "How do you say 'good morning' (у́тро — neuter) following the 5-Letter Spelling Rule?", options: ["хоро́шое у́тро", "хоро́шее у́тро", "хоро́шая у́тро"], correct: 1, explain: "After Ж, Ч, Ш, Щ, Ц, unstressed neuter adjective endings must take -ее instead of -ое: хоро́шее у́тро." },
      { q: "Which ending is correct for 'Russian books' (кни́ги — plural)?", options: ["ру́сскые кни́ги", "ру́сские кни́ги", "ру́сский кни́ги"], correct: 1, explain: "By the 7-letter spelling rule, after К we always write И instead of Ы: ру́сские кни́ги." },
      { q: "How does Russian distinguish 'dark blue' and 'light blue'?", options: ["Both use the same word си́ний", "They are two separate basic words: си́ний (dark) and голубо́й (light)", "Light blue is кра́сный"], correct: 1, explain: "Russian has two distinct basic color terms: си́ний (dark blue) and голубо́й (light/sky blue)." }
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
      <p>The <strong>Prepositional Case (Предло́жный паде́ж)</strong> is the only Russian case that is <strong>never used without a preposition</strong>. It answers <strong>Где?</strong> (Where? — static location, with <strong>в</strong> or <strong>на</strong>) and <strong>О ком? / О чём?</strong> (About whom / what? — with <strong>о / об</strong>).</p>

      <h2>1. Complete Noun Endings Table (-Е vs. -И)</h2>
      <table class="grammar-table">
        <tr><th>Noun Type</th><th>Ending</th><th>Examples (Nominative → Prepositional)</th></tr>
        <tr><td>Most Masculine, Feminine (<strong>-а/-я</strong>), &amp; Neuter (<strong>-о/-е</strong>)</td><td><strong>-е</strong></td><td><strong>стол → на столе́</strong> (on the table)<br><strong>Москва́ → в Москве́</strong> (in Moscow)<br><strong>мо́ре → на мо́ре</strong> (at the sea)</td></tr>
        <tr><td>Nouns ending in <strong>-ия, -ий, -ие</strong></td><td><strong>-ии</strong></td><td><strong>Росси́я → в Росси́и</strong> (in Russia)<br><strong>зда́ние → в зда́нии</strong> (in the building)</td></tr>
        <tr><td>Feminine nouns ending in <strong>-ь</strong></td><td><strong>-и</strong></td><td><strong>тетра́дь → в тетра́ди</strong> (in the notebook)<br><strong>пло́щадь → на пло́щади</strong> (on the square)</td></tr>
      </table>

      <h2>2. Special Locative Ending (-У́ / -Ю́) for Location</h2>
      <p>A small group of common masculine nouns takes a stressed <strong>-у́ / -ю́</strong> after <strong>в</strong> or <strong>на</strong> when answering <strong>Где?</strong> (Where?):</p>
      <ul>
        <li><strong>в аэропорту́</strong> (at the airport), <strong>в лесу́</strong> (in the forest), <strong>в саду́</strong> (in the garden)</li>
        <li><strong>на полу́</strong> (on the floor), <strong>на берегу́</strong> (on the shore), <strong>в углу́</strong> (in the corner), <strong>в году́</strong> (in the year)</li>
      </ul>
      <p><em>Note:</em> With the preposition <strong>о</strong> (about), these same words revert to the standard <strong>-е</strong>: <em>чита́ть о ле́се</em> (to read about the forest).</p>

      <h2>3. Preposition Choice: «В» (in/at) vs. «НА» (on/at)</h2>
      <table class="grammar-table">
        <tr><th>Use «В» (Enclosed Spaces &amp; Geography)</th><th>Use «НА» (Open Spaces, Events &amp; Exceptions)</th></tr>
        <tr><td>• Cities &amp; countries: <strong>в Ло́ндоне, в Росси́и</strong><br>• Buildings &amp; rooms: <strong>в до́ме, в о́фисе, в магази́не, в шко́ле, в музе́е</strong></td><td>• Open spaces: <strong>на у́лице</strong> (on the street), <strong>на пло́щади</strong><br>• Events &amp; activities: <strong>на рабо́те</strong> (at work), <strong>на уро́ке</strong> (in class), <strong>на конце́рте</strong><br>• Key exceptions: <strong>на по́чте</strong> (post office), <strong>на вокза́ле</strong> (train station), <strong>на ры́нке</strong> (market)</td></tr>
      </table>

      <h2>4. Spelling Rule: «О» vs. «ОБ» vs. «ОБО» &amp; Pronouns</h2>
      <ul>
        <li><strong>О</strong> is used before consonants and soft vowels <em>е, ё, ю, я</em>: <strong>о кни́ге</strong> (about the book), <strong>о Росси́и</strong>.</li>
        <li><strong>ОБ</strong> is used before hard vowels <strong>а, и, о, у, э</strong>: <strong>об уро́ке</strong> (about the lesson), <strong>об Ита́лии</strong> (about Italy).</li>
        <li><strong>ОБО</strong> is used before consonant clusters: <strong>обо мне́</strong> (about me), <strong>обо всём</strong> (about everything).</li>
      </ul>
      <div class="ru-box">
        <div class="ru-word">Personal Pronouns in the Prepositional Case:</div>
        <div class="ru-meaning"><strong>обо мне</strong> (about me), <strong>о тебе́</strong> (about you), <strong>о нём</strong> (about him), <strong>о ней</strong> (about her), <strong>о нас</strong> (about us), <strong>о вас</strong> (about you pl./pol.), <strong>о них</strong> (about them). Notice how 3rd-person pronouns add <strong>н-</strong> after prepositions!</div>
      </div>
    `,
    quiz: [
      { q: "Complete: «Я живу́ в ___ .» (Ло́ндон)", options: ["Ло́ндон", "Ло́ндоне", "Ло́ндона"], correct: 1, explain: "Standard Prepositional ending is -е: в Ло́ндоне." },
      { q: "How do you say 'in Russia' (Росси́я)?", options: ["в Росси́е", "в Росси́и", "на Росси́и"], correct: 1, explain: "Nouns ending in -ия change to -ии in the Prepositional case: в Росси́и." },
      { q: "Which preposition is required for 'at work' and 'at the post office'?", options: ["в рабо́те, в по́чте", "на рабо́те, на по́чте", "о рабо́те, о по́чте"], correct: 1, explain: "Activities (рабо́та, уро́к) and key exceptions (по́чта, вокза́л) always take «на»." },
      { q: "How do you say 'at the airport' (аэропо́рт) in Russian?", options: ["в аэропо́рте", "в аэропорту́", "на аэропорту́"], correct: 1, explain: "«Аэропо́рт» belongs to the group of masculine nouns taking a stressed -у́ for location: в аэропорту́." }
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
      <p>The <strong>Accusative Case (Вини́тельный паде́ж)</strong> marks the <strong>direct object</strong> of an action — the person or thing directly receiving the verb's action (answering <strong>Кого́?</strong> — Whom? or <strong>Что?</strong> — What?). It follows transitive verbs such as <strong>чита́ть</strong> (to read), <strong>лю́бить</strong> (to love), <strong>знать</strong> (to know), <strong>покупа́ть</strong> (to buy), <strong>ви́деть</strong> (to see), and <strong>слу́шать</strong> (to listen to).</p>

      <h2>1. Complete Accusative Noun Endings</h2>
      <table class="grammar-table">
        <tr><th>Noun Type</th><th>Rule</th><th>Examples (Nominative → Accusative)</th></tr>
        <tr><td><strong>Feminine (-а / -я)</strong><br>(both animate &amp; inanimate)</td><td><strong>-а → -у</strong><br><strong>-я → -ю</strong></td><td><strong>кни́га → Я чита́ю кни́г<u>у</u>.</strong> (book)<br><strong>ма́ма → Я люблю́ ма́м<u>у</u>.</strong> (mom)<br><strong>Росси́я → Я люблю́ Росси́<u>ю</u>.</strong> (Russia)</td></tr>
        <tr><td><strong>Feminine (-ь)</strong></td><td><strong>No change!</strong></td><td><strong>тетра́дь → Я покупа́ю тетра́д<u>ь</u>.</strong> (notebook)<br><strong>соль → Переда́йте сол<u>ь</u>.</strong> (salt)</td></tr>
        <tr><td><strong>Masculine Inanimate &amp; All Neuter</strong></td><td><strong>No change!</strong></td><td><strong>ко́фе → Я пью ко́ф<u>е</u>.</strong> (coffee)<br><strong>письмо́ → Я пишу́ письм<u>о́</u>.</strong> (letter)</td></tr>
        <tr><td><strong>Masculine Animate</strong><br>(people &amp; animals)</td><td>Hard: <strong>+ -а</strong><br>Soft (<strong>-й, -ь</strong>): <strong>-я</strong></td><td><strong>брат → Я зна́ю бра́т<u>а</u>.</strong> (brother)<br><strong>кот → Я ви́жу кот<u>а́</u>.</strong> (cat)<br><strong>учи́тель → Я слу́шаю учи́тел<u>я</u>.</strong> (teacher)</td></tr>
      </table>

      <h2>2. Important Exceptions &amp; Spelling Rules</h2>
      <ul>
        <li><strong>Male Nouns Ending in -а / -я (Па́па, Дя́дя):</strong> Animate masculine nouns ending in <strong>-а / -я</strong> follow the feminine pattern (<strong>-а → -у, -я → -ю</strong>): <strong>Я люблю́ па́п<u>у</u> и де́душк<u>у</u></strong> (I love dad and grandpa).</li>
        <li><strong>Fleeting Vowels in Masculine Animate Nouns:</strong> When adding <strong>-а</strong> to masculine animate nouns ending in <strong>-ец</strong> or <strong>-ок</strong>, the internal vowel drops out: <strong>оте́ц → Я зна́ю отц<u>а́</u></strong> (father), <strong>америка́нец → Я ви́жу америка́нц<u>а</u></strong> (American).</li>
        <li><strong>Personal Pronouns in the Accusative:</strong> You already know these from <em>«Меня́ зову́т...»</em>! Use them after any transitive verb:<br>
        <strong>меня́</strong> (me), <strong>тебя́</strong> (you sg.), <strong>его́</strong> (him/it — pronounced <em>[йиво́]</em>), <strong>её</strong> (her), <strong>нас</strong> (us), <strong>вас</strong> (you pl./pol.), <strong>их</strong> (them).<br>
        <em>Example:</em> <strong>Я ви́жу <u>его́</u> и <u>её</u> ка́ждый день.</strong> (I see him and her every day.)</li>
      </ul>

      <h2>3. Bonus Grammar Link: Location (Где?) vs. Direction (Куда́?)</h2>
      <div class="ru-box">
        <div class="ru-word">Где? (Prepositional) &nbsp;vs.&nbsp; Куда́? (Accusative)</div>
        <div class="ru-meaning">
          With prepositions <strong>в</strong> and <strong>на</strong>, static location takes the <strong>Prepositional Case</strong>, while motion toward a destination (with verbs like <em>иду́</em> — going on foot, <em>е́ду</em> — going by transport) takes the <strong>Accusative Case</strong>:<br>
          • <strong>Где?</strong> Я живу́ в Москв<strong>е́</strong>. (I live in Moscow.) → <strong>Куда́?</strong> Я е́ду в Москв<strong>у́</strong>. (I am going to Moscow.)<br>
          • <strong>Где?</strong> Он рабо́тает в о́фис<strong>е</strong>. (He works in the office.) → <strong>Куда́?</strong> Он идёт в о́фис. (He is going to the office.)
        </div>
      </div>
    `,
    quiz: [
      { q: "Complete: «У́тром я чита́ю ___ .» (газе́та — newspaper)", options: ["газе́та", "газе́ту", "газе́те"], correct: 1, explain: "Feminine -а changes to -у for direct objects in the Accusative: газе́ту." },
      { q: "Complete: «Я хорошо́ зна́ю ___ .» (Ива́н — masculine animate)", options: ["Ива́н", "Ива́на", "Ива́ну"], correct: 1, explain: "Masculine animate nouns (people and animals) take -а / -я in the Accusative case: Ива́на." },
      { q: "Complete: «В магази́не я покупа́ю ___ .» (тетра́дь — feminine noun in -ь)", options: ["тетра́дь", "тетра́дю", "тетра́де"], correct: 0, explain: "Feminine nouns ending in -ь never change in the Accusative case: тетра́дь." },
      { q: "Complete the direction sentence: «За́втра мы е́дем в ___ .» (Москва́)", options: ["Москве́", "Москву́", "Москва́"], correct: 1, explain: "Motion toward a destination (Куда́?) uses в/на + Accusative case: в Москву́." }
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
      <p>Russian past and future tenses are remarkably logical. Unlike the present tense (which changes by person), the <strong>past tense changes only by gender and number</strong>, while the <strong>future tense</strong> uses a single helper verb.</p>

      <h2>1. The Past Tense: Gender &amp; Number Agreement (-Л-)</h2>
      <p>To form the past tense of almost any verb, drop <strong>-ть</strong> from the infinitive and add <strong>-л</strong> (masculine), <strong>-ла</strong> (feminine), <strong>-ло</strong> (neuter), or <strong>-ли</strong> (plural):</p>
      <table class="grammar-table">
        <tr><th>Subject Gender / Number</th><th>Ending</th><th>Examples (чита́ть — to read; быть — to be)</th></tr>
        <tr><td><strong>Masculine</strong> (он, or male <em>я / ты</em>)</td><td><strong>-л</strong></td><td>Он чита́<strong>л</strong>. / Я (m.) бы<strong>л</strong> до́ма.</td></tr>
        <tr><td><strong>Feminine</strong> (она́, or female <em>я / ты</em>)</td><td><strong>-ла</strong></td><td>Она́ чита́<strong>ла</strong>. / Я (f.) бы<strong>ла́</strong> до́ма.</td></tr>
        <tr><td><strong>Neuter</strong> (оно́)</td><td><strong>-ло</strong></td><td>Окно́ бы́<strong>ло</strong> откры́то. (The window was open.)</td></tr>
        <tr><td><strong>Plural</strong> (мы, вы, они́)</td><td><strong>-ли</strong></td><td>Мы / Они́ чита́<strong>ли</strong>. / Вы бы́<strong>ли</strong> в Москве́?</td></tr>
      </table>
      <ul>
        <li><strong>Polite «Вы» Grammar Rule:</strong> Even when addressing <strong>one person</strong> politely with <strong>Вы</strong>, the past-tense verb <strong>ALWAYS takes the plural ending -ли</strong>: <em>А́нна, Вы чита́<u>ли</u> э́ту кни́гу?</em> (Never <em>«Вы читала»</em>!)</li>
        <li><strong>Spelling Rule (Vowel Before -Л-):</strong> The vowel right before <strong>-ть</strong> in the infinitive stays <strong>exactly the same</strong> before <strong>-л-</strong>: <strong>ви́д<u>е</u>ть → ви́д<u>е</u>л</strong> (saw), <strong>слы́ш<u>а</u>ть → слы́ш<u>а</u>л</strong> (heard), <strong>стро́<u>и</u>ть → стро́<u>и</u>л</strong> (built).</li>
      </ul>

      <h2>2. Key Past-Tense Stress Shifts &amp; Irregular Stems</h2>
      <ul>
        <li><strong>Feminine Stress Jump:</strong> Several short one-syllable verbs keep stress on the stem in masculine, neuter, and plural, but jump to <strong>-а́</strong> in the <strong>feminine</strong>:<br>
        <strong>быть:</strong> был, бы́ло, бы́ли → <strong>была́</strong> (she was)<br>
        <strong>жить:</strong> жил, жи́ло, жи́ли → <strong>жила́</strong> (she lived)<br>
        <strong>спать:</strong> спал, спа́ло, спа́ли → <strong>спала́</strong> (she slept)</li>
        <li><strong>Irregular Past Stems (No -Л- in Masculine):</strong> Verbs ending in <strong>-чь</strong> or <strong>-ти</strong> drop <strong>-л</strong> in the masculine singular:<br>
        <strong>мочь</strong> (can/be able) → он <strong>мог</strong>, она́ могла́, они́ могли́<br>
        <strong>идти́</strong> (to go on foot) → он <strong>шёл</strong>, она́ шла, они́ шли</li>
      </ul>

      <h2>3. The Compound Future Tense (Бу́ду + Infinitive)</h2>
      <p>To talk about future actions and plans, conjugate <strong>быть</strong> (to be) and pair it with the <strong>infinitive</strong> of any imperfective verb:</p>
      <div class="ru-box">
        <div class="ru-word">я бу́ду &nbsp;|&nbsp; ты бу́дешь &nbsp;|&nbsp; он/она́ бу́дет &nbsp;|&nbsp; мы бу́дем &nbsp;|&nbsp; вы бу́дете &nbsp;|&nbsp; они́ бу́дут &nbsp;+ Infinitive</div>
        <div class="ru-meaning">
          • <strong>За́втра я бу́ду рабо́тать.</strong> (Tomorrow I will work.)<br>
          • <strong>Мы бу́дем изуча́ть ру́сский язы́к.</strong> (We will study Russian.)
        </div>
      </div>
      <p><strong>Tutor's Warning:</strong> Never conjugate both verbs! Say <strong>я бу́ду чита́ть</strong> (I will read) — never <em>«я буду читаю»</em>. Also remember that while <em>"to be"</em> disappears in the present (<em>Я до́ма</em>), it always appears in the past (<em>Я был / была́ до́ма</em>) and future (<em>Я бу́ду до́ма</em>).</p>
    `,
    quiz: [
      { q: "Complete: «Вчера́ А́нна ___ в теа́тре.» (быть)", options: ["был", "была́", "бы́ли"], correct: 1, explain: "Past tense agrees with gender: Anna (feminine) → была́ (with stressed -а́)." },
      { q: "How do you politely ask one woman 'Did you read this book?' using «Вы»?", options: ["Вы чита́ла э́ту кни́гу?", "Вы чита́ли э́ту кни́гу?", "Вы чита́л э́ту кни́гу?"], correct: 1, explain: "«Вы» always requires the plural ending -ли in the past tense, even when addressing one person politely." },
      { q: "Complete: «За́втра они́ ___ по-ру́сски.» (говори́ть)", options: ["бу́дут говоря́т", "бу́дут говори́ть", "бу́дем говори́ть"], correct: 1, explain: "Compound future pairs conjugated быть (они́ бу́дут) with the unchanged infinitive (говори́ть)." },
      { q: "What is the masculine past-tense form of «идти́» (to go on foot)?", options: ["он идтил", "он шёл", "он шла"], correct: 1, explain: "«Идти́» has an irregular past stem without -л in the masculine: он шёл, она́ шла, они́ шли." }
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
      <p>Ordering food in a Russian café or shopping at a grocery store puts your <strong>Accusative case</strong>, <strong>adjectives</strong>, and <strong>numbers</strong> directly into everyday action.</p>

      <h2>1. Key Food, Drink &amp; Café Vocabulary</h2>
      <ul>
        <li><strong>Drinks:</strong> <strong>вода́</strong> (water), <strong>чай</strong> (tea — <em>чёрный</em> black, <em>зелёный</em> green), <strong>ко́фе</strong> (coffee — masculine!), <strong>сок</strong> (juice), <strong>молоко́</strong> (milk).</li>
        <li><strong>Food:</strong> <strong>хлеб</strong> (bread — <em>бе́лый / чёрный</em>), <strong>сыр</strong> (cheese), <strong>суп</strong> (soup), <strong>сала́т</strong> (salad), <strong>ры́ба</strong> (fish), <strong>мя́со</strong> (meat), <strong>блины́</strong> (pancakes), <strong>макаро́ны</strong> (pasta), <strong>я́блоко</strong> (apple).</li>
        <li><strong>Essential Phrases:</strong> <strong>Мо́жно меню́?</strong> (May I have the menu?), <strong>Принеси́те, пожа́луйста, счёт!</strong> (Bring the bill, please!), <strong>Опла́та ка́ртой</strong> (Card payment).</li>
      </ul>

      <h2>2. How to Order Naturally (Accusative Case in Action)</h2>
      <p>Two phrases sound completely natural in any Russian café — both require the <strong>Accusative Case</strong> for your order (remember: feminine <strong>-а → -у</strong>):</p>
      <ul>
        <li><strong>Да́йте, пожа́луйста, + [Accusative]:</strong> <em>Да́йте, пожа́луйста, вод<strong>у́</strong>, сала́т и ры́б<strong>у</strong>.</em> (Please give me water, a salad, and fish.)</li>
        <li><strong>Я бу́ду + [Accusative]:</strong> Literally <em>"I will [have]..."</em> — the most common way Russians order at a restaurant: <em>Я бу́ду суп и чёрный ко́фе.</em></li>
      </ul>

      <h2>3. Price Grammar: «1 рубль», «2–4 рубля́», «5–20 рубле́й»</h2>
      <p>When asking <strong>Ско́лько э́то сто́ит?</strong> (How much does it cost?), the word <strong>рубль</strong> (ruble) changes its ending depending on the <strong>last digit</strong> of the number:</p>
      <table class="grammar-table">
        <tr><th>Last Digit of Number</th><th>Form of «Рубль»</th><th>Examples</th></tr>
        <tr><td>Ends in <strong>1</strong> (except 11)</td><td><strong>рубль</strong> (Nominative sg.)</td><td>1 <strong>рубль</strong>, 21 <strong>рубль</strong>, 101 <strong>рубль</strong></td></tr>
        <tr><td>Ends in <strong>2, 3, 4</strong> (except 12–14)</td><td><strong>рубля́</strong> (Genitive sg.)</td><td>2 <strong>рубля́</strong>, 3 <strong>рубля́</strong>, 24 <strong>рубля́</strong></td></tr>
        <tr><td>Ends in <strong>5–9, 0</strong>, &amp; all <strong>11–19</strong></td><td><strong>рубле́й</strong> (Genitive pl.)</td><td>5 <strong>рубле́й</strong>, 11 <strong>рубле́й</strong>, 50 <strong>рубле́й</strong>, 100 <strong>рубле́й</strong></td></tr>
      </table>

      <h2>4. Dialogue &amp; Spelling / Pronunciation Rules</h2>
      <div class="ru-box">
        <p><strong>— Здра́вствуйте! Мо́жно меню́?</strong><br>
        <span class="ru-meaning">Hello! May I have the menu?</span></p>
        <p><strong>— Коне́чно, вот меню́. Что вы бу́дете зака́зывать?</strong><br>
        <span class="ru-meaning">Of course, here is the menu. What will you order?</span></p>
        <p><strong>— Я бу́ду зелёный чай, сала́т и ры́бу.</strong><br>
        <span class="ru-meaning">I will have green tea, a salad, and fish.</span></p>
        <p><strong>— Хорошо́. Что́-нибудь ещё?</strong><br>
        <span class="ru-meaning">Certainly. Anything else?</span></p>
        <p><strong>— Нет, спаси́бо. Ско́лько э́то сто́ит? / Принеси́те, пожа́луйста, счёт.</strong><br>
        <span class="ru-meaning">No, thank you. How much does it cost? / Please bring the bill.</span></p>
      </div>
      <ul>
        <li><strong>Hyphen Spelling Rule (-нибудь):</strong> Indefinite particles <strong>-то, -либо, -нибудь</strong> are <strong>ALWAYS attached with a hyphen (-)</strong>: <strong>что́-нибудь</strong> (anything/something — pronounced <em>[што́-нибут’]</em>).</li>
        <li><strong>Consonant Cluster Rule («Счёт» → [щот]):</strong> At the beginning of <strong>счёт</strong> (bill/check), the combination <strong>СЧ</strong> merges into a single soft <strong>[щ]</strong> sound: <em>[щот]</em>.</li>
      </ul>
    `,
    quiz: [
      { q: "How do you ask 'How much does it cost?' in Russian?", options: ["Что э́то?", "Ско́лько э́то сто́ит?", "Где меню́?"], correct: 1, explain: "«Ско́лько э́то сто́ит?» is the standard phrase to ask for a price." },
      { q: "Complete the order: «Я бу́ду ___ и ___ .» (вода́, ры́ба)", options: ["вода́, ры́ба", "во́ду, ры́бу", "воде́, ры́бе"], correct: 1, explain: "After «Я бу́ду» or «Да́йте», feminine nouns in -а change to -у (Accusative case): во́ду, ры́бу." },
      { q: "Which form of «рубль» is correct for the number 24?", options: ["24 рубль", "24 рубля́", "24 рубле́й"], correct: 1, explain: "Numbers ending in 2, 3, or 4 (except 12–14) take «рубля́»: двадцать четыре рубля́." },
      { q: "Which spelling is required for 'anything else?' in Russian?", options: ["Что нибудь ещё?", "Что́-нибудь ещё?", "Чтонибудь ещё?"], correct: 1, explain: "The particle «-нибудь» is always written with a hyphen: что́-нибудь." }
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
    content: `<p>Congratulations on reaching the <strong>Final Level A1 Assessment</strong>! Before taking the exam, review this complete master summary of all grammar, spelling, and pronunciation rules from Modules 1–3:</p>
      <div class="ru-box">
        <div class="ru-word">Level A1 Complete Master Summary (Lessons 1–17)</div>
        <div class="ru-meaning">
          1. <strong>Core Spelling &amp; Sounds:</strong> <strong>7-Letter Rule</strong> (after <em>Г, К, Х, Ж, Ч, Ш, Щ</em> write <strong>И</strong>, never <strong>Ы</strong>); <strong>5-Letter Rule</strong> (after <em>Ж, Ч, Ш, Щ, Ц</em> unstressed endings take <strong>Е</strong>, not <strong>О</strong>). Keep <strong>Ы</strong> hard (<em>блины́, макаро́ны</em>). Unstressed <strong>О → [а]</strong>, <strong>Е/Я → [и]</strong>; <strong>Что</strong> = <em>[што]</em>.<br>
          2. <strong>Nouns, Plurals &amp; Possessives:</strong> Gender by ending (<em>стол</em> m., <em>кни́га</em> f., <em>окно́</em> n.; <em>па́па</em> = m.). Plurals take <strong>-ы/-и</strong> or <strong>-а/-я</strong> (<em>дома́, города́, друзья́, лю́ди, де́ти</em>). Possessives match the owned object (<em>мой / моя́ / моё / мои́</em>).<br>
          3. <strong>Adjectives &amp; Prepositional Case (Где? О чём?):</strong> Adjectives match gender/number (<em>но́вый, но́вая, но́вое, но́вые</em>). Location takes <strong>в / на + Prepositional (-е / -ии / -и)</strong>: <em>в Москве́, в Росси́и, на рабо́те, в аэропорту́</em>.<br>
          4. <strong>Accusative Case (Кого́? Что? Куда́?):</strong> Direct objects &amp; motion destinations change feminine <strong>-а → -у, -я → -ю</strong> (<em>чита́ю кни́гу, е́ду в Москву́</em>) and masculine animate to <strong>-а / -я</strong> (<em>зна́ю бра́та</em>).<br>
          5. <strong>Verbs (Present, Past, Future) &amp; Prices:</strong> Present 1st/2nd conj. (always <strong>-шь</strong> with <strong>Ь</strong> for <em>ты</em>). Past uses <strong>-л / -ла / -ло / -ли</strong> (polite <em>Вы</em> always takes <strong>-ли</strong>). Future = <strong>бу́ду + infinitive</strong>. Prices: <em>1 рубль, 2–4 рубля́, 5–20 рубле́й</em>.
        </div>
      </div>
      <p>Complete all 10 exam questions below to confirm your Level A1 certification and unlock Level A2!</p>
    `,
    quiz: [
      { q: "1. Complete: «Моя́ сестра́ живёт в ___ .» (Пари́ж)", options: ["Пари́ж", "Пари́же", "Пари́жу"], correct: 1, explain: "Prepositional case for static location: в Пари́же." },
      { q: "2. Complete: «Я люблю́ ___ му́зыку.» (класси́ческий)", options: ["класси́ческая", "класси́ческую", "класси́ческое"], correct: 1, explain: "Feminine Accusative ending for adjectives is -ую: класси́ческую му́зыку." },
      { q: "3. Complete: «За́втра мы ___ отдыха́ть.»", options: ["бу́ду", "бу́дем", "бы́ли"], correct: 1, explain: "Compound future tense for «мы»: бу́дем отдыха́ть." },
      { q: "4. Which phrase correctly translates 'in Russia' and 'at work'?", options: ["в Росси́е, в рабо́те", "в Росси́и, на рабо́те", "на Росси́и, на рабо́те"], correct: 1, explain: "Nouns in -ия take -ии (в Росси́и), and activities like рабо́та take «на» (на рабо́те)." },
      { q: "5. Complete the motion sentence: «Ве́чером он идёт в ___ .» (библиоте́ка)", options: ["библиоте́ке", "библиоте́ку", "библиоте́ка"], correct: 1, explain: "Direction (Куда́?) uses в/на + Accusative case: feminine -а changes to -у (в библиоте́ку)." },
      { q: "6. How do you politely ask one person 'Were you in Moscow?' using «Вы»?", options: ["Вы была́ в Москве́?", "Вы бы́ли в Москве́?", "Вы был в Москве́?"], correct: 1, explain: "«Вы» always takes the plural past ending -ли, even when addressing one person." },
      { q: "7. Which spelling follows both the 5-Letter Rule and Russian capitalization rules?", options: ["хоро́шое у́тро По-Ру́сски", "хоро́шее у́тро по-ру́сски", "хоро́шее у́тро по русски"], correct: 1, explain: "Unstressed neuter after Ш takes -ее (хоро́шее), and adverbs with по- + -и take a hyphen (по-ру́сски)." },
      { q: "8. Which form of «рубль» is required for the price 43?", options: ["со́рок три рубль", "со́рок три рубля́", "со́рок три рубле́й"], correct: 1, explain: "Numbers ending in 2, 3, or 4 (except 12–14) take «рубля́»." },
      { q: "9. What is the correct plural of «кни́га» (book) and «челове́к» (person)?", options: ["кни́гы, челове́ки", "кни́ги, лю́ди", "кни́ги, де́ти"], correct: 1, explain: "«Кни́ги» follows the 7-letter rule (И after К), and «лю́ди» is the irregular plural of челове́к." },
      { q: "10. How is the sentence «Что ты делаешь?» pronounced naturally?", options: ["chto ty de-la-yesh", "shto ty DYE-la-yesh", "kto ty DYE-la-yesh"], correct: 1, explain: "«Что» is always pronounced [што] (shto), and «делаешь» keeps its mandatory soft sign -шь." }
    ]
  }
];
