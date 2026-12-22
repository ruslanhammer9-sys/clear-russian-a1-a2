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
      <p>The <strong>Genitive Case (Роди́тельный паде́ж — Кого́? Чего́?)</strong> is the workhorse of Russian grammar. You need it every time you express <strong>absence</strong> (<em>нет</em>), <strong>possession</strong> (<em>"of" / "'s"</em>), <strong>origin</strong> (<em>из / с / от</em>), and <strong>quantities with numbers</strong>.</p>

      <h2>1. Genitive Singular Endings &amp; Spelling Rules</h2>
      <table class="grammar-table">
        <tr><th>Gender &amp; Stem</th><th>Ending</th><th>Examples (Nominative → Genitive)</th></tr>
        <tr><td><strong>Masculine &amp; Neuter</strong> (Hard)</td><td><strong>-а</strong></td><td>брат → нет бра́т<strong>а</strong> (brother), окно́ → нет окн<strong>а́</strong> (window)</td></tr>
        <tr><td><strong>Masculine &amp; Neuter</strong> (Soft: <strong>-й, -ь, -е</strong>)</td><td><strong>-я</strong></td><td>чай → ча́шка ча́<strong>я</strong> (tea), слова́рь → нет словар<strong>я́</strong>, мо́ре → о́коло мо́р<strong>я</strong></td></tr>
        <tr><td><strong>Feminine</strong> (Hard)</td><td><strong>-ы</strong></td><td>вода́ → стака́н вод<strong>ы́</strong> (water), маши́на → нет маши́н<strong>ы</strong> (car)</td></tr>
        <tr><td><strong>Feminine</strong> (Soft: <strong>-я, -ь</strong>) &amp; <strong>7-Letter Rule</strong></td><td><strong>-и</strong></td><td>неде́ля → по́сле неде́л<strong>и</strong>, ночь → до но́ч<strong>и</strong>,<br>кни́га → нет кни́г<strong>и</strong> (7-letter rule: И after К/Г/Х/Ж/Ч/Ш/Щ!)</td></tr>
      </table>
      <ul>
        <li><strong>Special Neuter Nouns in -мя (Вре́мя, И́мя):</strong> Nouns ending in <strong>-мя</strong> insert <strong>-ен-</strong> before taking <strong>-и</strong>: <strong>вре́мя → У меня́ нет вре́м<u>ени</u></strong> (I have no time).</li>
        <li><strong>Possession ("Of" / "'s"):</strong> Unlike English, Russian puts the owner <strong>second</strong> in the Genitive case: <strong>маши́на бра́та</strong> (the brother's car — literally <em>"car of brother"</em>), <strong>це́нтр го́рода</strong> (the city center).</li>
      </ul>

      <h2>2. Presence vs. Absence: «У меня́ есть» vs. «У меня́ нет»</h2>
      <div class="ru-box">
        <div class="ru-word">Есть + Nominative &nbsp;|&nbsp; Нет + Genitive</div>
        <div class="ru-meaning">
          • <strong>У меня́ есть сестра́.</strong> (I have a sister — Nominative) → <strong>У меня́ нет сестры́.</strong> (I don't have a sister — Genitive)<br>
          • <strong>У него́ есть вре́мя.</strong> (He has time) → <strong>У него́ нет вре́мени.</strong> (He has no time)<br>
          • <strong>Pronouns after «У»:</strong> <strong>у меня́, у тебя́, у него́</strong> (<em>[у ниво́]</em>), <strong>у неё, у нас, у вас, у них</strong> (3rd-person pronouns add <strong>н-</strong> after prepositions!).
        </div>
      </div>

      <h2>3. Counting Rules (1, 2–4, 5+) &amp; Basic Genitive Plural</h2>
      <p>Russian nouns change their case depending on the <strong>final digit</strong> of the number before them (as well as quantity words like <strong>мно́го</strong> — many/much, <strong>ма́ло</strong> — few/little, <strong>ско́лько</strong> — how many):</p>
      <table class="grammar-table">
        <tr><th>Quantity</th><th>Required Case</th><th>Examples</th></tr>
        <tr><td>Ends in <strong>1</strong> (except 11)</td><td>Nominative Singular</td><td><strong>оди́н час</strong> (1 hour), <strong>одна́ мину́та</strong> (1 minute)</td></tr>
        <tr><td>Ends in <strong>2, 3, 4</strong> (except 12–14)</td><td>Genitive Singular</td><td><strong>два часа́</strong> (2 hours), <strong>три мину́ты</strong> (3 minutes)</td></tr>
        <tr><td>Ends in <strong>5–9, 0</strong>, all <strong>11–19</strong>, &amp; <strong>мно́го / ма́ло</strong></td><td>Genitive Plural</td><td>• Masc. hard adds <strong>-ов</strong>: <strong>пять часо́в</strong> (5 hours), <strong>мно́го домо́в</strong><br>• Masc. soft/hushing adds <strong>-ей</strong>: <strong>де́сять рубле́й</strong> (10 rubles)<br>• Fem. (-а) &amp; Neut. (-о) drop ending (<strong>Zero Ending</strong>): <strong>пять мину́т</strong>, <strong>мно́го книг</strong>, <strong>пять о́кон</strong> (fleeting <em>о</em>)</td></tr>
      </table>

      <h2>4. Essential Genitive Prepositions &amp; Origin Pairs</h2>
      <ul>
        <li><strong>Origin ("From" — paired with В / НА / К):</strong> <strong>из</strong> (from inside — paired with <em>в</em>: <em>из Москвы́, из Росси́и</em>), <strong>с</strong> (from an event/open space — paired with <em>на</em>: <em>с рабо́ты, с уро́ка</em>), <strong>от</strong> (from a person — paired with <em>к</em>: <em>от врача́, от дру́га</em>).</li>
        <li><strong>Other Core Prepositions:</strong> <strong>без</strong> (without — <em>ко́фе без са́хара</em>), <strong>для</strong> (for — <em>пода́рок для ма́мы</em>), <strong>до</strong> (until/before — <em>до обе́да</em>), <strong>по́сле</strong> (after — <em>по́сле рабо́ты</em>), <strong>о́коло</strong> (near/around — <em>о́коло до́ма</em>).</li>
      </ul>
    `,
    quiz: [
      { q: "Complete: «У меня́ нет ___ .» (маши́на — car)", options: ["маши́на", "маши́ну", "маши́ны"], correct: 2, explain: "After «нет» we use the Genitive case: маши́на → маши́ны." },
      { q: "Choose the right form: «Три ___» (час — hour)", options: ["час", "часа́", "часо́в"], correct: 1, explain: "Numbers 2, 3, 4 require Genitive singular: три часа́." },
      { q: "How do you say 'I have no time' (вре́мя) in Russian?", options: ["У меня́ нет вре́мя.", "У меня́ нет вре́мени.", "У меня́ нет вре́мы."], correct: 1, explain: "Neuter nouns in -мя add -ен- before taking -и in the Genitive: нет вре́мени." },
      { q: "Which preposition pairs with «на рабо́ту» to mean 'from work'?", options: ["из рабо́ты", "с рабо́ты", "от рабо́ты"], correct: 1, explain: "Nouns that take «на» for location/direction (на рабо́те / на рабо́ту) always take «с» for origin: с рабо́ты." }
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
      <p>The <strong>Dative Case (Да́тельный паде́ж — Кому́? Чему́?)</strong> marks the <strong>indirect object / recipient</strong> of an action (<em>"to"</em> or <em>"for"</em> someone). Beyond giving and calling, Russian uses the Dative case constantly to state <strong>age</strong>, express <strong>feelings and needs</strong>, and say <strong>"I like"</strong>.</p>

      <h2>1. Singular Noun Endings &amp; Personal Pronouns</h2>
      <table class="grammar-table">
        <tr><th>Noun Type</th><th>Ending</th><th>Examples (Nominative → Dative)</th></tr>
        <tr><td><strong>Masculine &amp; Neuter</strong> (Hard)</td><td><strong>-у</strong></td><td>брат → дать бра́т<strong>у</strong>, окно́ → подойти́ к окн<strong>у́</strong></td></tr>
        <tr><td><strong>Masculine &amp; Neuter</strong> (Soft: <strong>-й, -ь, -е, -ие</strong>)</td><td><strong>-ю</strong></td><td>учи́тель → звони́ть учи́тел<strong>ю</strong>, мо́ре → к мо́р<strong>ю</strong>, зда́ние → к зда́н<strong>ию</strong></td></tr>
        <tr><td><strong>Feminine</strong> (<strong>-а / -я</strong>)</td><td><strong>-е</strong></td><td>ма́ма → звони́ть ма́м<strong>е</strong>, сестра́ → писа́ть сестр<strong>е́</strong></td></tr>
        <tr><td><strong>Feminine</strong> (<strong>-ия</strong> &amp; <strong>-ь</strong>)</td><td><strong>-и</strong></td><td>Мари́я → подари́ть Мари́<strong>и</strong>, ночь → к но́ч<strong>и</strong><br><em>Note:</em> <strong>мать → ма́тери</strong>, <strong>дочь → до́чери</strong> (insert <strong>-ер-</strong>)</td></tr>
      </table>
      <ul>
        <li><strong>Dative Pronouns:</strong> <strong>мне</strong> (to me), <strong>тебе́</strong> (to you sg.), <strong>ему́</strong> (to him/it), <strong>ей</strong> (to her), <strong>нам</strong> (to us), <strong>вам</strong> (to you pl./pol.), <strong>им</strong> (to them).</li>
        <li><strong>Preposition Rule (Adding «Н-»):</strong> After prepositions like <strong>к</strong> (toward) or <strong>по</strong> (along/by), 3rd-person pronouns add <strong>н-</strong>: <em>Я иду́ <strong>к нему́ / к ней / к ним</strong></em> (I am going to see him / her / them).</li>
      </ul>

      <h2>2. Stating Age: «Год», «Го́да», «Лет»</h2>
      <p>To state someone's age, put the person in the <strong>Dative Case</strong> and choose the word for <em>"years"</em> based on the <strong>last digit</strong> of the number:</p>
      <table class="grammar-table">
        <tr><th>Age Number Ends In...</th><th>Word for «Years»</th><th>Examples</th></tr>
        <tr><td><strong>1</strong> (except 11)</td><td><strong>год</strong></td><td>Ему́ <strong>21 год</strong>. (He is 21.) / Ей <strong>31 год</strong>. (She is 31.)</td></tr>
        <tr><td><strong>2, 3, 4</strong> (except 12–14)</td><td><strong>го́да</strong></td><td>Мне <strong>22 го́да</strong>. (I am 22.) / Сы́ну <strong>4 го́да</strong>. (My son is 4.)</td></tr>
        <tr><td><strong>5–9, 0</strong>, &amp; all <strong>11–19</strong></td><td><strong>лет</strong></td><td>Мне <strong>30 лет</strong>. (I am 30.) / Вам <strong>18 лет</strong>. (You are 18.)</td></tr>
      </table>

      <h2>3. Expressing Feelings, Needs &amp; «Мне нра́вится»</h2>
      <div class="ru-box">
        <div class="ru-word">Мне хо́лодно. &nbsp;|&nbsp; Нам ну́жно идти́. &nbsp;|&nbsp; Мне нра́вится Москва́.</div>
        <div class="ru-meaning">I am cold. (Literally: "To me [it is] cold.") | We need to go. | I like Moscow.</div>
      </div>
      <ul>
        <li><strong>Feelings &amp; States (Dative + Adverb):</strong> <strong>Мне хо́лодно / жа́рко</strong> (I am cold / hot), <strong>Мне интере́сно / ску́чно</strong> (I am interested / bored), <strong>Мне тру́дно / легко́</strong> (It is hard / easy for me).</li>
        <li><strong>Necessity &amp; Permission:</strong> <strong>Мне ну́жно / на́до + infinitive</strong> (I need to...), <strong>Мне мо́жно + infinitive</strong> (I am allowed / may I...), <strong>Мне нельзя́ + infinitive</strong> (I must not / am not allowed to...).</li>
        <li><strong>«Нра́вится» vs. «Нра́вятся» (To Like):</strong> In Russian, the liked object is the grammatical subject! Use singular <strong>нра́вится</strong> for a singular noun or verb (<em>Мне нра́вится э́тот го́род</em>), and plural <strong>нра́вятся</strong> for plural nouns (<em>Мне нра́вятся э́ти уро́ки</em>).</li>
      </ul>

      <h2>4. Core Dative Verbs &amp; Prepositions («К» and «ПО»)</h2>
      <ul>
        <li><strong>Verbs Taking Dative (No Preposition):</strong> <strong>звони́ть</strong> (to call — <em>звони́ть дру́гу</em>), <strong>помога́ть</strong> (to help — <em>помога́ть ма́ме</em>), <strong>дари́ть</strong> (to gift), <strong>писа́ть / отвеча́ть</strong> (to write/reply to), <strong>сове́товать</strong> (to advise).</li>
        <li><strong>Preposition «К» (Toward a Person or Place):</strong> <em>идти́ <strong>к врачу́</strong></em> (to go to the doctor's), <em>подойти́ <strong>к окну́</strong></em> (to walk up to the window).</li>
        <li><strong>Preposition «ПО» (Along, By Means Of, Subject):</strong> <em>гуля́ть <strong>по го́роду</strong></em> (to walk around the city), <em>говори́ть <strong>по телефо́ну</strong></em> (to talk on the phone), <em>у́рок <strong>по ру́сскому языку́</strong></em> (a lesson in Russian).</li>
      </ul>
    `,
    quiz: [
      { q: "Complete: «___ два́дцать пять лет.» (She is 25 years old)", options: ["Она́", "Её", "Ей"], correct: 2, explain: "Age requires the Dative pronoun: Ей 25 лет." },
      { q: "Complete: «Я звоню́ ___ .» (ма́ма)", options: ["ма́ма", "ма́ме", "ма́му"], correct: 1, explain: "Звони́ть (to call) takes the Dative case: ма́ме." },
      { q: "Choose the right word for age: «Моему́ бра́ту 23 ___ .»", options: ["год", "го́да", "лет"], correct: 1, explain: "Numbers ending in 2, 3, or 4 (except 12–14) take «го́да»: двадцать три го́да." },
      { q: "Complete: «Мне о́чень ___ э́ти но́вые кни́ги.» (нра́виться)", options: ["нра́вится", "нра́вятся", "нра́влюсь"], correct: 1, explain: "Since «э́ти но́вые кни́ги» is plural, the verb agrees in the plural: нра́вятся." }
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
      <p>The <strong>Instrumental Case (Твори́тельный паде́ж — Кем? Чем? С кем?)</strong> answers <em>"With whom?"</em> and <em>"By means of what?"</em>. It is used for companionship (<strong>с / со</strong>), instruments/tools, professions after verbs like <em>быть / рабо́тать / стать</em>, and spatial prepositions.</p>

      <h2>1. Complete Singular Endings &amp; The 5-Letter Spelling Rule</h2>
      <table class="grammar-table">
        <tr><th>Noun Type</th><th>Ending</th><th>Examples (Nominative → Instrumental)</th></tr>
        <tr><td><strong>Masculine &amp; Neuter</strong> (Hard)</td><td><strong>-ом</strong></td><td>друг → с дру́г<strong>ом</strong>, молоко́ → с молок<strong>о́м</strong></td></tr>
        <tr><td><strong>Masculine &amp; Neuter</strong> (Soft: <strong>-й, -ь, -е</strong>)</td><td><strong>-ем</strong> (stressed <strong>-ём</strong>)</td><td>чай → с ча́<strong>ем</strong>, мо́ре → с мо́р<strong>ем</strong>, слова́рь → со словар<strong>ём</strong></td></tr>
        <tr><td><strong>Feminine</strong> (Hard <strong>-а</strong>)</td><td><strong>-ой</strong></td><td>ма́ма → с ма́м<strong>ой</strong>, вода́ → с вод<strong>о́й</strong></td></tr>
        <tr><td><strong>Feminine</strong> (Soft <strong>-я</strong>)</td><td><strong>-ей</strong> (stressed <strong>-ёй</strong>)</td><td>Мари́я → с Мари́<strong>ей</strong>, земля́ → с земл<strong>ёй</strong></td></tr>
        <tr><td><strong>Feminine</strong> (Ending in <strong>-ь</strong>)</td><td><strong>-ью</strong> (keeps <strong>Ь</strong>)</td><td>соль → с со́л<strong>ью</strong>, ночь → но́ч<strong>ью</strong>, дочь → с до́чер<strong>ью</strong></td></tr>
      </table>
      <ul>
        <li><strong>The 5-Letter Spelling Rule (Ж, Ч, Ш, Щ, Ц):</strong> After these 5 consonants, stressed endings take <strong>-о́м / -о́й</strong> (<em>с врач<strong>о́м</strong>, с нож<strong>о́м</strong></em>), while <strong>unstressed</strong> endings must take <strong>-ем / -ей</strong> instead of <em>-ом / -ой</em>: <strong>с му́ж<u>ем</u></strong> (with husband), <strong>с Ната́ш<u>ей</u></strong> (with Natasha), <strong>с при́нц<u>ем</u></strong> (with prince).</li>
        <li><strong>Spelling Rule (Preposition «Со» instead of «С»):</strong> Before consonant clusters starting with <strong>с, з, ш, ж</strong> or words like <em>мной, всём</em>, the preposition <strong>с</strong> adds a fleeting <strong>о</strong> → <strong>со</strong>: <strong>со мной</strong> (with me), <strong>со словарём</strong> (with a dictionary), <strong>со вре́менем</strong> (over time).</li>
        <li><strong>Instrumental Pronouns (With «С / Со»):</strong> <strong>со мной</strong> (with me), <strong>с тобо́й</strong> (with you sg.), <strong>с ним</strong> (with him), <strong>с ней</strong> (with her), <strong>с на́ми</strong> (with us), <strong>с ва́ми</strong> (with you pl./pol.), <strong>с ни́ми</strong> (with them).</li>
      </ul>

      <h2>2. Professions: Present Tense vs. Past / Future / «Рабо́тать»</h2>
      <div class="ru-box">
        <div class="ru-word">Present: Он врач. (Nominative) &nbsp;|&nbsp; Past/Future: Он был врачо́м / ста́нет врачо́м. (Instrumental)</div>
        <div class="ru-meaning">In the present tense with zero <em>"to be"</em>, professions take the Nominative case. Whenever you use <strong>был / бу́дет</strong> (was / will be), <strong>рабо́тать</strong> (to work as), or <strong>стать</strong> (to become), the profession shifts to the <strong>Instrumental Case</strong>: <em>Мой оте́ц рабо́тает инжене́ром.</em></div>
      </div>

      <h2>3. Core Verbs &amp; Spatial Prepositions Taking Instrumental</h2>
      <ul>
        <li><strong>Tool / Means (No Preposition!):</strong> Unlike English <em>"with a pen"</em>, Russian uses the bare Instrumental case without <strong>с</strong> for tools and transport: <strong>писа́ть ру́чкой</strong> (to write with a pen), <strong>есть ло́жкой</strong> (to eat with a spoon), <strong>е́хать по́ездом</strong> (to go by train).</li>
        <li><strong>Verbs of Interest &amp; Study (No Preposition):</strong> <strong>занима́ться спо́ртом / ру́сским языко́м</strong> (to do sports / study Russian), <strong>интересова́ться исто́рией / му́зыкой</strong> (to be interested in history / music).</li>
        <li><strong>Location Prepositions (Где?):</strong> <strong>ря́дом с</strong> (next to — <em>ря́дом с до́мом</em>), <strong>над</strong> (above), <strong>под</strong> (under — <em>под столо́м</em>), <strong>пе́ред</strong> (in front of), <strong>за</strong> (behind), <strong>ме́жду</strong> (between).</li>
      </ul>
    `,
    quiz: [
      { q: "How do you say 'tea with lemon' (лимо́н)?", options: ["чай с лимо́н", "чай с лимо́ном", "чай с лимо́не"], correct: 1, explain: "Masculine hard-stem nouns take -ом in the Instrumental case: с лимо́ном." },
      { q: "Complete: «Я гуля́ю в па́рке с ___ .» (Ната́ша — 5-Letter Spelling Rule)", options: ["Ната́шой", "Ната́шей", "Ната́шу"], correct: 1, explain: "After Ш, unstressed Instrumental endings take -ей instead of -ой: с Ната́шей." },
      { q: "Complete: «В про́шлом году́ он был ___ .» (студе́нт)", options: ["студе́нт", "студе́нтом", "студе́нта"], correct: 1, explain: "After past/future forms of быть (был / бу́дет) or рабо́тать, professions take the Instrumental case: студе́нтом." },
      { q: "How do you say 'with me' in Russian?", options: ["с мной", "со мной", "со меня́"], correct: 1, explain: "Before the consonant cluster «мн-», the preposition «с» adds «о»: со мной." }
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
      <p>Russian hospitality has rich social traditions. Notice how two cases work together in everyday etiquette: <strong>congratulations</strong> use the <strong>Instrumental Case</strong> (short for <em>Поздравля́ю вас с...</em>), while <strong>wishes</strong> use the <strong>Genitive Case</strong> (short for <em>Жела́ю вам...</em>).</p>

      <h2>1. Congratulations: «С / Со + Instrumental Case»</h2>
      <table class="grammar-table">
        <tr><th>Russian Wish</th><th>Meaning</th><th>Grammar &amp; Spelling Note</th></tr>
        <tr><td><strong>С днём рожде́ния!</strong></td><td>Happy Birthday!</td><td><strong>день → днём</strong> (Instrumental); lowercase <strong>д</strong>!</td></tr>
        <tr><td><strong>С Но́вым го́дом!</strong></td><td>Happy New Year!</td><td><strong>Но́вый год → Но́вым го́дом</strong> (capital <strong>Н</strong> only on 1st word)</td></tr>
        <tr><td><strong>С Рождество́м!</strong></td><td>Merry Christmas!</td><td><strong>Рождество́ → Рождество́м</strong> (capital <strong>Р</strong>)</td></tr>
        <tr><td><strong>С пра́здником!</strong></td><td>Happy Holiday!</td><td>Silent <strong>д</strong> in spelling: <em>пра́з<strong>д</strong>ник</em> → pronounced <em>[пра́зник]</em></td></tr>
        <tr><td><strong>С удово́льствием!</strong></td><td>With pleasure!</td><td><strong>удово́льствие → удово́льствием</strong></td></tr>
      </table>
      <p><strong>Orthography Rule (Holiday Capitalization):</strong> In official Russian holiday names, <strong>only the first word</strong> (or a proper name) is capitalized: <strong>Но́вый год</strong>, <strong>Рождество́</strong>. Personal milestones like <strong>день рожде́ния</strong> (birthday) are written in <strong>lowercase</strong>.</p>

      <h2>2. Good Wishes: «Жела́ю + Genitive Case»</h2>
      <p>When wishing someone something good, Russian drops the verb <em>жела́ю</em> (I wish [you]) and keeps the noun phrase in the <strong>Genitive Case</strong>:</p>
      <ul>
        <li><strong>Прия́тного аппети́та!</strong> — Bon appétit! / Enjoy your meal! (<em>-ого</em> pronounced <em>[-ава]</em>)</li>
        <li><strong>Счастли́вого пути́!</strong> — Have a safe trip! (Silent <strong>т</strong> in <em>счас<strong>т</strong>ли́вого</em> → pronounced <em>[щисли́вава]</em>)</li>
        <li><strong>Сча́стья, здоро́вья и уда́чи!</strong> — [I wish you] happiness, health, and good luck!</li>
      </ul>

      <h2>3. Dialogue &amp; Russian Hospitality Etiquette</h2>
      <div class="ru-box">
        <p><strong>— Проходи́те, пожа́луйста! Бу́дьте как до́ма! Вот та́почки.</strong><br>
        <span class="ru-meaning">Come on in, please! Make yourself at home! Here are slippers.</span></p>
        <p><strong>— Спаси́бо! Э́то вам к ча́ю.</strong><br>
        <span class="ru-meaning">Thank you! This is for you to have with tea.</span></p>
        <p><strong>— Ой, спаси́бо большо́е! Угоща́йтесь! Хоти́те чай с пиро́жным?</strong><br>
        <span class="ru-meaning">Oh, thank you very much! Help yourself! Would you like tea with pastry?</span></p>
        <p><strong>— С удово́льствием! Како́й вку́сный торт!</strong><br>
        <span class="ru-meaning">With pleasure! What a delicious cake!</span></p>
      </div>
      <ul>
        <li><strong>Shoes Off &amp; Slippers (Та́почки):</strong> In Russia, guests always take off their outdoor shoes at the entrance, and hosts provide clean indoor slippers (<strong>та́почки</strong>).</li>
        <li><strong>Never Come Empty-Handed:</strong> When invited to a Russian home, always bring a small treat for tea (<strong>к ча́ю</strong>) — such as cake (<em>торт</em>), chocolates (<em>конфе́ты</em>), pastries, or flowers (an <strong>odd</strong> number of flowers; even numbers are only for funerals!).</li>
        <li><strong>Toast Myth («На здоро́вье!» vs. «За здоро́вье!»):</strong> Contrary to Hollywood movies, Russians <strong>never</strong> say <em>«На здоро́вье!»</em> as a drinking toast! <strong>На здоро́вье!</strong> means <em>"You're welcome (for the food)"</em> after a meal. For a toast, say <strong>За ва́ше здоро́вье!</strong> (To your health!) or <strong>За нас!</strong> (To us!).</li>
      </ul>
    `,
    quiz: [
      { q: "Which phrase means 'Happy Birthday!'?", options: ["С Но́вым го́дом!", "С днём рожде́ния!", "С удово́льствием!"], correct: 1, explain: "«С днём рожде́ния!» uses the Instrumental case (день → днём) and is written in lowercase." },
      { q: "Which case is used in «Прия́тного аппети́та!» and «Счастли́вого пути́!»?", options: ["Instrumental Case", "Genitive Case (short for Жела́ю вам...)", "Prepositional Case"], correct: 1, explain: "Good wishes drop the verb жела́ю (I wish) and put the wish in the Genitive case." },
      { q: "Which letter is silent in the spelling of «пра́здник» (holiday)?", options: ["з", "д", "н"], correct: 1, explain: "«Пра́здник» is spelled with д (from пра́зден), but pronounced [пра́зник]." },
      { q: "What does «На здоро́вье!» actually mean in authentic Russian etiquette?", options: ["Cheers! (a drinking toast)", "You're welcome / Eat well (said by a host after someone thanks them for food)", "Happy Birthday!"], correct: 1, explain: "«На здоро́вье!» is a reply to «Спаси́бо» for a meal; a toast is «За ва́ше здоро́вье!»." }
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
      <p>Use this master navigator to see how Russian nouns and personal pronouns transform across all <strong>six grammatical cases</strong> depending on gender, animacy, and spelling rules.</p>

      <h2>1. Master Noun Declension Table (All 3 Genders)</h2>
      <table class="grammar-table">
        <tr><th>Case &amp; Questions</th><th>Masc. Inanimate<br>(<strong>стол</strong> — table)</th><th>Masc. Animate<br>(<strong>брат</strong> — brother)</th><th>Feminine<br>(<strong>сестра́</strong> — sister)</th><th>Neuter<br>(<strong>окно́</strong> — window)</th></tr>
        <tr><td><strong>1. Nominative</strong><br>(Кто? Что?)</td><td>стол</td><td>брат</td><td>сестр<strong>а́</strong></td><td>окн<strong>о́</strong></td></tr>
        <tr><td><strong>2. Genitive</strong><br>(Кого́? Чего́?)</td><td>стол<strong>а́</strong></td><td>бра́т<strong>а</strong></td><td>сестр<strong>ы́</strong></td><td>окн<strong>а́</strong></td></tr>
        <tr><td><strong>3. Dative</strong><br>(Кому́? Чему́?)</td><td>стол<strong>у́</strong></td><td>бра́т<strong>у</strong></td><td>сестр<strong>е́</strong></td><td>окн<strong>у́</strong></td></tr>
        <tr><td><strong>4. Accusative</strong><br>(Кого́? Что?)</td><td>стол<br><em>(= Nom.)</em></td><td>бра́т<strong>а</strong><br><em>(= Gen.)</em></td><td>сестр<strong>у́</strong></td><td>окн<strong>о́</strong><br><em>(= Nom.)</em></td></tr>
        <tr><td><strong>5. Instrumental</strong><br>(Кем? Чем? С кем?)</td><td>стол<strong>о́м</strong></td><td>с бра́т<strong>ом</strong></td><td>с сестр<strong>о́й</strong></td><td>окн<strong>о́м</strong></td></tr>
        <tr><td><strong>6. Prepositional</strong><br>(Где? О ком? О чём?)</td><td>на стол<strong>е́</strong></td><td>о бра́т<strong>е</strong></td><td>о сестр<strong>е́</strong></td><td>на окн<strong>е́</strong></td></tr>
      </table>

      <h2>2. Personal Pronouns Across All 6 Cases</h2>
      <table class="grammar-table">
        <tr><th>Nom.</th><th>Gen. (у...)</th><th>Dat. (к...)</th><th>Acc.</th><th>Inst. (с...)</th><th>Prep. (о...)</th></tr>
        <tr><td><strong>я</strong></td><td>меня́</td><td>мне</td><td>меня́</td><td>(со) мной</td><td>обо мне</td></tr>
        <tr><td><strong>ты</strong></td><td>тебя́</td><td>тебе́</td><td>тебя́</td><td>(с) тобо́й</td><td>о тебе́</td></tr>
        <tr><td><strong>он / оно́</strong></td><td>его́ (у <strong>н</strong>его́)</td><td>ему́ (к <strong>н</strong>ему́)</td><td>его́</td><td>им (с <strong>н</strong>им)</td><td>о <strong>н</strong>ём</td></tr>
        <tr><td><strong>она́</strong></td><td>её (у <strong>н</strong>её)</td><td>ей (к <strong>н</strong>ей)</td><td>её</td><td>ей (с <strong>н</strong>ей)</td><td>о <strong>н</strong>ей</td></tr>
        <tr><td><strong>мы</strong></td><td>нас</td><td>нам</td><td>нас</td><td>(с) на́ми</td><td>о нас</td></tr>
        <tr><td><strong>вы</strong></td><td>вас</td><td>вам</td><td>вас</td><td>(с) ва́ми</td><td>о вас</td></tr>
        <tr><td><strong>они́</strong></td><td>их (у <strong>н</strong>их)</td><td>им (к <strong>н</strong>им)</td><td>их</td><td>и́ми (с <strong>н</strong>ими)</td><td>о <strong>н</strong>их</td></tr>
      </table>

      <h2>3. Four Universal Case Spelling &amp; Pronunciation Laws</h2>
      <div class="ru-box">
        <div class="ru-word">Check These 4 Rules Whenever You Decline Any Word:</div>
        <div class="ru-meaning">
          1. <strong>7-Letter Rule (Г, К, Х, Ж, Ч, Ш, Щ):</strong> Never write <strong>Ы</strong> after these 7 letters — always write <strong>И</strong> (e.g., Genitive <em>кни́г<strong>и</strong></em>, not <em>«книгы»</em>).<br>
          2. <strong>5-Letter Rule (Ж, Ч, Ш, Щ, Ц):</strong> Stressed endings take <strong>О</strong> (<em>с врач<strong>о́м</strong></em>), while unstressed endings take <strong>Е</strong> (<em>с му́ж<strong>ем</strong>, с Ната́ш<strong>ей</strong></em>).<br>
          3. <strong>«-И» Instead of «-Е» in Dative &amp; Prepositional:</strong> Nouns ending in <strong>-ия, -ий, -ие</strong> take <strong>-ии</strong> (<em>в Росси́<strong>и</strong>, к Мари́<strong>и</strong></em>), and feminine nouns in <strong>-ь</strong> take <strong>-и</strong> (<em>в тетра́д<strong>и</strong>, о но́ч<strong>и</strong></em>).<br>
          4. <strong>Pronouncing «-ОГО / -ЕГО» as «-ово / -ево»:</strong> In pronouns and adjectives, <strong>Г</strong> in Genitive/Accusative endings is always pronounced <strong>[в]</strong>: <strong>его́</strong> → <em>[йиво́]</em>, <strong>ничего́</strong> → <em>[ничиво́]</em>.
        </div>
      </div>
    `,
    quiz: [
      { q: "Which case is used in «Я ду́маю о сестре́» (I am thinking about my sister)?", options: ["Dative", "Prepositional", "Genitive"], correct: 1, explain: "Preposition «о / об» (about) always requires the Prepositional case." },
      { q: "For masculine animate nouns (like «брат»), which two cases share the exact same ending (-а)?", options: ["Nominative and Accusative", "Genitive and Accusative", "Dative and Prepositional"], correct: 1, explain: "Masculine animate nouns take -а / -я in both the Genitive (нет бра́та) and Accusative (ви́жу бра́та)." },
      { q: "What happens to 3rd-person pronouns (его́, её, им, их) immediately after a preposition?", options: ["They drop the first letter", "They add an initial «н-» (у него́, с ней, к ним)", "They stay unchanged"], correct: 1, explain: "After prepositions, 3rd-person pronouns always add «н-»: у него́, с ней, к ним, о них." },
      { q: "How is the Genitive pronoun «его́» (and the word «ничего́») pronounced in natural Russian?", options: ["ye-GO / nee-che-GO", "ye-VO / nee-che-VO", "ye-KHO / nee-che-KHO"], correct: 1, explain: "In Genitive endings -ого / -его, the letter Г is always pronounced like [в] (V)." }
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
    content: `<p>Before taking the Module 4 Checkpoint Test, review this quick-reference summary of the core case functions, prepositions, and spelling rules from Lessons 19–23:</p>
      <div class="ru-box">
        <div class="ru-word">Module 4 Golden Rules Cheat Sheet</div>
        <div class="ru-meaning">
          1. <strong>Genitive Case (Кого́? Чего́?):</strong> Absence (<em>У меня́ нет сестры́ / вре́мени</em>), possession (<em>маши́на бра́та</em>), origin (<strong>из / с / от</strong>), and numbers (<strong>1</strong> + Nom. sg.; <strong>2–4</strong> + Gen. sg.; <strong>5+, мно́го, ма́ло</strong> + Gen. pl.).<br>
          2. <strong>Dative Case (Кому́? Чему́?):</strong> Recipients (<em>звони́ть ма́ме, помога́ть дру́гу</em>), age (<em>Ему́ 21 год / 22 го́да / 30 лет</em>), feelings/needs (<em>Мне хо́лодно / ну́жно</em>), <em>Мне нра́вится / нра́вятся</em>, and prepositions <strong>к / по</strong>.<br>
          3. <strong>Instrumental Case (Кем? Чем? С кем?):</strong> Companionship (<strong>с / со</strong> — <em>со мной, с дру́гом</em>), professions after <em>быть / рабо́тать / стать</em> (<em>рабо́тает врачо́м</em>), bare tools (<em>писа́ть ру́чкой</em>), and 5-letter rule (<em>с врач<strong>о́м</strong></em>, but unstressed <em>с му́ж<strong>ем</strong>, с Ната́ш<strong>ей</strong></em>).<br>
          4. <strong>Prepositional &amp; Accusative Contrast:</strong> Static location (<strong>Где?</strong>) uses <strong>в / на + Prepositional</strong> (<em>в Москве́, в Росси́и</em>); motion direction (<strong>Куда́?</strong>) uses <strong>в / на + Accusative</strong> (<em>в Москву́, в Росси́ю</em>).<br>
          5. <strong>Universal Pronoun &amp; Pronunciation Laws:</strong> 3rd-person pronouns add <strong>н-</strong> after prepositions (<em>у него́, к ней, с ни́ми</em>); Genitive <strong>-ого / -его</strong> is pronounced <em>[-ово / -ево]</em> (<em>его́ → [йиво́]</em>).
        </div>
      </div>
      <p>Complete all 8 questions below to verify your mastery of the Russian case system before moving to verb aspects and motion verbs in Module 5.</p>
    `,
    quiz: [
      { q: "1. Complete: «Моя́ сестра́ рабо́тает ___ .» (врач)", options: ["врач", "врачо́м", "врачу́"], correct: 1, explain: "Professions after «рабо́тать» take the Instrumental case: врачо́м." },
      { q: "2. Complete: «В ко́мнате мно́го ___ .» (кни́га)", options: ["кни́ги", "книг", "кни́гам"], correct: 1, explain: "«Мно́го» requires Genitive plural (zero ending for feminine -а nouns): мно́го книг." },
      { q: "3. Complete: «___ ну́жно купи́ть биле́ты.» (We need to buy tickets)", options: ["Мы", "Нас", "Нам"], correct: 2, explain: "Necessity with «ну́жно / на́до» uses the Dative pronoun: Нам ну́жно." },
      { q: "4. Complete: «Вчера́ мы верну́лись ___ .» (from work — рабо́та)", options: ["из рабо́ты", "с рабо́ты", "от рабо́ты"], correct: 1, explain: "Words that use «на» for location (на рабо́те) pair with «с» for origin: с рабо́ты." },
      { q: "5. Choose the correct age phrase: «Мое́й ба́бушке 74 ___ .»", options: ["год", "го́да", "лет"], correct: 1, explain: "Numbers ending in 2, 3, or 4 (except 12–14) require «го́да»: се́мьдесят четы́ре го́да." },
      { q: "6. Complete: «За́втра я пойду́ в кино́ с ___ .» (она́)", options: ["ей", "ней", "её"], correct: 1, explain: "After prepositions like «с», 3rd-person pronouns add an initial «н-»: с ней." },
      { q: "7. Which spelling follows the 5-Letter Spelling Rule in the Instrumental case?", options: ["с товари́щом", "с товари́щем", "с товари́шем"], correct: 1, explain: "After Щ, unstressed Instrumental endings take -ем instead of -ом: с товари́щем." },
      { q: "8. Complete: «У студе́нта нет ___ .» (вре́мя — time)", options: ["вре́мя", "вре́мени", "вре́мы"], correct: 1, explain: "Neuter nouns ending in -мя insert -ен- in the Genitive case: нет вре́мени." }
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
      <p>Almost every Russian verb belongs to an <strong>aspectual pair</strong>. Choosing the right aspect tells the listener whether you focus on the <strong>ongoing process/habit</strong> or the <strong>completed single result</strong>:</p>
      <ul>
        <li><strong>Imperfective (НСВ — Несоверше́нный вид):</strong> Ongoing process, duration, repeated habits, or the mere fact that an action took place.</li>
        <li><strong>Perfective (СВ — Соверше́нный вид):</strong> A single completed action, concrete result, or sudden change.</li>
      </ul>

      <h2>1. The Tense System Trap: Perfective Has NO Present Tense!</h2>
      <p>Because a completed result cannot happen "right now" in progress, <strong>Perfective verbs only have Past and Future forms</strong>:</p>
      <table class="grammar-table">
        <tr><th>Tense</th><th>Imperfective (НСВ: <strong>чита́ть</strong>)</th><th>Perfective (СВ: <strong>прочита́ть</strong>)</th></tr>
        <tr><td><strong>Past</strong></td><td>Я <strong>чита́л</strong> кни́гу. (<em>I was reading / used to read.</em>)</td><td>Я <strong>прочита́л</strong> кни́гу. (<em>I finished reading the book.</em>)</td></tr>
        <tr><td><strong>Present</strong></td><td>Я <strong>чита́ю</strong> кни́гу. (<em>I am reading / I read.</em>)</td><td><em>— Does not exist! —</em></td></tr>
        <tr><td><strong>Future</strong></td><td>Я <strong>бу́ду чита́ть</strong>. (<em>Compound: бу́ду + НСВ only!</em>)</td><td>Я <strong>прочита́ю</strong>. (<em>Simple future — 1 word!</em>)</td></tr>
      </table>
      <p><strong>Critical Rule:</strong> Never combine <strong>бу́ду</strong> with a Perfective infinitive! Say <em>Я бу́ду чита́ть</em> (process) or <em>Я прочита́ю</em> (result) — never <em>«я буду прочитать»</em>. Likewise, verbs of beginning, continuing, and finishing (<strong>начина́ть, продолжа́ть, зака́нчивать</strong>) <strong>ALWAYS</strong> take an Imperfective infinitive: <em>Он на́чал писа́ть письмо́.</em></p>

      <h2>2. Signal Words That Trigger НСВ vs. СВ</h2>
      <div class="ru-box">
        <div class="ru-word">НСВ Triggers (Process / Habit) &nbsp;|&nbsp; СВ Triggers (Result)</div>
        <div class="ru-meaning">
          • <strong>Use НСВ with:</strong> <strong>ка́ждый день</strong> (every day), <strong>обы́чно</strong> (usually), <strong>ча́сто</strong> (often), <strong>всегда́</strong> (always), <strong>до́лго</strong> (for a long time), <strong>весь день / два часа́</strong> (all day / for 2 hours — no preposition).<br>
          • <strong>Use СВ with:</strong> <strong>уже́</strong> (already), <strong>наконе́ц</strong> (finally), <strong>вдруг</strong> (suddenly), <strong>сра́зу</strong> (immediately), <strong>оди́н раз</strong> (once), <strong>за два часа́</strong> (within 2 hours — with preposition <strong>за</strong>).
        </div>
      </div>

      <h2>3. How Aspectual Pairs Are Formed &amp; Spelling of Prefix «С-»</h2>
      <table class="grammar-table">
        <tr><th>Formation Type</th><th>Imperfective (НСВ)</th><th>Perfective (СВ)</th><th>Meaning</th></tr>
        <tr><td><strong>Adding a Prefix</strong><br>(<em>про-, на-, при-, с-</em>)</td><td>чита́ть<br>писа́ть<br>де́лать</td><td><strong>про</strong>чита́ть<br><strong>на</strong>писа́ть<br><strong>с</strong>де́лать</td><td>to read → finish reading<br>to write → finish writing<br>to do → get done</td></tr>
        <tr><td><strong>Changing Suffix</strong><br>(<em>-а-/-ива- → -и-/-ну-</em>)</td><td>реш<strong>а́</strong>ть<br>отвеч<strong>а́</strong>ть<br>отдых<strong>а́</strong>ть</td><td>реш<strong>и́</strong>ть<br>отве́т<strong>и</strong>ть<br>отдох<strong>ну́</strong>ть</td><td>to decide / solve<br>to answer<br>to rest</td></tr>
        <tr><td><strong>Different Roots</strong><br>(Suppletive Pairs)</td><td>говори́ть<br>покупа́ть<br>брать</td><td><strong>сказа́ть</strong><br><strong>купи́ть</strong><br><strong>взять</strong></td><td>to speak → to say/tell<br>to buy (habit → once)<br>to take</td></tr>
      </table>
      <p><strong>Orthography Rule (Prefix «С-» Never Changes to «З-»):</strong> In Russian spelling, there is <strong>NO prefix «з-»</strong>! Even though <strong>сде́лать</strong> (to finish doing) and <strong>сдать</strong> (to pass an exam) are pronounced with a voiced <em>[z]</em> sound (<em>[зд’э́лать]</em>, <em>[здать]</em>), you must <strong>always write the letter С</strong>.</p>
    `,
    quiz: [
      { q: "Which verb fits: «Вчера́ я весь ве́чер ___ письмо́, но не ___ его́.»", options: ["написа́л / писа́л", "писа́л / написа́л", "писа́л / писа́ть"], correct: 1, explain: "Process all evening = Imperfective (писа́л); lack of finished result = Perfective (не написа́л)." },
      { q: "How do you say 'Tomorrow I will finish reading this book' (Perfective future)?", options: ["За́втра я бу́ду прочита́ть э́ту кни́гу.", "За́втра я прочита́ю э́ту кни́гу.", "За́втра я чита́л э́ту кни́гу."], correct: 1, explain: "Perfective verbs form the future tense in one word without «бу́ду»: я прочита́ю." },
      { q: "Complete: «Она́ на́чала ___ по-ру́сски полго́да наза́д.» (to speak)", options: ["сказа́ть", "говори́ть", "ска́жет"], correct: 1, explain: "Verbs of beginning, continuing, and finishing (начина́ть) always require an Imperfective infinitive: говори́ть." },
      { q: "Which spelling follows the Russian prefix rule for 'to get done / finish making'?", options: ["зде́лать", "сде́лать", "здэ́лать"], correct: 1, explain: "Russian has no prefix «з-»; even before a voiced consonant [д], always write С: сде́лать." }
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
      <p>Mastering the <strong>Simple Future</strong> and <strong>Imperatives</strong> lets you express concrete future plans, give instructions, and make polite everyday requests in Russian.</p>

      <h2>1. Simple Future Tense (Perfective Verbs) &amp; Stem Mutations</h2>
      <p>Because Perfective verbs (СВ) have <strong>no present tense</strong>, conjugating them with standard 1st- or 2nd-conjugation endings automatically expresses a <strong>completed future action</strong>. Watch out for consonant mutations in the stem:</p>
      <table class="grammar-table">
        <tr><th>Pronoun</th><th>сде́лать (1st Conj. — to finish doing)</th><th>купи́ть (2nd Conj. — to buy once)</th><th>сказа́ть (1st Conj. — to say/tell)</th></tr>
        <tr><td><strong>я</strong></td><td>сде́ла<strong>ю</strong></td><td>ку<strong>пл</strong>ю́ (<em>+л</em> in 1st sg.)</td><td>ска<strong>ж</strong>у́ (<em>з → ж</em>)</td></tr>
        <tr><td><strong>ты</strong></td><td>сде́ла<strong>ешь</strong></td><td>ку́п<strong>ишь</strong></td><td>ска́ж<strong>ешь</strong></td></tr>
        <tr><td><strong>он / она́</strong></td><td>сде́ла<strong>ет</strong></td><td>ку́п<strong>ит</strong></td><td>ска́ж<strong>ет</strong></td></tr>
        <tr><td><strong>мы</strong></td><td>сде́ла<strong>ем</strong></td><td>ку́п<strong>им</strong></td><td>ска́ж<strong>ем</strong></td></tr>
        <tr><td><strong>вы</strong></td><td>сде́ла<strong>ете</strong></td><td>ку́п<strong>ите</strong></td><td>ска́ж<strong>ете</strong></td></tr>
        <tr><td><strong>они́</strong></td><td>сде́ла<strong>ют</strong></td><td>ку́п<strong>ят</strong></td><td>ска́ж<strong>ут</strong></td></tr>
      </table>

      <h2>2. How to Form Imperatives (Ты vs. Вы) &amp; Spelling Rules</h2>
      <p>To form commands or polite requests, take the present/simple-future stem (from the <strong>они́</strong> or <strong>я</strong> form) and add one of three endings (add <strong>-те</strong> for polite/plural <strong>Вы</strong>):</p>
      <table class="grammar-table">
        <tr><th>Stem Type</th><th>Ты (Informal)</th><th>Вы (Polite / Plural)</th><th>Examples</th></tr>
        <tr><td><strong>Ends in a Vowel</strong></td><td><strong>-й</strong></td><td><strong>-йте</strong></td><td>чита́ют → <strong>чита́й! / чита́йте!</strong> (Read!)<br>де́лают → <strong>де́лай! / де́лайте!</strong> (Do!)</td></tr>
        <tr><td><strong>Ends in a Consonant</strong><br>(stressed ending in <em>я</em>, or 2 consonants)</td><td><strong>-и́</strong></td><td><strong>-и́те</strong></td><td>пишу́ → <strong>пиши́! / пиши́те!</strong> (Write!)<br>скажу́ → <strong>скажи́! / скажи́те!</strong> (Tell!)<br>помогу́ → <strong>помоги́! / помоги́те!</strong> (Help!)</td></tr>
        <tr><td><strong>Ends in a Consonant</strong><br>(unstressed ending in <em>я</em>)</td><td><strong>-ь</strong></td><td><strong>-ьте</strong></td><td>бу́ду → <strong>будь! / бу́дьте!</strong> (Be!)<br>отве́чу → <strong>отве́ть! / отве́тьте!</strong> (Answer!)</td></tr>
      </table>
      <p><strong>Orthography Rule (Keeping «Ь» Before «-ТЕ»):</strong> Whenever the informal <strong>ты</strong> imperative ends in a soft sign (<strong>-ь</strong>), you must <strong>ALWAYS keep the Ь</strong> when adding <strong>-те</strong>: <strong>буд<u>ь</u> → бу́д<u>ь</u>те</strong> (<em>Бу́дьте здоро́вы!</em> — Bless you / Stay healthy!), <strong>отве́т<u>ь</u> → отве́т<u>ь</u>те</strong>.</p>

      <h2>3. Negated Imperatives («Не + НСВ») &amp; «Дава́йте» (Let's...)</h2>
      <div class="ru-box">
        <div class="ru-word">Positive Request: Купи́те хлеб! (СВ) &nbsp;|&nbsp; Negative Command: Не покупа́йте э́то! (НСВ)</div>
        <div class="ru-meaning">While single positive requests usually use Perfective verbs, negative commands (<strong>Не...</strong> — "Don't...") almost always require <strong>Imperfective (НСВ)</strong> verbs: <em>Не опа́здывайте!</em> (Don't be late!). <em>Exception:</em> <strong>Не забу́дьте!</strong> (Don't forget! — accidental warning).</div>
      </div>
      <p><strong>Saying «Let's...» (Дава́й / Дава́йте):</strong> Use <strong>дава́й</strong> (informal) or <strong>дава́йте</strong> (polite/plural) + the <strong>мы</strong> form of a Perfective verb for a specific action (<strong>Дава́йте поговори́м по-ру́сски!</strong> — Let's speak Russian!), or + an Imperfective infinitive for an ongoing activity (<strong>Дава́йте чита́ть!</strong> — Let's read!).</p>
    `,
    quiz: [
      { q: "What time does «Я сде́лаю э́то за́втра» refer to?", options: ["Present", "Past", "Future"], correct: 2, explain: "Conjugating a Perfective verb (сде́лать) expresses the simple future." },
      { q: "How do you say 'We will buy tickets' using the Perfective verb «купи́ть»?", options: ["Мы бу́дем купи́ть биле́ты.", "Мы ку́пим биле́ты.", "Мы ку́пием биле́ты."], correct: 1, explain: "«Купи́ть» is a 2nd-conjugation Perfective verb; its simple future for «мы» is ку́пим." },
      { q: "Which spelling is required for the polite imperative 'Answer, please!' (отве́тить)?", options: ["Отве́тте, пожа́луйста!", "Отве́тьте, пожа́луйста!", "Отве́тите, пожа́луйста!"], correct: 1, explain: "When the informal imperative ends in -ь (отве́ть), the soft sign Ь is always preserved before -те: отве́тьте." },
      { q: "How do you say 'Don't buy this!' following the negated imperative aspect rule?", options: ["Не купи́те э́то!", "Не покупа́йте э́то!", "Не ку́пите э́то!"], correct: 1, explain: "Negated imperatives («Не...») almost always require an Imperfective verb: Не покупа́йте!" }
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
      <p>Russian verbs of motion require you to make <strong>two choices simultaneously</strong>: (1) Are you moving <strong>on foot</strong> or <strong>by transport</strong>? and (2) Is the motion a <strong>single one-way trip</strong> or a <strong>habitual / round-trip / multi-directional movement</strong>?</p>

      <h2>1. The Four Core Motion Verbs &amp; Present Tense Conjugation</h2>
      <table class="grammar-table">
        <tr><th>Pronoun</th><th>On Foot: One-Way<br><strong>идти́</strong> (1st Conj.)</th><th>On Foot: Round-Trip/Habit<br><strong>ходи́ть</strong> (2nd Conj.)</th><th>Transport: One-Way<br><strong>е́хать</strong> (1st Conj.)</th><th>Transport: Round-Trip/Habit<br><strong>е́здить</strong> (2nd Conj.)</th></tr>
        <tr><td><strong>я</strong></td><td>ид<strong>у́</strong></td><td>хо<strong>ж</strong>у́ (<em>д → ж</em>)</td><td>е́д<strong>у</strong> (stem <em>ед-</em>)</td><td>е́<strong>зж</strong>у (<em>зд → зж</em>)</td></tr>
        <tr><td><strong>ты</strong></td><td>ид<strong>ёшь</strong></td><td>хо́д<strong>ишь</strong></td><td>е́д<strong>ешь</strong></td><td>е́зд<strong>ишь</strong></td></tr>
        <tr><td><strong>он / она́</strong></td><td>ид<strong>ёт</strong></td><td>хо́д<strong>ит</strong></td><td>е́д<strong>ет</strong></td><td>е́зд<strong>ит</strong></td></tr>
        <tr><td><strong>мы</strong></td><td>ид<strong>ём</strong></td><td>хо́д<strong>им</strong></td><td>е́д<strong>ем</strong></td><td>е́зд<strong>им</strong></td></tr>
        <tr><td><strong>вы</strong></td><td>ид<strong>ёте</strong></td><td>хо́д<strong>ите</strong></td><td>е́д<strong>ете</strong></td><td>е́зд<strong>ите</strong></td></tr>
        <tr><td><strong>они́</strong></td><td>ид<strong>у́т</strong></td><td>хо́д<strong>ят</strong></td><td>е́д<strong>ут</strong></td><td>е́зд<strong>ят</strong></td></tr>
      </table>

      <h2>2. When to Use Multi-Directional Verbs (Ходи́ть / Е́здить)</h2>
      <ul>
        <li><strong>Repeated / Habitual Trips:</strong> <em>Я хожу́ в парк ка́ждый день.</em> (I go to the park every day.) / <em>Мы е́здим в Москву́ ка́ждое ле́то.</em></li>
        <li><strong>Aimless / Multi-Directional Movement:</strong> <em>Вчера́ мы весь день ходи́ли по го́роду.</em> (Yesterday we walked around the city all day.)</li>
        <li><strong>General Ability:</strong> <em>Наш сын уже́ хо́дит!</em> (Our son already walks!)</li>
        <li><strong>Completed Past Round-Trip (= «Был»):</strong> In the past tense, <strong>ходи́л / е́здил</strong> means you went somewhere and <strong>already came back</strong>: <em>Вчера́ я ходи́л в теа́тр</em> = <em>Вчера́ я был в теа́тре</em> (I went to the theater [and returned]).</li>
      </ul>

      <h2>3. Past Tense &amp; Spelling Rules («Идти́» vs. «Шёл / Шла / Шли»)</h2>
      <div class="ru-box">
        <div class="ru-word">Spelling &amp; Irregular Past Alert:</div>
        <div class="ru-meaning">
          • <strong>ходи́ть →</strong> ходи́л, ходи́ла, ходи́ли &nbsp;|&nbsp; <strong>е́хать →</strong> е́хал, е́хала, е́хали &nbsp;|&nbsp; <strong>е́здить →</strong> е́здил, е́здила, е́здили.<br>
          • <strong>идти́ (note -дт- in infinitive!) →</strong> irregular past stem: <strong>он ш<u>ё</u>л</strong> (with <strong>ё</strong> after <strong>ш</strong>), <strong>она́ шла, оно́ шло, они́ шли</strong> (means "was on the way" in one direction!).
        </div>
      </div>

      <h2>4. Destination (Куда́?), Location (Где?), and Transport Means</h2>
      <ul>
        <li><strong>Куда́? (Where to? → в / на + Accusative):</strong> <em>Я иду́ в библиоте́к<strong>у</strong>.</em> (I am going to the library.) / <em>Мы е́дем на рабо́т<strong>у</strong>.</em></li>
        <li><strong>Где? (Where at? → в / на + Prepositional):</strong> <em>Я в библиоте́к<strong>е</strong>.</em> (I am at the library.) / <em>Мы на рабо́т<strong>е</strong>.</em></li>
        <li><strong>Means of Transport («На + Prepositional» vs. «Пешко́м»):</strong> To say <em>"by [vehicle]"</em>, use <strong>на + Prepositional</strong>: <strong>е́хать на метро́, на авто́бусе, на маши́не, на по́езде, на такси́</strong>. For walking on foot, use the adverb <strong>пешко́м</strong> (no preposition: <em>Я иду́ пешко́м</em>).</li>
      </ul>
    `,
    quiz: [
      { q: "Complete: «Ка́ждое у́тро я ___ на рабо́ту на метро́.»", options: ["иду́", "е́ду", "е́зжу"], correct: 2, explain: "Regular trip by transport requires the habitual transport verb: е́зжу (with зд → зж mutation)." },
      { q: "Which sentence means 'Yesterday I went to the cinema [and came back]'?", options: ["Вчера́ я шёл в кино́.", "Вчера́ я ходи́л в кино́.", "Вчера́ я иду́ в кино́."], correct: 1, explain: "In the past tense, multi-directional «ходи́л / е́здил» expresses a completed round trip (similar to «был»)." },
      { q: "How do you say 'She was walking to the office' (one-way in progress in the past)?", options: ["Она́ шёла в о́фис.", "Она́ шла в о́фис.", "Она́ идтила в о́фис."], correct: 1, explain: "«Идти́» forms its past tense irregularly: он шёл, она́ шла, оно́ шло, они́ шли." },
      { q: "Complete: «Мы е́дем в центр ___ .» (by bus — авто́бус)", options: ["в авто́бус", "на авто́бусе", "авто́бус"], correct: 1, explain: "Means of transport use «на + Prepositional case»: на авто́бусе, на метро́, на по́езде." }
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
      <p>Adding spatial prefixes to motion verbs gives you laser-sharp precision for expressing arrival, departure, entering, exiting, and stopping by. However, adding a prefix triggers a <strong>crucial grammar shift</strong>.</p>

      <h2>1. Crucial Grammar Shift: Prefixes Create Aspectual Pairs (СВ / НСВ)</h2>
      <p>Without prefixes, <em>идти́ / ходи́ть</em> are both Imperfective (one-way vs. multi-directional). Once you add a prefix, the pair becomes a standard <strong>Perfective (СВ) / Imperfective (НСВ)</strong> pair! Notice also that transport verbs replace <em>-е́здить</em> with the stem <strong>-езжа́ть</strong>:</p>
      <table class="grammar-table">
        <tr><th>Prefix &amp; Meaning</th><th>On Foot (PF / IMPF)</th><th>By Transport (PF / IMPF)</th><th>Example in Context</th></tr>
        <tr><td><strong>при-</strong> (Arrival)</td><td>прийти́ / приходи́ть</td><td>прие́хать / приезжа́ть</td><td>Он <strong>пришёл</strong> домо́й. / Она́ <strong>прие́хала</strong> из Ло́ндона.</td></tr>
        <tr><td><strong>у-</strong> (Departure)</td><td>уйти́ / уходи́ть</td><td>уе́хать / уезжа́ть</td><td>А́нна уже́ <strong>ушла́</strong> с рабо́ты. / Мы <strong>уезжа́ем</strong> за́втра.</td></tr>
        <tr><td><strong>в- (во-)</strong> (Entering)</td><td>войти́ / входи́ть</td><td>въе́хать / въезжа́ть</td><td><strong>Войди́те</strong> в ко́мнату! (Come in!)</td></tr>
        <tr><td><strong>вы-</strong> (Exiting)</td><td>вы́йти / выходи́ть</td><td>вы́ехать / выезжа́ть</td><td>Мы <strong>вы́шли</strong> из метро́. (We exited the subway.)</td></tr>
        <tr><td><strong>за-</strong> (Dropping by)</td><td>зайти́ / заходи́ть</td><td>зае́хать / заезжа́ть</td><td><strong>Заходи́те</strong> в го́сти! (Drop by for a visit!)</td></tr>
        <tr><td><strong>пере-</strong> (Crossing)</td><td>перейти́ / переходи́ть</td><td>перее́хать / переезжа́ть</td><td><strong>Перейти́</strong> у́лицу (cross the street) / <strong>перее́хать</strong> в Москву́ (move to Moscow)</td></tr>
      </table>

      <h2>2. Three Critical Spelling &amp; Stress Rules</h2>
      <div class="ru-box">
        <div class="ru-word">Orthography &amp; Stress Alerts for Prefixed Motion Verbs:</div>
        <div class="ru-meaning">
          1. <strong>«И» Changes to «Й» After Vowel Prefixes:</strong> When attaching prefixes ending in a vowel (<em>при-, у-, за-, пере-, вы-</em>) to <em>идти́</em>, <strong>и</strong> becomes <strong>й</strong>: <strong>прийти́, уйти́, зайти́, вы́йти</strong> (never <em>«приидти»</em>!).<br>
          2. <strong>Hard Sign (Ъ) Before «Е» After Consonant Prefixes:</strong> When a prefix ending in a consonant (<em>в-, от-, под-, съ-</em>) attaches to <em>-е́хать / -езжа́ть</em>, you must write a <strong>Hard Sign (Ъ)</strong>: <strong>въе́хать / въезжа́ть</strong> (to drive in), <strong>отъе́хать</strong> (to pull away).<br>
          3. <strong>Prefix «ВЫ-» Always Steals Stress in Perfective:</strong> In Perfective forms, <strong>вы́-</strong> is always stressed (<strong>вы́йти, вы́шел, вы́шла, вы́йду</strong>), whereas in Imperfective forms stress stays on the stem (<strong>выходи́ть, выхо́дит</strong>).
        </div>
      </div>

      <h2>3. Prepositions &amp; Cases After Prefixed Motion Verbs</h2>
      <ul>
        <li><strong>Arrival / Entering / Dropping By (при-, в-, за-):</strong> Pair with <strong>в / на + Accusative</strong> for places (<em>прие́хать в Москву́, войти́ в о́фис</em>) or <strong>к + Dative</strong> for people (<em>зайти́ к дру́гу</em> — to stop by a friend's place).</li>
        <li><strong>Departure / Exiting (у-, вы-):</strong> Pair with <strong>из / с / от + Genitive</strong> (<em>вы́йти из зда́ния, уйти́ с рабо́ты, уе́хать от роди́телей</em>).</li>
      </ul>
    `,
    quiz: [
      { q: "Which verb means 'to exit / step out' (on foot)?", options: ["войти́", "вы́йти", "прийти́"], correct: 1, explain: "Prefix вы- + идти́ = вы́йти (to exit, with stress always on вы́-)." },
      { q: "Complete: «Вчера́ мой друг ___ в Москву́ из Пари́жа.» (by transport, completed arrival)", options: ["пришёл", "прие́хал", "приезжа́л"], correct: 1, explain: "Travel between cities requires a transport verb, and a single completed arrival uses Perfective «прие́хал»." },
      { q: "Which spelling is required when combining prefix «в-» with «-е́хать» (to drive into)?", options: ["ве́хать", "въе́хать", "вье́хать"], correct: 1, explain: "After a prefix ending in a consonant (в-), a Hard Sign (Ъ) is required before е: въе́хать." },
      { q: "Complete: «Она́ вы́шла ___ в 5 часо́в.» (from the office — о́фис)", options: ["в о́фис", "из о́фиса", "от о́фис"], correct: 1, explain: "The prefix вы- (exiting) pairs with «из + Genitive case»: из о́фиса." }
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
      <p>Navigating a Russian city, buying train or plane tickets, and checking into a hotel rely on precise directional adverbs, motion prefixes, and Genitive-case time/ticket phrases.</p>

      <h2>1. City Navigation &amp; Direction Spelling Rule («Напра́во» vs. «Спра́ва»)</h2>
      <ul>
        <li><strong>Скажи́те, пожа́луйста, где нахо́дится метро́ / вокза́л / аэропо́рт?</strong> — Excuse me, where is the metro / train station / airport?</li>
        <li><strong>Как пройти́ к музе́ю / к це́нтру?</strong> — How do I walk to the museum / city center? (<strong>к + Dative</strong>)</li>
        <li><strong>Иди́те пря́мо, пото́м поверни́те напра́во / нале́во.</strong> — Go straight, then turn right / left.</li>
      </ul>
      <div class="ru-box">
        <div class="ru-word">Spelling &amp; Grammar Rule: Motion (Напра́во) vs. Static Position (Спра́ва)</div>
        <div class="ru-meaning">
          • <strong>Direction of turn (Куда́?):</strong> Adverbs with prefix <strong>на-</strong> are written as <strong>one word ending in -О</strong>: <strong>напра́в<u>о</u></strong> (to the right), <strong>нале́в<u>о</u></strong> (to the left).<br>
          • <strong>Static location (Где?):</strong> Adverbs with prefix <strong>с-</strong> are written as <strong>one word ending in -А</strong>: <strong>спра́в<u>а</u></strong> (on the right), <strong>сле́в<u>а</u></strong> (on the left). Example: <em>Апте́ка спра́ва от ба́нка.</em> (The pharmacy is to the right of the bank.)
        </div>
      </div>

      <h2>2. Tickets, Metro &amp; Public Transport</h2>
      <table class="grammar-table">
        <tr><th>Russian Phrase</th><th>Meaning &amp; Grammar Note</th></tr>
        <tr><td><strong>Мне ну́жен биле́т до Москвы́.</strong></td><td>I need a ticket to Moscow. (Destination limit uses <strong>до + Genitive</strong>!)</td></tr>
        <tr><td><strong>Биле́т в оди́н коне́ц / туда́ и обра́тно.</strong></td><td>One-way ticket / round-trip ticket.</td></tr>
        <tr><td><strong>Вы выхо́дите на сле́дующей остано́вке?</strong></td><td>Are you getting off at the next stop? (Essential polite phrase in crowded Russian transport!)</td></tr>
        <tr><td><strong>Где ну́жно де́лать переса́дку?</strong></td><td>Where do I need to transfer / change lines?</td></tr>
      </table>

      <h2>3. Dialogue: Hotel Check-In &amp; Schedule Grammar</h2>
      <div class="ru-box">
        <p><strong>— Здра́вствуйте! У меня́ заброни́рован но́мер на и́мя Марк Смит.</strong><br>
        <span class="ru-meaning">Hello! I have a room reserved under the name Mark Smith.</span></p>
        <p><strong>— До́брый ве́чер! Ваш па́спорт, пожа́луйста. Вот ключ от но́мера 305, тре́тий эта́ж.</strong><br>
        <span class="ru-meaning">Good evening! Your passport, please. Here is the key to room 305, third floor.</span></p>
        <p><strong>— Спаси́бо! А во ско́лько за́втрак и где рестора́н?</strong><br>
        <span class="ru-meaning">Thank you! What time is breakfast and where is the restaurant?</span></p>
        <p><strong>— За́втрак с семи́ до десяти́ часо́в. Рестора́н на пе́рвом этаже́, сле́ва от ли́фта.</strong><br>
        <span class="ru-meaning">Breakfast is from 7 to 10 o'clock. The restaurant is on the first floor, to the left of the elevator.</span></p>
      </div>
      <ul>
        <li><strong>Time Intervals («С + Genitive ... ДО + Genitive»):</strong> To say <em>"from [hour] to [hour]"</em>, both numbers take the <strong>Genitive Case</strong>: <strong>с семи́ до десяти́ часо́в</strong> (from 7 to 10), <strong>с девяти́ до шести́</strong> (from 9 to 6).</li>
        <li><strong>Key To Something («Ключ от + Genitive»):</strong> Russian says <em>"key from the room"</em>: <strong>ключ от но́мера</strong>, <strong>ключ от маши́ны</strong>.</li>
      </ul>
    `,
    quiz: [
      { q: "How do you say 'turn left' in Russian?", options: ["поверни́те напра́во", "поверни́те нале́во", "иди́те пря́мо"], correct: 1, explain: "Нале́во = to the left; напра́во = to the right." },
      { q: "Which spelling is correct for 'The bank is on the right' (static position)?", options: ["Банк напра́ва.", "Банк спра́ва.", "Банк спра́во."], correct: 1, explain: "Static position adverbs with prefix с- always end in -а: спра́ва / сле́ва." },
      { q: "Complete: «Мне ну́жен биле́т ___ .» (to Saint Petersburg — Санкт-Петербу́рг)", options: ["в Санкт-Петербу́рге", "до Санкт-Петербу́рга", "от Санкт-Петербу́рга"], correct: 1, explain: "Buying a ticket to a destination uses «до + Genitive case»: биле́т до Санкт-Петербу́рга." },
      { q: "Complete the schedule phrase: «Магази́н рабо́тает ___ девяти́ ___ восьми́ часо́в.»", options: ["в ... на", "с ... до", "от ... к"], correct: 1, explain: "Operating hours and time intervals use «с + Genitive ... до + Genitive»: с девяти́ до восьми́." }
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
    content: `<p>Before taking the Module 5 Checkpoint Test, review this quick-reference summary of verb aspects, imperatives, motion verbs, and travel grammar from Lessons 25–29:</p>
      <div class="ru-box">
        <div class="ru-word">Module 5 Golden Rules Cheat Sheet</div>
        <div class="ru-meaning">
          1. <strong>Verb Aspects (НСВ vs. СВ):</strong> Imperfective (НСВ) = process/habit (<em>чита́ть</em>); Perfective (СВ) = single completed result (<em>прочита́ть</em>). Perfective has <strong>NO present tense</strong>: <em>я прочита́ю</em> = simple future. Never pair <strong>бу́ду</strong> or <strong>начина́ть</strong> with СВ!<br>
          2. <strong>Imperatives &amp; Spelling:</strong> Add <strong>-й/-йте</strong> after vowels (<em>чита́йте</em>), <strong>-и/-ите</strong> after stressed/clustered stems (<em>скажи́те</em>), and <strong>-ь/-ьте</strong> after unstressed stems — always keeping <strong>Ь</strong> before <strong>-те</strong> (<em>отве́тьте, бу́дьте</em>). Negated commands take НСВ (<em>Не покупа́йте!</em>).<br>
          3. <strong>Unprefixed Motion Verbs:</strong> On foot: <strong>идти́</strong> (1-way; past: <em>шёл, шла, шли</em>) vs. <strong>ходи́ть</strong> (habit/round-trip; 1st sg. <em>хожу́</em>). By transport: <strong>е́хать</strong> (1-way; <em>е́ду</em>) vs. <strong>е́здить</strong> (habit/round-trip; 1st sg. <em>е́зжу</em>). Transport uses <strong>на + Prep.</strong> (<em>на метро́</em>).<br>
          4. <strong>Prefixed Motion Verbs:</strong> Adding prefixes creates <strong>СВ / НСВ</strong> pairs (<em>прийти́ / приходи́ть</em>, <em>прие́хать / приезжа́ть</em>). Vowel prefixes change <strong>и → й</strong> (<em>вы́йти</em>); consonant prefixes add <strong>Ъ</strong> before <strong>е</strong> (<em>въе́хать</em>).<br>
          5. <strong>Navigation &amp; Schedules:</strong> Turn direction ends in <strong>-о</strong> (<em>напра́во, нале́во</em>); static position ends in <strong>-а</strong> (<em>спра́ва, сле́ва</em>). Time intervals use <strong>с + Gen. ... до + Gen.</strong> (<em>с семи́ до десяти́</em>).
        </div>
      </div>
      <p>Complete all 8 questions below to verify your mastery before entering the final module of Level A2!</p>
    `,
    quiz: [
      { q: "1. Complete: «Сего́дня ве́чером мы ___ в кино́.» (going on foot right now / planned)", options: ["хо́дим", "идём", "е́здим"], correct: 1, explain: "Specific single one-way trip on foot → идём." },
      { q: "2. Complete: «По́езд ___ в Москву́ у́тром.» (arrived by transport)", options: ["уе́хал", "прие́хал", "перее́хал"], correct: 1, explain: "Single completed arrival by transport = Perfective «прие́хал»." },
      { q: "3. Which sentence correctly expresses a completed future action?", options: ["За́втра я бу́ду написа́ть письмо́.", "За́втра я напишу́ письмо́.", "За́втра я на́чал написа́ть письмо́."], correct: 1, explain: "Perfective verbs form the simple future in one word without «бу́ду»: я напишу́." },
      { q: "4. Which spelling is required for the polite imperative 'Be healthy!' (быть)?", options: ["Бу́дте здоро́вы!", "Бу́дьте здоро́вы!", "Бу́дите здоро́вы!"], correct: 1, explain: "When the informal imperative ends in -ь (будь), the soft sign Ь is preserved before -те: бу́дьте." },
      { q: "5. Complete: «Вчера́ мы весь день ___ по це́нтру Ло́ндона.» (walked around in multiple directions)", options: ["шли", "ходи́ли", "е́хали"], correct: 1, explain: "Multi-directional movement around a city on foot requires «ходи́ть»: ходи́ли." },
      { q: "6. Which spelling follows the Russian hard-sign rule for 'to drive in' (в + е́хать)?", options: ["ве́хать", "въе́хать", "вье́хать"], correct: 1, explain: "After a prefix ending in a consonant (в-), a Hard Sign (Ъ) is written before е: въе́хать." },
      { q: "7. How do you say 'The pharmacy is on the left' (static position)?", options: ["Апте́ка нале́во.", "Апте́ка сле́ва.", "Апте́ка нале́ва."], correct: 1, explain: "Static position adverbs with prefix с- end in -а: сле́ва / спра́ва." },
      { q: "8. Complete: «Музе́й откры́т ___ десяти́ ___ шести́ часо́в.»", options: ["в ... на", "с ... до", "из ... в"], correct: 1, explain: "Time intervals use «с + Genitive ... до + Genitive»: с десяти́ до шести́." }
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
      <p>Counting into the thousands, naming floors or dates, and telling time in Russian follow clear grammatical and spelling rules.</p>

      <h2>1. Large Cardinal Numbers (100 – 1,000,000) &amp; Spelling Rules</h2>
      <ul>
        <li><strong>Hundreds (100–900):</strong> 100 <strong>сто</strong>, 200 <strong>две́ст<u>и</u></strong> (ends in <strong>-и</strong>!), 300 <strong>три́ст<u>а</u></strong>, 400 <strong>четы́рест<u>а</u></strong> (end in <strong>-а</strong>!), 500 <strong>пят<u>ь</u>со́т</strong>, 600 <strong>шест<u>ь</u>со́т</strong>, 700 <strong>сем<u>ь</u>со́т</strong>, 800 <strong>восем<u>ь</u>со́т</strong>, 900 <strong>девят<u>ь</u>со́т</strong>.</li>
        <li><strong>Thousands &amp; Millions:</strong> 1,000 <strong>ты́сяча</strong> (feminine noun: <em>одна́ ты́сяча, две ты́сячи, пять ты́сяч</em> — <strong>no Ь</strong> after Ч!), 1,000,000 <strong>миллио́н</strong> (masculine noun, spelled with double <strong>лл</strong>: <em>два миллио́на, пять миллио́нов</em>).</li>
      </ul>
      <div class="ru-box">
        <div class="ru-word">Spelling Rule for 500–900: Soft Sign «Ь» in the Middle!</div>
        <div class="ru-meaning">Just like tens 50–80, compound hundreds <strong>500, 600, 700, 800, 900</strong> always place a soft sign <strong>Ь in the middle</strong> (between the two roots) and <strong>never at the end</strong>: <strong>пят<u>ь</u>со́т, шест<u>ь</u>со́т, сем<u>ь</u>со́т, восем<u>ь</u>со́т, девят<u>ь</u>со́т</strong>.</div>
      </div>

      <h2>2. Ordinal Numbers &amp; Special Spelling of «Тре́тий» (3rd)</h2>
      <p>Ordinal numbers behave like regular adjectives and agree in gender, number, and case with the noun: <strong>пе́рвый</strong> (1st), <strong>второ́й</strong> (2nd), <strong>тре́тий</strong> (3rd), <strong>четвёртый</strong> (4th), <strong>пя́тый</strong> (5th), <strong>шесто́й</strong> (6th), <strong>сед<u>ь</u>мо́й</strong> (7th — note <strong>Ь</strong>), <strong>вос<u>ь</u>мо́й</strong> (8th — note <strong>Ь</strong>), <strong>девя́тый</strong> (9th), <strong>деся́тый</strong> (10th).</p>
      <ul>
        <li><strong>Special Spelling of «Тре́тий» (3rd):</strong> While the masculine form is <strong>тре́тий</strong> (<em>тре́тий эта́ж</em> — 3rd floor), all other forms insert a separating <strong>Soft Sign (Ь)</strong> before the ending: <strong>тре́т<u>ь</u>я</strong> (f. — <em>тре́тья у́лица</em>), <strong>тре́т<u>ь</u>е</strong> (n. — <em>тре́тье окно́</em>), <strong>тре́т<u>ь</u>и</strong> (pl.).</li>
      </ul>

      <h2>3. Calendar Dates &amp; Months («Како́е число́?» vs. «Како́го числа́?»)</h2>
      <p><strong>12 Months (Never Capitalized in Russian!):</strong> <em>янва́рь, февра́ль, март, апре́ль, май, ию́нь, ию́ль, а́вгуст, сентя́брь, октя́брь, ноя́брь, дека́брь</em>. In dates, every month shifts to the <strong>Genitive Case</strong> (<em>январ<strong>я́</strong>, ма́рт<strong>а</strong>, ма́<strong>я</strong>, сентябр<strong>я́</strong></em>).</p>
      <table class="grammar-table">
        <tr><th>Question</th><th>Grammar Formula</th><th>Example &amp; Pronunciation</th></tr>
        <tr><td><strong>Како́е сего́дня число́?</strong><br>(What is today's date?)</td><td><strong>Neuter Nominative (-ое / -ье)</strong> + Month (Genitive)</td><td>Сего́дня <strong>пе́рвое ма́я</strong>. (Today is May 1st.)<br>Сего́дня <strong>тре́тье декабря́</strong>. (December 3rd.)</td></tr>
        <tr><td><strong>Како́го числа́? / Когда́?</strong><br>(On what date? — <em>No preposition!</em>)</td><td><strong>Neuter Genitive (-ого / -ьего)</strong> + Month (Genitive)</td><td><strong>Пе́рвого ма́я</strong> (<em>[пе́рвава ма́я]</em> — On May 1st)<br><strong>Два́дцать второ́го ию́ня</strong> (On June 22nd)</td></tr>
      </table>

      <h2>4. Clock Time &amp; Time Prepositions</h2>
      <ul>
        <li><strong>Asking &amp; Telling the Time:</strong> <strong>Кото́рый час? / Ско́лько вре́мени?</strong> (What time is it?) → <em>Сейча́с <strong>час</strong></em> (1:00), <em><strong>два / три / четы́ре часа́</strong></em> (2:00–4:00), <em><strong>пять часо́в</strong></em> (5:00).</li>
        <li><strong>At What Time? («Во ско́лько?»):</strong> Use <strong>в + Accusative</strong>: <em>в час</em> (at 1:00), <em>в два часа́</em> (at 2:00), <em>в пять часо́в</em> (at 5:00).</li>
        <li><strong>Relative Time Words:</strong> <strong>че́рез час / че́рез два часа́</strong> (in an hour / in 2 hours — future), <strong>час наза́д / два часа́ наза́д</strong> (an hour ago / 2 hours ago — past).</li>
      </ul>
    `,
    quiz: [
      { q: "How do you say '200' in Russian?", options: ["двасто", "две́сти", "двухсо́т"], correct: 1, explain: "200 = две́сти (ending in -и), while 300 = три́ста and 400 = четы́реста (ending in -а)." },
      { q: "Which phrase means 'in two hours' (future)?", options: ["два часа́ наза́д", "че́рез два часа́", "в два часа́"], correct: 1, explain: "«Че́рез + Accusative» expresses future duration ('in X time')." },
      { q: "Which spelling follows the Russian soft-sign rule for 700 and 3rd (feminine)?", options: ["семсо́т / тре́тия", "се́мьсот / тре́тья", "семьсо́ть / тре́тя"], correct: 1, explain: "Hundreds 500–900 put Ь in the middle (се́мьсот), and feminine/neuter/plural forms of тре́тий insert Ь before the ending (тре́тья)." },
      { q: "How do you say 'On May 1st' (answering Когда́? / Како́го числа́?) in Russian?", options: ["В пе́рвое ма́я", "Пе́рвого ма́я", "Пе́рвый май"], correct: 1, explain: "Dates answering 'When?' use the Genitive case with no preposition: Пе́рвого ма́я (pronounced [пе́рвава ма́я])." }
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
      <p>Russian forms comparatives and superlatives in clear, predictable patterns. Notice that <strong>simple comparatives</strong> (ending in <strong>-ее</strong> or <strong>-е</strong>) are <strong>invariable</strong> — they never change for gender, number, or case!</p>

      <h2>1. Simple Comparative (-ее / -ей) &amp; Consonant Mutations (-е)</h2>
      <ul>
        <li><strong>Regular Pattern (-ее / colloquial -ей):</strong> Drop the adjective ending and add <strong>-ее</strong>: <strong>краси́вый → краси́в<u>ее</u></strong> (prettier), <strong>интере́сный → интере́сн<u>ее</u></strong> (more interesting), <strong>бы́стрый → быстр<u>е́е</u></strong> (faster), <strong>холо́дный → холодн<u>е́е</u></strong> (colder).</li>
        <li><strong>Consonant Mutation Pattern (-е):</strong> Stems ending in <strong>г, к, х, д, т, ст</strong> mutate the consonant and add only <strong>-е</strong> (never <em>-ее</em>):</li>
      </ul>
      <table class="grammar-table">
        <tr><th>Mutation / Base</th><th>Base Adjective</th><th>Comparative</th><th>Meaning &amp; Note</th></tr>
        <tr><td>Suppletive (Different Root)</td><td>хоро́ший / плохо́й</td><td><strong>лу́чше</strong> / <strong>ху́же</strong></td><td>better / worse</td></tr>
        <tr><td>Suppletive (Size / Amount)</td><td>большо́й / ма́ленький</td><td><strong>бо́льше</strong> / <strong>ме́ньше</strong></td><td>bigger (more) / smaller (less)</td></tr>
        <tr><td><strong>г → ж</strong> / <strong>д → ж</strong></td><td>дорого́й / молодо́й</td><td><strong>доро́же</strong> / <strong>моло́же</strong></td><td>more expensive / younger</td></tr>
        <tr><td><strong>к → ч</strong> / <strong>х → ш</strong></td><td>лёгкий / ти́хий</td><td><strong>ле́гче</strong> / <strong>ти́ше</strong></td><td>easier (pronounced <em>[ле́хче]</em>) / quieter</td></tr>
        <tr><td><strong>ст → щ</strong> / <strong>в → вл</strong></td><td>просто́й / дешёвый</td><td><strong>про́ще</strong> / <strong>деше́вле</strong></td><td>simpler / cheaper (<strong>ё</strong> shifts to <strong>е́</strong>!)</td></tr>
      </table>

      <h2>2. How to Say «... Than ...» (Two Equal Ways)</h2>
      <div class="ru-box">
        <div class="ru-word">Option A: «... , чем + Nominative» &nbsp;|&nbsp; Option B: «... + Genitive» (No «чем»)</div>
        <div class="ru-meaning">
          • <strong>With «чем» (always put a comma before чем!):</strong> <em>Москва́ бо́льше<strong>, чем</strong> Ло́ндон.</em> (Moscow is bigger than London.)<br>
          • <strong>Direct Genitive (faster &amp; very natural in speech):</strong> Drop <em>чем</em> and put the second noun in the Genitive case: <em>Москва́ бо́льше Ло́ндон<strong>а</strong>.</em> / <em>Чай деше́вле ко́ф<strong>е</strong>.</em>
        </div>
      </div>
      <p><strong>Compound Comparative (Бо́лее / Ме́нее):</strong> When you need to decline a comparative inside a case (e.g., Prepositional), use invariable <strong>бо́лее</strong> (more) or <strong>ме́нее</strong> (less) + the regular declined adjective: <em>в <strong>бо́лее большо́м</strong> го́роде</em> (in a bigger city).</p>

      <h2>3. Superlative Degree («Са́мый» + Adjective Agreement)</h2>
      <p>To say <em>"the most..."</em>, place <strong>са́мый</strong> before the base adjective. Unlike simple comparatives, <strong>са́мый MUST agree in gender, number, and case</strong> with the noun:</p>
      <ul>
        <li><strong>Masculine:</strong> <strong>са́м<u>ый</u></strong> высо́к<u>ий</u> дом (the tallest building)</li>
        <li><strong>Feminine:</strong> <strong>са́м<u>ая</u></strong> краси́в<u>ая</u> у́лица (the most beautiful street)</li>
        <li><strong>Neuter:</strong> <strong>са́м<u>ое</u></strong> си́н<u>ее</u> мо́ре (the bluest sea)</li>
        <li><strong>Plural:</strong> <strong>са́м<u>ые</u></strong> интере́сн<u>ые</u> кни́ги (the most interesting books)</li>
      </ul>
      <p><em>Single-Word Superlatives:</em> <strong>лу́чший</strong> (the best) and <strong>ху́дший</strong> (the worst) already express the superlative without needing <em>са́мый</em>: <em>мой лу́чший друг</em> (my best friend).</p>
    `,
    quiz: [
      { q: "What is the comparative form of «хоро́ший» (good)?", options: ["хороше́е", "лу́чше", "бо́льше"], correct: 1, explain: "Хоро́ший → лу́чше (better)." },
      { q: "What is the comparative form of «просто́й» (simple/easy) with ст → щ mutation?", options: ["просте́е", "про́ще", "про́ше"], correct: 1, explain: "Stems ending in -ст mutate to -щ and take -е: просто́й → про́ще." },
      { q: "How do you say 'Coffee is more expensive than tea' without using «чем»?", options: ["Ко́фе доро́же чай.", "Ко́фе доро́же ча́я.", "Ко́фе доро́же ча́ю."], correct: 1, explain: "When omitting «чем», the compared noun takes the Genitive case: ча́я." },
      { q: "Complete: «Э́то ___ краси́вая пло́щадь в го́роде.» (feminine — пло́щадь)", options: ["са́мый", "са́мая", "са́мое"], correct: 1, explain: "«Са́мый» agrees in gender and number with the noun: feminine пло́щадь → са́мая." }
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
      <p>Connecting ideas smoothly into complex sentences is the hallmark of Level A2. Unlike English, Russian follows a strict <strong>punctuation rule</strong>: clauses joined by subordinating or causal conjunctions are <strong>always separated by a comma (,)</strong>.</p>

      <h2>1. Essential Conjunctions &amp; Spelling Rules</h2>
      <table class="grammar-table">
        <tr><th>Conjunction</th><th>Meaning</th><th>Example &amp; Grammar Note</th></tr>
        <tr><td><strong>потому́ что</strong></td><td>because (cause)</td><td>Я изуча́ю ру́сский<strong>, потому́ что</strong> люблю́ культу́ру. (Spelled as <strong>2 words</strong>!)</td></tr>
        <tr><td><strong>поэ́тому</strong></td><td>therefore / so (result)</td><td>Сего́дня дождь<strong>, поэ́тому</strong> мы остаёмся до́ма. (Spelled as <strong>1 word</strong>!)</td></tr>
        <tr><td><strong>что́бы</strong></td><td>in order to / so that</td><td>Я прие́хал в Москву́<strong>, что́бы</strong> учи́ться. (Spelled as <strong>1 word</strong>, pronounced <em>[што́бы]</em>!)</td></tr>
        <tr><td><strong>е́сли</strong></td><td>if (condition)</td><td><strong>Е́сли</strong> бу́дет вре́мя<strong>,</strong> я позвоню́ тебе́. (Future tense used in <strong>both</strong> clauses!)</td></tr>
        <tr><td><strong>хотя́</strong></td><td>although (contrast)</td><td>Он пошёл гуля́ть<strong>, хотя́</strong> на у́лице хо́лодно.</td></tr>
        <tr><td><strong>кото́рый</strong></td><td>who / which / that</td><td>Э́то кни́га<strong>, кото́рую</strong> я чита́ю сейча́с.</td></tr>
      </table>

      <h2>2. Two Structures with «Что́бы» (Same Subject vs. Different Subjects)</h2>
      <div class="ru-box">
        <div class="ru-word">Same Subject → что́бы + Infinitive &nbsp;|&nbsp; Different Subjects → что́бы + Past Tense (-л)</div>
        <div class="ru-meaning">
          • <strong>Same person performs both actions:</strong> Use the infinitive:<br>
          <em>Я включи́л радио, <strong>что́бы слу́шать</strong> му́зыку.</em> (I turned on the radio in order to listen to music.)<br>
          • <strong>Two different people (e.g., after хоте́ть — to want, проси́ть — to ask):</strong> Russian uses <strong>что́бы + Past Tense (-л/-ла/-ли)</strong> even when referring to the present or future!<br>
          <em>Учи́тель хо́чет, <strong>что́бы мы говори́ли</strong> по-ру́сски.</em> (The teacher wants us to speak Russian.)
        </div>
      </div>

      <h2>3. How to Decline «Кото́рый» (Who / Which / That)</h2>
      <p>The relative pronoun <strong>кото́рый</strong> behaves like a regular adjective and follows a two-step rule:</p>
      <ul>
        <li><strong>Step 1 (Gender &amp; Number):</strong> Matches the noun it refers back to in the first clause.</li>
        <li><strong>Step 2 (Case):</strong> Depends on its grammatical role inside the second clause:</li>
      </ul>
      <table class="grammar-table">
        <tr><th>Sentence</th><th>Analysis of «Кото́рый»</th></tr>
        <tr><td>Э́то кни́га, <strong>кото́рая</strong> лежи́т на столе́.</td><td><em>кни́га</em> = fem. sg. + subject in 2nd clause (Nom.) → <strong>кото́рая</strong></td></tr>
        <tr><td>Э́то кни́га, <strong>кото́рую</strong> я чита́ю сейча́с.</td><td><em>кни́га</em> = fem. sg. + direct object in 2nd clause (Acc.) → <strong>кото́рую</strong></td></tr>
        <tr><td>Э́то мой друг, <strong>кото́рому</strong> я ча́сто звоню́.</td><td><em>друг</em> = masc. sg. + recipient after <em>звони́ть</em> (Dat.) → <strong>кото́рому</strong></td></tr>
      </table>

      <h2>4. Tutor's Grammar Alerts</h2>
      <ul>
        <li><strong>Never Combine «Потому́ что» and «Поэ́тому»:</strong> Use either <em>Я уста́л, <strong>поэ́тому</strong> иду́ спать</em> (result) OR <em>Я иду́ спать, <strong>потому́ что</strong> уста́л</em> (cause) — never both in the same sentence.</li>
        <li><strong>Future After «Е́сли» and «Когда́»:</strong> Unlike English (<em>"If I <strong>have</strong> time, I will call"</em>), Russian puts the future tense in <strong>both clauses</strong>: <em>Е́сли у меня́ <strong>бу́дет</strong> вре́мя, я <strong>позвоню́</strong>.</em></li>
      </ul>
    `,
    quiz: [
      { q: "Complete: «Я хочу́ купи́ть биле́т, ___ пое́хать в Санкт-Петербу́рг.»", options: ["потому́ что", "что́бы", "хотя́"], correct: 1, explain: "Purpose ('in order to') with the same subject is expressed with «что́бы» + infinitive." },
      { q: "Complete (different subjects): «Ма́ма хо́чет, что́бы сын хорошо́ ___ .» (учи́ться — to study)", options: ["у́чится", "учи́лся", "учи́ться"], correct: 1, explain: "When two different people are involved after «что́бы», Russian always requires the past-tense form (-л / -ла / -ли): учи́лся." },
      { q: "Complete: «Э́то мой друг, ___ я помога́ю с ру́сским языко́м.» (помога́ть + Dative)", options: ["кото́рый", "кото́рому", "кото́рого"], correct: 1, explain: "«Друг» is masculine singular, and «помога́ть» requires the Dative case → кото́рому." },
      { q: "Complete the future conditional: «Е́сли за́втра ___ хоро́шая пого́да, мы пойдём в парк.»", options: ["есть", "бу́дет", "была́"], correct: 1, explain: "Unlike English, Russian uses the future tense in both clauses of a real future condition: Е́сли бу́дет..." }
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
      <p>Discussing health at a clinic, talking about the seasons, and sharing your hobbies bring together several high-frequency Russian grammar and spelling rules.</p>

      <h2>1. At the Doctor's (У врача́) &amp; Reflexive Verb Spelling (-ся vs. -сь)</h2>
      <div class="ru-box">
        <div class="ru-word">Что у вас боли́т? — У меня́ боли́т голова́ / го́рло. (Sg.) &nbsp;|&nbsp; У меня́ боля́т зу́бы. (Pl.)</div>
        <div class="ru-meaning">What hurts? — I have a headache / sore throat. | My teeth hurt.</div>
      </div>
      <ul>
        <li><strong>Two Forms of «Боле́ть»:</strong> Use 2nd-conjugation <strong>боли́т / боля́т</strong> when a specific body part hurts (<em>У него́ боли́т спина́</em> — His back hurts). Use 1st-conjugation <strong>боле́ю / боле́ет</strong> to mean being sick overall (<em>Она́ боле́ет гри́ппом</em> — She is sick with the flu).</li>
        <li><strong>Useful Health Phrases:</strong> <strong>У меня́ температу́ра</strong> (I have a fever), <strong>Я пло́хо себя́ чу́вствую</strong> (I feel unwell), <strong>Мне ну́жен реце́пт / врача́</strong> (I need a prescription / a doctor).</li>
        <li><strong>Reflexive Spelling Rule (-ся vs. -сь):</strong> In reflexive verbs like <strong>простуди́ться</strong> (to catch a cold), add <strong>-ся</strong> after a consonant (<em>он простуди́л<strong>ся</strong></em>), and add <strong>-сь</strong> after a vowel (<em>она́ простуди́ла<strong>сь</strong>, они́ простуди́ли<strong>сь</strong></em>).</li>
      </ul>

      <h2>2. Seasons, Weather &amp; Silent Consonant Spelling</h2>
      <table class="grammar-table">
        <tr><th>Season (Nominative)</th><th>«In [Season]» (Instrumental)</th><th>Typical Weather Phrases</th></tr>
        <tr><td><strong>зима́</strong> (winter)</td><td><strong>зимо́й</strong> (in winter)</td><td>Хо́лодно, моро́з, <strong>идёт снег</strong> (It is snowing; past: <em>шёл снег</em>).</td></tr>
        <tr><td><strong>весна́</strong> (spring)</td><td><strong>весно́й</strong> (in spring)</td><td>Тепло́, та́ет снег (The snow is melting).</td></tr>
        <tr><td><strong>ле́то</strong> (summer)</td><td><strong>ле́том</strong> (in summer)</td><td>Жа́рко, <strong>све́тит со́лнце</strong> (The sun is shining).</td></tr>
        <tr><td><strong>о́сень</strong> (autumn)</td><td><strong>о́сен<u>ь</u>ю</strong> (in autumn — keeps <strong>Ь</strong>!)</td><td>Прохла́дно, ве́трено, <strong>идёт дождь</strong> (It is raining).</td></tr>
      </table>
      <p><strong>Spelling &amp; Pronunciation Alerts:</strong> In <strong>со́<u>л</u>нце</strong> (sun), the letter <strong>Л</strong> is written (from <em>со́лнышко</em>) but is <strong>completely silent</strong>: pronounced <em>[со́нцэ]</em>. In <strong>о́сен<u>ь</u>ю</strong>, the feminine noun <em>о́сень</em> keeps its soft sign <strong>Ь</strong> before <strong>-ю</strong> (just like <em>но́чью</em>).</p>

      <h2>3. Hobbies: «Игра́ть В + Accusative» vs. «Игра́ть НА + Prepositional»</h2>
      <p>Russian uses two different prepositions after the verb <strong>игра́ть</strong> (to play) depending on whether you play a sport/game or a musical instrument:</p>
      <ul>
        <li><strong>Sports &amp; Games → игра́ть В + Accusative:</strong> <strong>игра́ть в футбо́л</strong> (to play football/soccer), <strong>в те́ннис</strong> (tennis), <strong>в ша́хматы</strong> (chess).</li>
        <li><strong>Musical Instruments → игра́ть НА + Prepositional:</strong> <strong>игра́ть на гита́ре</strong> (to play the guitar), <strong>на пиани́но</strong> (piano — indeclinable!), <strong>на скри́пке</strong> (violin).</li>
        <li><strong>Other Hobby Constructions:</strong> <strong>занима́ться + Instrumental</strong> (<em>занима́ться спо́ртом, пла́ванием, йо́гой</em>) and <strong>интересова́ться + Instrumental</strong> (<em>интересова́ться исто́рией, литерату́рой, кинемато́графом</em>).</li>
      </ul>
    `,
    quiz: [
      { q: "How do you say 'I have a headache' in Russian?", options: ["Я болю́ голова́.", "У меня́ боли́т голова́.", "Мне голова́ боли́т."], correct: 1, explain: "Russian uses «У меня́ боли́т + Nominative»: У меня́ боли́т голова́." },
      { q: "Which spelling follows the reflexive verb rule for 'She caught a cold'?", options: ["Она́ простуди́лася.", "Она́ простуди́лась.", "Она́ простуди́лся."], correct: 1, explain: "Reflexive verbs take -сь after a vowel (простуди́лась) and -ся after a consonant (простуди́лся)." },
      { q: "How do you say 'to play the guitar' (гита́ра) vs. 'to play football' (футбо́л)?", options: ["игра́ть в гита́ру / на футбо́ле", "игра́ть на гита́ре / в футбо́л", "игра́ть гита́ру / футбо́л"], correct: 1, explain: "Musical instruments take «игра́ть на + Prepositional» (на гита́ре), while sports/games take «игра́ть в + Accusative» (в футбо́л)." },
      { q: "Which letter is silent in the spelling of «со́лнце» (sun)?", options: ["с", "л", "ц"], correct: 1, explain: "«Со́лнце» is spelled with л (verified by со́лнышко), but pronounced [со́нцэ]." }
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
      <p>Read this adapted Level A2 travel story carefully, then study the <strong>guided grammar, aspect, and spelling breakdown</strong> below to see how all six cases and verb aspects work together in natural Russian.</p>

      <h2>1. Story: Путеше́ствие в Су́здаль (A Trip to Suzdal)</h2>
      <div class="ru-box">
        <p><strong>В про́шлую суббо́ту мы с дру́гом реши́ли пое́хать в стари́нный ру́сский го́род Су́здаль. У́тром мы се́ли на по́езд во Влади́мир, а пото́м пере́сели на авто́бус. Пого́да была́ прекра́сная: све́тило я́ркое со́лнце, хотя́ было немно́го прохла́дно.</strong></p>
        <p class="ru-meaning">Last Saturday my friend and I decided to go to the ancient Russian town of Suzdal. In the morning we took a train to Vladimir, and then transferred to a bus. The weather was wonderful: the bright sun was shining, although it was a little chilly.</p>
        <p><strong>Мы до́лго гуля́ли по ти́хим у́лицам, смотре́ли на дре́вние бе́лые це́ркви и зашли́ в ма́ленькое кафе́. Там мы заказа́ли горя́чий борщ и чай с мёдом. Ве́чером мы верну́лись домо́й уста́лые, но о́чень дово́льные!</strong></p>
        <p class="ru-meaning">We walked along the quiet streets for a long time, looked at the ancient white churches, and dropped into a small café. There we ordered hot borscht and tea with honey. In the evening we returned home tired, but very happy!</p>
      </div>

      <h2>2. Guided Grammar &amp; Aspect Breakdown</h2>
      <table class="grammar-table">
        <tr><th>Phrase from Story</th><th>Grammar &amp; Spelling Analysis</th></tr>
        <tr><td><strong>мы с дру́гом</strong></td><td><strong>Russian Idiom for «My friend and I»:</strong> Instead of <em>«мой друг и я»</em>, Russian says <strong>мы с + Instrumental</strong> (<em>мы с дру́гом, мы с сестро́й</em>) and uses a plural verb (<em>реши́ли</em>).</td></tr>
        <tr><td><strong>в про́шлую суббо́ту</strong></td><td><strong>Accusative Time:</strong> Feminine <em>суббо́та → суббо́ту</em> (note double <strong>бб</strong>).</td></tr>
        <tr><td><strong>во Влади́мир</strong></td><td><strong>Preposition «Во» + Accusative (Куда́?):</strong> Preposition <em>в</em> adds <strong>о</strong> before a word starting with <strong>В</strong> (<em>во Влади́мир</em>).</td></tr>
        <tr><td><strong>реши́ли, се́ли, зашли́, заказа́ли, верну́лись</strong></td><td><strong>Perfective (СВ) Action Chain:</strong> Sequential completed milestones that move the story forward. Notice reflexive <strong>-сь</strong> after a vowel in <em>верну́ли<strong>сь</strong></em>.</td></tr>
        <tr><td><strong>све́тило, до́лго гуля́ли, смотре́ли</strong></td><td><strong>Imperfective (НСВ) Background &amp; Duration:</strong> Background scene (<em>све́тило со́лнце</em> — silent <strong>л</strong>!) and prolonged process triggered by <strong>до́лго</strong> (for a long time).</td></tr>
        <tr><td><strong>по ти́хим у́лицам</strong></td><td><strong>Dative Plural after «По»:</strong> Movement along streets uses <strong>по + Dative</strong> (<em>у́лицы → у́лицам</em>).</td></tr>
      </table>

      <h2>3. Useful Travel Vocabulary from the Text</h2>
      <ul>
        <li><strong>стари́нный</strong> (ancient / historic — spelled with double <strong>нн</strong>), <strong>дре́вний</strong> (ancient), <strong>це́рковь</strong> (church — feminine noun in <strong>-ь</strong>; plural: <strong>це́ркви</strong>).</li>
        <li><strong>сесть на по́езд / авто́бус</strong> (to board / take a train or bus), <strong>пересе́сть на авто́бус</strong> (to transfer to a bus).</li>
        <li><strong>уста́лый</strong> (tired), <strong>дово́льный</strong> (pleased / happy / satisfied).</li>
      </ul>
    `,
    quiz: [
      { q: "How did the friends get from Vladimir to Suzdal?", options: ["Пешко́м (on foot)", "На авто́бусе (by bus)", "На самолёте (by plane)"], correct: 1, explain: "The text says: «...а пото́м пере́сели на авто́бус» (transferred to a bus)." },
      { q: "How does Russian naturally express 'My friend and I'?", options: ["Я с друг", "Мы с дру́гом", "Мой друг со я"], correct: 1, explain: "Russian uses the idiomatic construction «мы с + Instrumental case»: мы с дру́гом (with a plural verb)." },
      { q: "Why does the story use Imperfective «гуля́ли» in «Мы до́лго гуля́ли»?", options: ["Because it was a single completed result", "Because the adverb «до́лго» (for a long time) emphasizes duration/process", "Because it is in the future tense"], correct: 1, explain: "Duration markers like «до́лго» and «весь день» trigger Imperfective (НСВ) verbs." },
      { q: "Why is the preposition «во» used in «во Влади́мир»?", options: ["Because Влади́мир is plural", "Because the word starts with the letter В, so «в» adds «о» for pronunciation", "Because it is in the Prepositional case"], correct: 1, explain: "Before words starting with «в» + consonant (like Влади́мир or вто́рник), «в» becomes «во»." }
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
      <p>Congratulations on reaching the final lesson of <strong>Clear Russian: A1–A2</strong>! Before taking the <strong>Final Course Certification Exam</strong>, review this complete summary of the Level A2 syllabus (Modules 4–6):</p>

      <div class="ru-box">
        <div class="ru-word">Level A2 Complete Master Summary (Lessons 19–35)</div>
        <div class="ru-meaning">
          1. <strong>All 6 Cases &amp; Spelling Laws:</strong> Genitive (<em>нет сестры́ / вре́мени</em>, <em>2–4 часа́ / 5 часо́в</em>, origin <em>из / с / от</em>); Dative (<em>Ему́ 21 год / 22 го́да / 30 лет</em>, <em>Мне нра́вится / нра́вятся</em>, <em>к / по</em>); Accusative (objects &amp; <em>Куда́?</em>); Instrumental (<em>с / со</em>, professions after <em>быть / рабо́тать</em>, 5-letter rule <em>с му́ж<strong>ем</strong></em>); Prepositional (<em>Где? О чём?</em>).<br>
          2. <strong>Verb Aspects (НСВ vs. СВ):</strong> Imperfective (<em>чита́ть</em>) = process/habit; Perfective (<em>прочита́ть</em>) = single result (no present tense; <em>я прочита́ю</em> = simple future). Never use СВ after <em>бу́ду</em> or <em>начина́ть</em>! Negated imperatives take НСВ (<em>Не покупа́йте!</em>).<br>
          3. <strong>Verbs of Motion:</strong> Unprefixed: <em>идти́ / ходи́ть</em> (foot) vs. <em>е́хать / е́здить</em> (transport). Prefixed pairs become <strong>СВ / НСВ</strong> (<em>прийти́ / приходи́ть</em>, <em>прие́хать / приезжа́ть</em>; Hard Sign <strong>Ъ</strong> in <em>въе́хать</em>).<br>
          4. <strong>Dates, Comparatives &amp; Complex Clauses:</strong> Dates answering <em>Когда́?</em> take Genitive (<em>Пе́рвого ма́я</em>). Comparatives (<em>лу́чше, ху́же, бо́льше, ме́ньше, доро́же, про́ще</em>) + <em>, чем + Nom.</em> or Genitive. Always put commas before <em>потому́ что, поэ́тому, что́бы</em> (+ past tense when subjects change!), <em>е́сли, хотя́, кото́рый</em>.
        </div>
      </div>

      <h2>What Comes Next: Your Path to Level B1 (Intermediate)</h2>
      <p>By completing all 36 lessons of <strong>Clear Russian: A1–A2</strong>, you have mastered the complete grammatical skeleton of the Russian language. On <strong>Level B1</strong>, you will expand into:</p>
      <ul>
        <li>All 12 spatial prefixes of motion verbs and idiomatic expressions;</li>
        <li>Full declension of plural nouns, adjectives, and compound numbers;</li>
        <li>Active and passive participles (<em>прича́стия</em>) and verbal adverbs (<em>дееприча́стия</em>) for reading Russian news and classic literature;</li>
        <li>Confident spontaneous speaking and debate on culture, work, and society.</li>
      </ul>
      <p>Complete all 12 exam questions below to earn your <strong>Level A2 Completion Score</strong>!</p>
    `,
    quiz: [
      { q: "1. Complete: «Мы встре́тимся ___ полчаса́.» (in half an hour — future)", options: ["наза́д", "че́рез", "с"], correct: 1, explain: "Future time offset ('in X time') uses «че́рез + Accusative»: че́рез полчаса́." },
      { q: "2. Complete: «Э́тот слова́рь гора́здо ___ , чем тот.» (better)", options: ["хороше́е", "лу́чше", "са́мый лу́чший"], correct: 1, explain: "Comparative of хоро́ший is лу́чше." },
      { q: "3. Complete: «Я интересу́юсь ру́сской ___ .» (литерату́ра)", options: ["литерату́ра", "литерату́ру", "литерату́рой"], correct: 2, explain: "Интересова́ться takes the Instrumental case: литерату́рой." },
      { q: "4. Complete: «Когда́ мы ___ в о́фис, совеща́ние уже́ началось.» (arrived on foot)", options: ["ушли́", "пришли́", "вы́шли"], correct: 1, explain: "Arrival on foot (plural past) = пришли́." },
      { q: "5. Complete: «У моего́ дру́га нет ___ .» (вре́мя — time)", options: ["вре́мя", "вре́мени", "вре́мы"], correct: 1, explain: "Neuter nouns in -мя insert -ен- in the Genitive case: нет вре́мени." },
      { q: "6. Choose the right age form: «Мое́й сестре́ 31 ___ .»", options: ["год", "го́да", "лет"], correct: 0, explain: "Numbers ending in 1 (except 11) take «год»: три́дцать оди́н год." },
      { q: "7. Which sentence correctly expresses a completed future action?", options: ["За́втра я бу́ду прочита́ть э́ту кни́гу.", "За́втра я прочита́ю э́ту кни́гу.", "За́втра я на́чал прочита́ть э́ту кни́гу."], correct: 1, explain: "Perfective verbs form the simple future in one word without «бу́ду»: я прочита́ю." },
      { q: "8. Complete (different subjects): «Учи́тель хо́чет, что́бы студе́нты много ___ .» (чита́ть)", options: ["чита́ют", "чита́ли", "чита́ть"], correct: 1, explain: "When two different subjects appear with «что́бы», Russian requires the past-tense form (-л / -ла / -ли): чита́ли." },
      { q: "9. How do you say 'On May 9th' (answering Когда́?) in Russian?", options: ["В девя́тое ма́я", "Девя́того ма́я", "Девя́тый май"], correct: 1, explain: "Calendar dates answering 'When?' use the Genitive case with no preposition: Девя́того ма́я." },
      { q: "10. Complete: «Э́то кни́га, ___ я купи́л вчера́ в Москве́.» (кото́рый)", options: ["кото́рая", "кото́рую", "кото́рой"], correct: 1, explain: "«Кни́га» is feminine singular, and inside the second clause it is the direct object of «купи́л» (Accusative) → кото́рую." },
      { q: "11. Which spelling follows Russian orthography for 'to drive in' (в + е́хать) and 'to get done' (с + де́лать)?", options: ["ве́хать / зде́лать", "въе́хать / сде́лать", "вье́хать / сде́лать"], correct: 1, explain: "Consonant prefixes add a Hard Sign (Ъ) before е (въе́хать), and Russian has no prefix «з-» (always write С: сде́лать)." },
      { q: "12. How do you say 'to play the piano' (пиани́но) vs. 'to play chess' (ша́хматы)?", options: ["игра́ть в пиани́но / на ша́хматах", "игра́ть на пиани́но / в ша́хматы", "игра́ть пиани́но / ша́хматы"], correct: 1, explain: "Musical instruments take «игра́ть на + Prepositional» (на пиани́но), while games/sports take «игра́ть в + Accusative» (в ша́хматы)." }
    ]
  }
];
