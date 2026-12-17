/* =========================================================
   Easy Python PRO — языки сайта: русский (основной), қазақша, English.
   • Интерфейс переводится словарём ниже: каждый русский текст на странице
     заменяется переводом (код, вывод программ и ввод ученика не трогаются).
   • Уроки, задачи и тесты — в файлах i18n/<язык>.<модуль>.js: они
     накладываются на courses_data.js. Чего нет в переводе — остаётся по-русски.
   Язык: ?lang=kz | ?lang=en | ?lang=ru, запоминается в браузере.
   ========================================================= */
(function () {
  "use strict";
  const KEY = "eppro.lang";
  const LANGS = { ru: "Рус", kz: "Қаз", en: "Eng" };
  let lang = "ru";
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS[q]) localStorage.setItem(KEY, q);
    lang = localStorage.getItem(KEY) || "ru";
    if (!LANGS[lang]) lang = "ru";
  } catch (e) {}
  const KI = lang === "kz" ? 1 : lang === "en" ? 2 : 0;

  /* ---------- словарь интерфейса: [русский, қазақша, English] ---------- */
  const D = [
    // шапка, меню
    ["Песочница", "Құмсалғыш", "Sandbox"],
    ["# первая программа", "# алғашқы бағдарлама", "# my first program"],
    ['f"{name}, тест сдан!"', 'f"{name}, тест тапсырылды!"', 'f"{name}, test passed!"'],
    ['"Ещё одна попытка"', '"Тағы бір әрекет"', '"One more try"'],
    [">>> Алия, тест сдан!", ">>> Әлия, тест тапсырылды!", ">>> Aliya, test passed!"],
    ["Easy Python PRO — Python для ЕНТ", "Easy Python PRO — ҰБТ-ға арналған Python", "Easy Python PRO — Python for the UNT"],
    ["для школ и учителей", "мектептер мен мұғалімдерге", "for schools and teachers"],
    ["Python загружается…", "Python жүктелуде…", "Loading Python…"],
    ["Python 3 готов", "Python 3 дайын", "Python 3 ready"],
    ["Python 3 готов (без таймаута)", "Python 3 дайын (уақыт шектеусіз)", "Python 3 ready (no timeout)"],
    ["Python не загрузился", "Python жүктелмеді", "Python failed to load"],
    ["Выполняется…", "Орындалуда…", "Running…"],
    ["Состояние интерпретатора Python", "Python интерпретаторының күйі", "Python interpreter status"],
    ["Сменить тему", "Тақырыпты ауыстыру", "Change theme"],
    ["Светлая / тёмная тема", "Ашық / қараңғы тақырып", "Light / dark theme"],
    ["Открыть меню", "Мәзірді ашу", "Open menu"],
    ["Навигация по курсу", "Курс бойынша навигация", "Course navigation"],
    ["Прогресс курса", "Курс прогресі", "Course progress"],
    ["Главная", "Басты бет", "Home"],
    ["Модули", "Модульдер", "Modules"],
    ["Пройден", "Өтілді", "Completed"],
    ["Пройден ✓", "Өтілді ✓", "Completed ✓"],
    ["В разработке", "Әзірленуде", "In development"],
    ["Скоро", "Жақында", "Soon"],
    ["Теория", "Теория", "Theory"],
    ["Практика", "Практика", "Practice"],
    ["Отработка", "Пысықтау", "Extra practice"],
    ["Тест", "Тест", "Quiz"],
    ["Курс", "Курс", "Course"],
    // главная
    ["PRO · для учителей", "PRO · мұғалімдерге", "PRO · for teachers"],
    ["формат ЕНТ", "ҰБТ форматы", "UNT format"],
    ["Python в браузере", "Python браузерде", "Python in the browser"],
    ["Открыть песочницу", "Құмсалғышты ашу", "Open the sandbox"],
    ["Все доступные модули пройдены 🎉", "Барлық қолжетімді модуль өтілді 🎉", "All available modules completed 🎉"],
    ["общий прогресс", "жалпы прогресс", "overall progress"],
    ["уроков изучено", "сабақ оқылды", "lessons studied"],
    ["задач решено", "есеп шығарылды", "tasks solved"],
    ["задач для отработки (обязательно)", "пысықтау есептері (міндетті)", "extra practice tasks (required)"],
    ["тестов сдано", "тест тапсырылды", "quizzes passed"],
    ["Программа курса", "Курс бағдарламасы", "Course outline"],
    ["Отработка: дополнительные задачи", "Пысықтау: қосымша есептер", "Extra practice: additional tasks"],
    ["В каждом модуле — 20 и больше задач для тренировки сверх основных.", "Әр модульде негізгі есептерден бөлек жаттығуға арналған 20-дан астам есеп бар.", "Every module has 20+ practice tasks on top of the main ones."],
    ["Они обязательны:", "Олар міндетті:", "They are required:"],
    ["модуль засчитывается, только когда решены и основные задачи, и все задачи отработки.", "модуль негізгі есептер де, барлық пысықтау есептері де шығарылғанда ғана есептеледі.", "a module counts as complete only when both the main tasks and all extra practice tasks are solved."],
    ["Как устроен каждый модуль", "Әр модуль қалай құрылған", "How each module works"],
    ["1. Теория", "1. Теория", "1. Theory"],
    ["2. Практика", "2. Практика", "2. Practice"],
    ["3. Тест", "3. Тест", "3. Quiz"],
    ["Короткие уроки с примерами. Любой пример можно выполнить прямо на странице или отправить в песочницу.", "Мысалдары бар қысқа сабақтар. Кез келген мысалды осы бетте орындауға немесе құмсалғышқа жіберуге болады.", "Short lessons with examples. Any example can be run right on the page or sent to the sandbox."],
    ["Основные задачи и обязательная отработка (20+ задач). Кнопка «Проверить» прогоняет решение через открытые и скрытые тесты.", "Негізгі есептер және міндетті пысықтау (20+ есеп). «Тексеру» батырмасы шешімді ашық және жасырын тесттер арқылы өткізеді.", "Main tasks and required extra practice (20+ tasks). The “Check” button runs your solution through open and hidden tests."],
    ["Прогресс хранится в этом браузере и в журнале учителя.", "Прогресс осы браузерде және мұғалім журналында сақталады.", "Progress is saved in this browser and in the teacher's journal."],
    ["Прогресс хранится только в этом браузере.", "Прогресс тек осы браузерде сақталады.", "Progress is saved only in this browser."],
    ["Сбросить прогресс", "Прогресті тазалау", "Reset progress"],
    ["Для учителя", "Мұғалімге", "For teachers"],
    ["Продолжить", "Жалғастыру", "Continue"],
    ["Начать", "Бастау", "Start"],
    ["Начать обучение", "Оқуды бастау", "Start learning"],
    ["Продолжить отработку", "Пысықтауды жалғастыру", "Continue practice"],
    ["Начать отработку", "Пысықтауды бастау", "Start practice"],
    ["Удалить весь прогресс, сохранённый код и результаты тестов?", "Барлық прогресті, сақталған кодты және тест нәтижелерін өшіру керек пе?", "Delete all progress, saved code and quiz results?"],
    ["Прогресс сброшен", "Прогресс тазаланды", "Progress reset"],
    ["Прогресс модуля:", "Модуль прогресі:", "Module progress:"],
    ["Модуль в разработке", "Модуль әзірленуде", "Module in development"],
    ["Что будет в модуле", "Модульде не болады", "What the module will cover"],
    // уроки
    ["Назад", "Артқа", "Back"],
    ["Я изучил(а) урок — к практике", "Сабақты оқыдым — практикаға", "I've studied the lesson — to practice"],
    ["Я изучил(а) урок — дальше", "Сабақты оқыдым — әрі қарай", "I've studied the lesson — next"],
    ["✓ Изучено — к практике", "✓ Оқылды — практикаға", "✓ Studied — to practice"],
    ["✓ Изучено — дальше", "✓ Оқылды — әрі қарай", "✓ Studied — next"],
    ["Изучено — к практике", "Оқылды — практикаға", "Studied — to practice"],
    ["Изучено — дальше", "Оқылды — әрі қарай", "Studied — next"],
    ["В песочницу", "Құмсалғышқа", "To sandbox"],
    ["Выполнить", "Орындау", "Run"],
    ["Ждём загрузки Python…", "Python жүктелуін күтеміз…", "Waiting for Python to load…"],
    ["(нет вывода)", "(шығару жоқ)", "(no output)"],
    ["Типичный вопрос ЕНТ", "ҰБТ-ның типтік сұрағы", "Typical UNT question"],
    ["Осторожно", "Абайлаңыз", "Careful"],
    ["Запомните", "Есте сақтаңыз", "Remember"],
    // редактор
    ["Очистить консоль", "Консольді тазалау", "Clear console"],
    ["Запустить", "Іске қосу", "Run"],
    ["Ввод (stdin)", "Енгізу (stdin)", "Input (stdin)"],
    ["Данные для input(): по одной строке на каждый вызов", "input() үшін деректер: әр шақыруға бір жол", "Data for input(): one line per call"],
    ["Консоль вывода", "Шығару консолі", "Output console"],
    ["Нажмите «Запустить», чтобы выполнить программу.", "Бағдарламаны орындау үшін «Іске қосу» батырмасын басыңыз.", "Press “Run” to execute the program."],
    ["Программа использует input(). Впишите входные данные в поле «Ввод (stdin)» — по одной строке на каждый вызов input().", "Бағдарлама input() қолданады. Кіріс деректерін «Енгізу (stdin)» өрісіне жазыңыз — әр input() шақыруына бір жол.", "The program uses input(). Type the input data into the “Input (stdin)” field — one line per input() call."],
    ["Программа завершилась без вывода.", "Бағдарлама ештеңе шығармай аяқталды.", "The program finished without output."],
    ["⏱ Превышено время выполнения. Скорее всего, в программе бесконечный цикл (условие while никогда не становится ложным) или она ждёт ввода.", "⏱ Орындалу уақыты асып кетті. Бағдарламада шексіз цикл бар (while шарты ешқашан жалған болмайды) немесе ол енгізуді күтуде.", "⏱ Time limit exceeded. Most likely the program has an infinite loop (the while condition never becomes false) or it is waiting for input."],
    ["⏱ Превышено время выполнения", "⏱ Орындалу уақыты асып кетті", "⏱ Time limit exceeded"],
    // подсказки к ошибкам Python
    ["Имя не найдено: переменная или функция используется до того, как ей присвоено значение, либо в имени опечатка. Помните: Python различает регистр (Sum ≠ sum).", "Атау табылмады: айнымалы немесе функция мән берілмей тұрып қолданылған, не атауында қате бар. Есте сақтаңыз: Python бас және кіші әріптерді ажыратады (Sum ≠ sum).", "Name not found: a variable or function is used before it gets a value, or the name has a typo. Remember: Python is case-sensitive (Sum ≠ sum)."],
    ["Операция применена к несовместимым типам. Частая причина — забыли преобразовать ввод: input() всегда возвращает строку, нужно int(input()).", "Амал үйлеспейтін типтерге қолданылды. Жиі себебі — енгізуді түрлендіруді ұмытқан: input() әрқашан жол қайтарады, int(input()) керек.", "An operation was applied to incompatible types. A common cause: you forgot to convert the input — input() always returns a string, you need int(input())."],
    ["Неподходящее значение: например, int('3.5') или int('abc'). Проверьте формат входных данных.", "Жарамсыз мән: мысалы, int('3.5') немесе int('abc'). Кіріс деректерінің пішімін тексеріңіз.", "Unsuitable value: e.g. int('3.5') or int('abc'). Check the input format."],
    ["Деление на ноль. Проверьте делитель перед операциями /, // и %.", "Нөлге бөлу. /, // және % амалдарының алдында бөлгішті тексеріңіз.", "Division by zero. Check the divisor before /, // and %."],
    ["Ошибка отступов: тело if / for / while / def сдвигается на одинаковое число пробелов (обычно 4).", "Шегініс қатесі: if / for / while / def денесі бірдей бос орын санына жылжиды (әдетте 4).", "Indentation error: the body of if / for / while / def must be indented by the same number of spaces (usually 4)."],
    ["Смешаны табуляции и пробелы в отступах. Используйте только пробелы.", "Шегіністерде табуляция мен бос орын араласқан. Тек бос орын қолданыңыз.", "Tabs and spaces are mixed in indentation. Use spaces only."],
    ["Синтаксическая ошибка: проверьте двоеточие после if / elif / else / for / while, парность скобок и кавычек, = вместо ==.", "Синтаксистік қате: if / elif / else / for / while соңындағы қос нүктені, жақшалар мен тырнақшалардың жұптығын, == орнына = жазылмағанын тексеріңіз.", "Syntax error: check the colon after if / elif / else / for / while, matching brackets and quotes, = instead of ==."],
    ["Обращение к несуществующему индексу. Индексы начинаются с 0, последний — len(x) - 1.", "Жоқ индекске жүгіну. Индекстер 0-ден басталады, соңғысы — len(x) - 1.", "Index out of range. Indices start at 0, the last one is len(x) - 1."],
    ["В словаре нет такого ключа.", "Сөздікте мұндай кілт жоқ.", "The dictionary has no such key."],
    ["У объекта нет такого метода/атрибута. Проверьте тип переменной и написание метода.", "Объектіде мұндай әдіс/атрибут жоқ. Айнымалының типін және әдістің жазылуын тексеріңіз.", "The object has no such method/attribute. Check the variable's type and the method name."],
    ["Слишком глубокая рекурсия: проверьте базовый случай.", "Рекурсия тым терең: базалық жағдайды тексеріңіз.", "Recursion too deep: check the base case."],
    ["Программа вызвала input(), но входные данные закончились. Заполните поле «Ввод (stdin)» — по одной строке на каждый input().", "Бағдарлама input() шақырды, бірақ кіріс деректері таусылды. «Енгізу (stdin)» өрісін толтырыңыз — әр input() үшін бір жол.", "The program called input(), but the input ran out. Fill in the “Input (stdin)” field — one line per input()."],
    ["Файл не найден. Проверьте имя файла (с расширением) и режим: в режиме \"r\" файл должен уже существовать.", "Файл табылмады. Файл атауын (кеңейтіммен) және режимді тексеріңіз: \"r\" режимінде файл бұрыннан болуы керек.", "File not found. Check the file name (with extension) and the mode: in \"r\" mode the file must already exist."],
    ["Проверка assert не прошла: функция вернула не то значение.", "assert тексеруі өтпеді: функция басқа мән қайтарды.", "The assert check failed: the function returned a wrong value."],
    // задачи
    ["Лёгкая", "Жеңіл", "Easy"],
    ["Средняя", "Орташа", "Medium"],
    ["Сложная", "Күрделі", "Hard"],
    ["Предыдущая задача", "Алдыңғы есеп", "Previous task"],
    ["Следующая задача", "Келесі есеп", "Next task"],
    ["Выбор задачи", "Есепті таңдау", "Choose a task"],
    ["Основные", "Негізгі", "Main"],
    ["Отработка (обязательно)", "Пысықтау (міндетті)", "Extra practice (required)"],
    ["Задачи для отработки", "Пысықтау есептері", "Extra practice tasks"],
    ["— обязательны для зачёта модуля", "— модульді есептеу үшін міндетті", "— required to complete the module"],
    ["Примеры", "Мысалдар", "Examples"],
    ["Ввод", "Енгізу", "Input"],
    ["Вывод", "Шығару", "Output"],
    ["вычисляется…", "есептелуде…", "computing…"],
    ["(ошибка эталона)", "(үлгі шешімде қате)", "(reference error)"],
    ["Подсказка", "Кеңес", "Hint"],
    ["Проверить решение", "Шешімді тексеру", "Check solution"],
    ["Сброс", "Бастапқы код", "Reset"],
    ["Вернуть стартовый код", "Бастапқы кодты қайтару", "Restore the starter code"],
    ["Вернуть стартовый код? Текущее решение будет потеряно.", "Бастапқы кодты қайтару керек пе? Қазіргі шешім жоғалады.", "Restore the starter code? Your current solution will be lost."],
    ["Ваше решение", "Сіздің шешіміңіз", "Your solution"],
    ["Эталонное решение", "Үлгі шешім", "Reference solution"],
    ["Ожидается", "Күтіледі", "Expected"],
    ["Получено", "Алынды", "Got"],
    ["Результат", "Нәтиже", "Result"],
    ["скрытый тест", "жасырын тест", "hidden test"],
    ["скрыто", "жасырын", "hidden"],
    ["без ошибок", "қатесіз", "no errors"],
    ["(пусто)", "(бос)", "(empty)"],
    ["пройден", "өтті", "passed"],
    ["Неверный ответ", "Жауап қате", "Wrong answer"],
    ["Ошибка в эталонном решении задачи", "Есептің үлгі шешімінде қате", "Error in the reference solution"],
    ["Превышено время (бесконечный цикл?)", "Уақыт асып кетті (шексіз цикл?)", "Time limit exceeded (infinite loop?)"],
    ["Функция вернула неверный результат", "Функция қате нәтиже қайтарды", "The function returned a wrong result"],
    ["Задача решена! +1 к прогрессу", "Есеп шығарылды! Прогреске +1", "Task solved! +1 to progress"],
    ["Подумайте о граничных случаях (ноль, отрицательные числа, равные значения).", "Шекаралық жағдайларды ойлаңыз (нөл, теріс сандар, тең мәндер).", "Think about edge cases (zero, negative numbers, equal values)."],
    ["Перейти к тесту", "Тестке өту", "Go to the quiz"],
    ["ИИ-разбор", "ЖИ талдауы", "AI review"],
    ["ИИ: как улучшить код?", "ЖИ: кодты қалай жақсартуға болады?", "AI: how to improve the code?"],
    ["ИИ: почему не работает?", "ЖИ: неге жұмыс істемейді?", "AI: why doesn't it work?"],
    ["Claude читает ваш код…", "Claude кодыңызды оқып жатыр…", "Claude is reading your code…"],
    ["Нет связи с ИИ. Проверьте интернет.", "ЖИ-мен байланыс жоқ. Интернетті тексеріңіз.", "No connection to the AI. Check your internet."],
    ["Не получилось получить разбор", "Талдау алу мүмкін болмады", "Could not get a review"],
    // тесты
    ["Один ответ", "Бір жауап", "Single answer"],
    ["Несколько ответов", "Бірнеше жауап", "Multiple answers"],
    ["Соответствие", "Сәйкестік", "Matching"],
    ["Впишите ответ", "Жауапты жазыңыз", "Type the answer"],
    ["Отметьте все верные варианты.", "Барлық дұрыс нұсқаны белгілеңіз.", "Select all correct options."],
    ["— выберите —", "— таңдаңыз —", "— choose —"],
    ["Ваш ответ", "Сіздің жауабыңыз", "Your answer"],
    ["Верно", "Дұрыс", "Correct"],
    ["Верно:", "Дұрыс:", "Correct:"],
    ["Процент:", "Пайыз:", "Percent:"],
    ["Баллы:", "Ұпай:", "Points:"],
    ["Верные пары:", "Дұрыс жұптар:", "Correct pairs:"],
    ["Правильный ответ:", "Дұрыс жауап:", "Correct answer:"],
    ["✓ Верно", "✓ Дұрыс", "✓ Correct"],
    ["✗ Неверно", "✗ Қате", "✗ Wrong"],
    ["Неверно", "Қате", "Wrong"],
    ["Итоговый тест модуля", "Модульдің қорытынды тесті", "Final module quiz"],
    ["Итоговый тест", "Қорытынды тест", "Final quiz"],
    ["Лучший результат", "Ең жақсы нәтиже", "Best result"],
    ["зачёт", "есептелді", "passed"],
    ["Ответьте на вопросы и нажмите «Завершить тест».", "Сұрақтарға жауап беріп, «Тестті аяқтау» батырмасын басыңыз.", "Answer the questions and press “Finish the quiz”."],
    ["Завершить тест", "Тестті аяқтау", "Finish the quiz"],
    ["Тест сдан! 🎉", "Тест тапсырылды! 🎉", "Quiz passed! 🎉"],
    ["Тест не сдан", "Тест тапсырылмады", "Quiz not passed"],
    ["Ни одной ошибки — отличная работа!", "Бірде-бір қате жоқ — керемет жұмыс!", "Not a single mistake — great work!"],
    ["Пройти заново", "Қайта өту", "Try again"],
    ["Повторить теорию", "Теорияны қайталау", "Review the theory"],
    ["Следующий модуль", "Келесі модуль", "Next module"],
    ["Типы вопросов: один ответ, несколько ответов, соответствие, ввод ответа.", "Сұрақ түрлері: бір жауап, бірнеше жауап, сәйкестік, жауапты жазу.", "Question types: single answer, multiple answers, matching, typed answer."],
    ["Типы вопросов: один ответ, несколько ответов, соответствие, ввод ответа. Сдача этого теста засчитывает модуль. Для тренировки есть 100 вопросов в частях «Тренажёр 1–4».", "Сұрақ түрлері: бір жауап, бірнеше жауап, сәйкестік, жауапты жазу. Осы тестті тапсырсаңыз, модуль есептеледі. Жаттығу үшін «Жаттықтырғыш 1–4» бөлімдерінде 100 сұрақ бар.", "Question types: single answer, multiple answers, matching, typed answer. Passing this quiz completes the module. For practice there are 100 questions in “Trainer 1–4”."],
    ["Тренажёр: 100 вопросов в 4 частях — один ответ, несколько ответов, соответствие. Результат сохраняется, но на зачёт модуля не влияет: зачёт даёт итоговый тест.", "Жаттықтырғыш: 4 бөлімде 100 сұрақ — бір жауап, бірнеше жауап, сәйкестік. Нәтиже сақталады, бірақ модульді есептеуге әсер етпейді: оны қорытынды тест береді.", "Trainer: 100 questions in 4 parts — single answer, multiple answers, matching. The result is saved but does not affect module completion: the final quiz does."],
    ["Вопросы опираются на общий контекст — ситуацию и программу, как в ЕНТ. Модуль зачтён, если сдан хотя бы один вариант.", "Сұрақтар ҰБТ-дағыдай ортақ контекстке — жағдай мен бағдарламаға сүйенеді. Кемінде бір нұсқа тапсырылса, модуль есептеледі.", "Questions rely on a shared context — a situation and a program, as in the UNT. The module counts once at least one variant is passed."],
    // песочница
    ["Свободный запуск Python 3 в браузере. Код сохраняется автоматически.", "Python 3-ті браузерде еркін іске қосу. Код автоматты түрде сақталады.", "Run Python 3 freely in the browser. Code is saved automatically."],
    ["Как работает ввод", "Енгізу қалай жұмыс істейді", "How input works"],
    ["Введите код класса, который дал учитель:", "Мұғалім берген сынып кодын енгізіңіз:", "Enter the class code your teacher gave you:"],
    ["Добавлен прогресс с другого устройства", "Басқа құрылғыдағы прогресс қосылды", "Progress from another device added"],
    ["Прогресс восстановлен", "Прогресс қалпына келтірілді", "Progress restored"],
    // окно входа ученика
    ["Регистрация", "Тіркелу", "Sign up"],
    ["Вход", "Кіру", "Log in"],
    ["С возвращением!", "Қайта оралуыңызбен!", "Welcome back!"],
    ["Давай познакомимся", "Танысайық", "Let's get acquainted"],
    ["Уже занимались? Введите те же имя, класс и PIN, что при регистрации, — прогресс загрузится на это устройство.", "Бұрын оқыдыңыз ба? Тіркелгендегі атыңызды, сыныбыңызды және PIN-ді енгізіңіз — прогресс осы құрылғыға жүктеледі.", "Studied before? Enter the same name, class and PIN you used to sign up — your progress will load on this device."],
    ["Учитель будет видеть ваши уроки, проверки задач и результаты тестов. PIN нужен, чтобы продолжить с другого устройства.", "Мұғалім сабақтарыңызды, есеп тексерулерін және тест нәтижелерін көреді. PIN басқа құрылғыдан жалғастыру үшін керек.", "Your teacher will see your lessons, task checks and quiz results. The PIN lets you continue on another device."],
    ["Фамилия и имя", "Тегі мен аты", "Last and first name"],
    ["Например: Ахметова Алия", "Мысалы: Ахметова Әлия", "e.g. Akhmetova Aliya"],
    ["Класс", "Сынып", "Class"],
    ["Например: 11А", "Мысалы: 11А", "e.g. 11A"],
    ["PIN — 4 цифры", "PIN — 4 цифр", "PIN — 4 digits"],
    ["Ваш PIN", "Сіздің PIN", "Your PIN"],
    ["Придумайте и запомните", "Ойлап тауып, есте сақтаңыз", "Make one up and remember it"],
    ["Код класса от учителя", "Мұғалімнен сынып коды", "Class code from your teacher"],
    ["(если есть)", "(бар болса)", "(if you have one)"],
    ["Например: K7X2QP", "Мысалы: K7X2QP", "e.g. K7X2QP"],
    ["Войти", "Кіру", "Log in"],
    ["Зарегистрироваться", "Тіркелу", "Sign up"],
    ["Забыли PIN? Попросите учителя сбросить его в кабинете.", "PIN-ді ұмыттыңыз ба? Мұғалімнен оны кабинетте қалпына келтіруді сұраңыз.", "Forgot your PIN? Ask your teacher to reset it in the teacher's cabinet."],
    ["Я учитель — войти в кабинет", "Мен мұғаліммін — кабинетке кіру", "I'm a teacher — open the cabinet"],
    ["Проверяем код…", "Кодты тексереміз…", "Checking the code…"],
    ["Не удалось проверить код — нет связи.", "Кодты тексеру мүмкін болмады — байланыс жоқ.", "Could not check the code — no connection."],
    ["PIN — ровно 4 цифры.", "PIN — дәл 4 цифр.", "The PIN must be exactly 4 digits."],
    ["Ищем…", "Іздеп жатырмыз…", "Searching…"],
    ["Не найдено.", "Табылмады.", "Not found."],
    ["Ученик не найден", "Оқушы табылмады", "Student not found"],
    ["Нет связи с журналом. Проверьте интернет.", "Журналмен байланыс жоқ. Интернетті тексеріңіз.", "No connection to the journal. Check your internet."],
    ["Нет связи с журналом. Попробуйте позже.", "Журналмен байланыс жоқ. Кейінірек көріңіз.", "No connection to the journal. Try later."],
    ["Код класса не найден. Проверьте его у учителя или оставьте поле пустым.", "Сынып коды табылмады. Оны мұғаліммен тексеріңіз немесе өрісті бос қалдырыңыз.", "Class code not found. Check it with your teacher or leave the field empty."],
    ["Класс с таким кодом не найден", "Мұндай кодпен сынып табылмады", "No class with this code"],
    ["Код не найден", "Код табылмады", "Code not found"],
    ["Класс не найден", "Сынып табылмады", "Class not found"],
    ["Сменить ученика? Прогресс на этом устройстве будет очищен (его можно восстановить по имени, классу и PIN).", "Оқушыны ауыстыру керек пе? Осы құрылғыдағы прогресс тазаланады (оны аты, сыныбы және PIN бойынша қалпына келтіруге болады).", "Switch student? Progress on this device will be cleared (it can be restored by name, class and PIN)."],
    ["Сменить", "Ауыстыру", "Switch"],
    ["Другой класс", "Басқа сынып", "Other class"],
    ["Класс не выбран", "Сынып таңдалмаған", "No class selected"],
    ["Ввести код класса", "Сынып кодын енгізу", "Enter class code"],
  ];

  /* ---------- шаблоны с числами и именами ---------- */
  const P = [
    [/^Модуль (\d+)$/, "$1-модуль", "Module $1"],
    [/^Модуль (\d+)\. (.+)$/, "$1-модуль. $2", "Module $1. $2"],
    [/^(\d+) из (\d+) шагов$/, "$2 қадамның $1-і", "$1 of $2 steps"],
    [/^(\d+) модулей$/, "$1 модуль", "$1 modules"],
    [/^(?:\+ )?(\d+) задач для отработки$/, "$1 пысықтау есебі", "$1 extra practice tasks"],
    [/^(\d+) задач с автопроверкой\.$/, "Автотексерісі бар $1 есеп.", "$1 auto-graded tasks."],
    [/^Задача (\d+)$/, "$1-есеп", "Task $1"],
    [/^Задача (\d+)\.(?: (.*))?$/s, (m, n, t) => `${n}-есеп.${t ? " " + t : ""}`, (m, n, t) => `Task ${n}.${t ? " " + t : ""}`],
    [/^Доп\. (\d+)\.(?: (.*))?$/s, (m, n, t) => `Қос. ${n}.${t ? " " + t : ""}`, (m, n, t) => `Extra ${n}.${t ? " " + t : ""}`],
    [/^Доп\. (\d+)$/, "Қос. $1", "Extra $1"],
    [/^Теория \((\d+\/\d+)\)$/, "Теория ($1)", "Theory ($1)"],
    [/^Практика \((\d+\/\d+)\)$/, "Практика ($1)", "Practice ($1)"],
    [/^Отработка \((\d+\/\d+)\)$/, "Пысықтау ($1)", "Extra practice ($1)"],
    [/^Тест \((\d+%)\)$/, "Тест ($1)", "Quiz ($1)"],
    [/^(Продолжить|Начать обучение): (.+)$/, (m, a, b) => (a === "Продолжить" ? "Жалғастыру" : "Оқуды бастау") + ": " + b, (m, a, b) => (a === "Продолжить" ? "Continue" : "Start learning") + ": " + b],
    [/^Тест: (.+)$/, "Тест: $1", "Quiz: $1"],
    [/^Задача: (.+)$/, "Есеп: $1", "Task: $1"],
    [/^Урок: (.+)$/, "Сабақ: $1", "Lesson: $1"],
    [/^Ввод: (.+)$/, "Енгізу: $1", "Input: $1"],
    [/^Контекст: (.*)$/, "Контекст: $1", "Context: $1"],
    [/^Проверка… (\d+) \/ (\d+)$/, "Тексеру… $1 / $2", "Checking… $1 / $2"],
    [/^Решение принято! Пройдено тестов: (\d+) из (\d+)$/, "Шешім қабылданды! Өткен тесттер: $1 / $2", "Solution accepted! Tests passed: $1 of $2"],
    [/^Пройдено (\d+) из (\d+)\. Первая ошибка — тест №(\d+)( \(скрытый\))?: (.+?)\.( Подумайте о граничных случаях \(ноль, отрицательные числа, равные значения\)\.)?$/,
      (m, a, b, c, hid, r, edge) => `${b} тесттің ${a}-і өтті. Алғашқы қате — №${c} тест${hid ? " (жасырын)" : ""}: ${tr(r)}.${edge ? " " + tr(edge.trim()) : ""}`,
      (m, a, b, c, hid, r, edge) => `Passed ${a} of ${b}. First error — test #${c}${hid ? " (hidden)" : ""}: ${tr(r)}.${edge ? " " + tr(edge.trim()) : ""}`],
    [/^Ошибка выполнения: (\w+)$/, "Орындау қатесі: $1", "Runtime error: $1"],
    [/^(\d+) мс$/, "$1 мс", "$1 ms"],
    [/^Вопрос (\d+) · (\d+) балл(?:а|ов)?$/, "$1-сұрақ · $2 ұпай", (m, a, b) => `Question ${a} · ${b} point${b === "1" ? "" : "s"}`],
    [/^Верно: (.+)$/s, "Дұрыс: $1", "Correct: $1"],
    [/^Верные пары:(.*)$/s, "Дұрыс жұптар:$1", "Correct pairs:$1"],
    [/^Правильный ответ:(.*)$/s, "Дұрыс жауап:$1", "Correct answer:$1"],
    [/^◐ Частично верно \((\d+) из (\d+)\)$/, "◐ Жартылай дұрыс ($2 ішінен $1)", "◐ Partly correct ($1 of $2)"],
    [/^Вариант (\d+)$/, "$1-нұсқа", "Variant $1"],
    [/^Тренажёр (\d+)$/, "Жаттықтырғыш $1", "Trainer $1"],
    [/^Тренажёр, часть (\d+) \(вопросы (\d+)–(\d+) из 100\)$/, "Жаттықтырғыш, $1-бөлім (100 сұрақтың $2–$3)", "Trainer, part $1 (questions $2–$3 of 100)"],
    [/^([А-Е])\)$/, "$1)", (m, l) => "ABCDEF"["АБВГДЕ".indexOf(l)] + ")"],
    [/^Вариант (\d+)\. (.+)$/, "$1-нұсқа. $2", "Variant $1. $2"],
    [/^(\d+) вопросов · максимум (\d+) баллов · зачёт от (\d+)%\.$/, "$1 сұрақ · ең көбі $2 ұпай · $3%-дан бастап есептеледі.", "$1 questions · max $2 points · pass from $3%."],
    [/^попыток: (\d+)$/, "әрекет: $1", "attempts: $1"],
    [/^Без ответа \(полностью или частично\): (\d+)\. Всё равно завершить\?$/, "Жауапсыз (толық немесе жартылай): $1. Бәрібір аяқтау керек пе?", "Unanswered (fully or partly): $1. Finish anyway?"],
    [/^Баллы:$/, "Ұпай:", "Points:"],
    [/^(\d+) из (\d+)$/, "$2 ішінен $1", "$1 of $2"],
    [/^· Процент:$/, "· Пайыз:", "· Percent:"],
    [/^Вопросы с ошибками: (.+)\. Ниже — разбор каждого вопроса\.$/, "Қатесі бар сұрақтар: $1. Төменде әр сұрақтың талдауы.", "Questions with mistakes: $1. Below is a review of each question."],
    [/^Зачёт от (\d+)%\.$/, "$1%-дан бастап есептеледі.", "Pass from $1%."],
    [/^Вопросы в формате ЕНТ четырёх типов\. После сдачи — баллы, процент и разбор каждой ошибки\. Зачёт от (\d+)%\.$/,
      "Төрт түрлі ҰБТ форматындағы сұрақтар. Тапсырғаннан кейін — ұпай, пайыз және әр қатенің талдауы. $1%-дан бастап есептеледі.",
      "UNT-style questions of four types. After submitting — points, percent and a review of every mistake. Pass from $1%."],
    [/^Эталонное решение откроется после решения задачи или после 3 неудачных проверок \(сейчас: (\d+)\)\.$/,
      "Үлгі шешім есеп шығарылғаннан кейін немесе 3 сәтсіз тексеруден кейін ашылады (қазір: $1).",
      "The reference solution opens after you solve the task or after 3 failed checks (now: $1)."],
    [/^Ответ ИИ может ошибаться — проверяйте его запуском\.(?: Осталось разборов на сегодня: (\d+)\.)?$/,
      (m, n) => "ЖИ жауабы қате болуы мүмкін — оны іске қосып тексеріңіз." + (n ? ` Бүгінге қалған талдау: ${n}.` : ""),
      (m, n) => "The AI may be wrong — check its advice by running the code." + (n ? ` Reviews left today: ${n}.` : "")],
    [/^Присоединиться к классу «(.+?)»(?: \(учитель: (.+)\))?\? Учитель будет видеть ваш прогресс\.$/s,
      (m, g, t) => `«${g}» сыныбына қосылу керек пе${t ? ` (мұғалім: ${t})` : ""}? Мұғалім прогресіңізді көреді.`,
      (m, g, t) => `Join the class “${g}”${t ? ` (teacher: ${t})` : ""}? The teacher will see your progress.`],
    [/^Ученик «(.+?)», класс (.+?) уже зарегистрирован\. Если это вы — откройте вкладку$/s,
      "«$1» оқушысы, $2 сынып, тіркеліп қойған. Егер бұл сіз болсаңыз — мына бетті ашыңыз:",
      "Student “$1”, class $2, is already registered. If this is you, open the tab"],
    [/^\(забыли PIN — учитель сбросит\)\. Если это другой человек — нажмите «Зарегистрироваться» ещё раз\.$/,
      "(PIN-ді ұмытсаңыз — мұғалім қалпына келтіреді). Егер бұл басқа адам болса — «Тіркелу» батырмасын тағы басыңыз.",
      "(forgot the PIN — the teacher will reset it). If this is someone else, press “Sign up” again."],
    [/^«Вход»$/, "«Кіру»", "“Log in”"],
    [/^Класс$/, "Сынып", "Class"],
    [/^, учитель (.+)$/, ", мұғалім $1", ", teacher $1"],
  ];

  const MAP = new Map();
  if (KI) D.forEach((r) => MAP.set(norm(r[0]), r[KI]));
  function norm(s) { return String(s).replace(/\s+/g, " ").trim(); }
  const PRE = /^[\/\s\p{Extended_Pictographic}‍️✓✗↺▶⏳➕←→·—–+\-]*/u;
  const SUF = /[\s→↓]*$/u;
  function tr(s) {
    if (!KI || !s || !/[А-Яа-яЁё]/.test(s)) return s;
    const pre = s.match(PRE)[0], rest = s.slice(pre.length), suf = rest.match(SUF)[0], core = rest.slice(0, rest.length - suf.length);
    const key = norm(core);
    if (!key) return s;
    let t = MAP.get(key);
    if (t == null) { const w = MAP.get(norm(pre + core)); if (w != null) return w + suf; }
    if (t == null) {
      for (const p of P) { if (p[0].test(key)) { t = key.replace(p[0], p[KI]); break; } }
    }
    return t == null ? s : pre + t + suf;
  }

  /* ---------- перевод страницы на лету ---------- */
  const PRE_OK = new Set(["(пусто)", "без ошибок", "(нет вывода)", "Выполняется…", "Ждём загрузки Python…", "вычисляется…", "(ошибка эталона)", "⏱ Превышено время выполнения", "Программа завершилась без вывода.", "Нажмите «Запустить», чтобы выполнить программу."]);
  function skip(el, text) {
    if (!el) return true;
    if (el.closest(".ep-code, .ep-out")) return false;   // пример кода на главной
    if (el.closest(".CodeMirror, textarea, script, style, code, [data-noi18n]")) return true;
    const pre = el.closest("pre");
    if (pre) {
      const sp = el.closest("span");
      if (sp && pre.contains(sp) && /\b(hint|sys)\b/.test(sp.className)) return false;
      return !PRE_OK.has(norm(text)) && !/^⏱ /.test(norm(text));
    }
    return false;
  }
  function doText(n) {
    const v = n.nodeValue;
    if (!v || !/[А-Яа-яЁё]/.test(v) || skip(n.parentElement, v)) return;
    const t = tr(v);
    if (t !== v) n.nodeValue = t;
  }
  const ATTRS = ["placeholder", "title", "aria-label", "label"];
  function doEl(el) {
    if (el.closest && el.closest(".CodeMirror, [data-noi18n]")) return;
    for (const a of ATTRS) {
      const v = el.getAttribute && el.getAttribute(a);
      if (v && /[А-Яа-яЁё]/.test(v)) { const t = tr(v); if (t !== v) el.setAttribute(a, t); }
    }
  }
  function walk(root) {
    if (!KI || !root) return;
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    doEl(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) n.nodeType === 3 ? doText(n) : doEl(n);
  }
  if (KI) {
    new MutationObserver((list) => {
      for (const m of list) {
        if (m.type === "characterData") doText(m.target);
        else if (m.type === "attributes") doEl(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    const go = () => { walk(document.documentElement); document.documentElement.lang = lang === "kz" ? "kk" : "en"; };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
    // всплывающие окна браузера
    const wrap = (f) => function (msg, ...rest) { return f.call(window, tr(String(msg ?? "")), ...rest); };
    window.alert = wrap(window.alert); window.confirm = wrap(window.confirm); window.prompt = wrap(window.prompt);
  }

  /* ---------- переводы курса: накладываются на window.COURSE ---------- */
  function merge(dst, src) {
    if (!dst || typeof dst !== "object") return src;
    for (const k of Object.keys(src)) {
      const s = src[k], d = dst[k];
      if (Array.isArray(s) && Array.isArray(d)) {
        if (d.some((x) => x && x.id != null)) s.forEach((x) => { if (!x) return; const t = d.find((y) => y && y.id === x.id); if (t) merge(t, x); });
        else s.forEach((x, i) => { if (x == null) return; if (x && typeof x === "object" && d[i] && typeof d[i] === "object" && !Array.isArray(x)) merge(d[i], x); else d[i] = x; });
      } else if (s && typeof s === "object" && !Array.isArray(s) && d && typeof d === "object") merge(d, s);
      else dst[k] = s;
    }
    return dst;
  }
  function content(l, mid, data) {
    if (l !== lang || !window.COURSE) return;
    if (mid === "*") { merge(window.COURSE, data); return; }
    const m = (window.COURSE.modules || []).find((x) => x.id === mid);
    if (m) merge(m, data);
  }

  /* ---------- переключатель языка ---------- */
  function makeSel(id) {
    const s = document.createElement("select");
    s.id = id; s.className = "lang-sel"; s.setAttribute("data-noi18n", ""); s.setAttribute("aria-label", "Язык / Тіл / Language");
    Object.entries(LANGS).forEach(([k, v]) => { const o = document.createElement("option"); o.value = k; o.textContent = v; if (k === lang) o.selected = true; s.appendChild(o); });
    s.onchange = () => { try { localStorage.setItem(KEY, s.value); } catch (e) {} const u = new URL(location.href); u.searchParams.delete("lang"); location.href = u.toString(); };
    return s;
  }
  // окно входа ученика закрывает шапку — кладём переключатель и в него
  function gateSel() {
    const box = document.querySelector(".ep-gate-box");
    if (box && !box.querySelector(".lang-sel")) { const s = makeSel("langSelGate"); s.classList.add("lang-sel-gate"); box.prepend(s); }
  }
  new MutationObserver(gateSel).observe(document.documentElement, { childList: true, subtree: true });
  function switcher() {
    const bar = (document.getElementById("themeBtn") || {}).parentNode;
    if (!bar || document.getElementById("langSel")) return;
    const s = makeSel("langSel");
    const theme = document.getElementById("themeBtn");
    theme && theme.parentNode === bar ? bar.insertBefore(s, theme) : bar.appendChild(s);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", switcher); else switcher();

  window.EPI18N = { lang, t: tr, content };
})();
