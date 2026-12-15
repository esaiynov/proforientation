/* =========================================================
   Мамандықтар мен сұрақтар — барлық мазмұн осы файлда.
   Мәтінді өзгерту үшін тек осы файлды түзетсеңіз жеткілікті.
   3W — жұмысшы біліктілігі, 4S — орта буын маманы
   ========================================================= */

const SPECIALTIES = [
  {
    id: "translation", code: "02310100", icon: "🌐",
    name: { kk: "Аударма ісі (түрлері бойынша)", ru: "Переводческое дело (по видам)", en: "Translation (by type)" },
    desc: {
      kk: "Тілдерді меңгеріп, мәтіндер мен сөйлеуді аударуды, халықаралық қарым-қатынасты үйренесіз.",
      ru: "Вы освоите языки, письменный и устный перевод, международную коммуникацию.",
      en: "Master foreign languages, written and oral translation and international communication."
    },
    quals: [
      { code: "4S02310101", lvl: "4S", kk: "Аудармашы", ru: "Переводчик", en: "Translator" }
    ]
  },
  {
    id: "accounting", code: "04110100", icon: "📊",
    name: { kk: "Есеп және аудит", ru: "Учет и аудит", en: "Accounting and Audit" },
    desc: {
      kk: "Кәсіпорынның қаржысын есептеу, салық, есеп беру және 1С бағдарламасымен жұмыс.",
      ru: "Учёт финансов предприятия, налоги, отчётность и работа в программе 1С.",
      en: "Company bookkeeping, taxes, financial reporting and working with 1C software."
    },
    quals: [
      { code: "3W04110101", lvl: "3W", kk: "Бухгалтер-кассир", ru: "Бухгалтер-кассир", en: "Accountant-cashier" },
      { code: "4S04110102", lvl: "4S", kk: "Бухгалтер", ru: "Бухгалтер", en: "Accountant" }
    ]
  },
  {
    id: "software", code: "06130100", icon: "💻",
    name: { kk: "Бағдарламалық қамтамасыз ету (түрлері бойынша)", ru: "Программное обеспечение (по видам)", en: "Software Engineering (by type)" },
    desc: {
      kk: "Сайттар, мобильді қосымшалар, ойындар мен ақпараттық жүйелер жасауды үйренесіз.",
      ru: "Научитесь создавать сайты, мобильные приложения, игры и информационные системы.",
      en: "Learn to build websites, mobile apps, games and information systems."
    },
    quals: [
      { code: "3W06130102", lvl: "3W", kk: "Web-дизайнер", ru: "Web-дизайнер", en: "Web designer" },
      { code: "4S06130103", lvl: "4S", kk: "Бағдарламалық қамтамасыздандыруды құрастырушы", ru: "Разработчик программного обеспечения", en: "Software developer" },
      { code: "4S06130105", lvl: "4S", kk: "Ақпараттық жүйелер технигі", ru: "Техник информационных систем", en: "Information systems technician" }
    ]
  },
  {
    id: "lab", code: "07110400", icon: "🧪",
    name: { kk: "Зертханалық технология", ru: "Лабораторная технология", en: "Laboratory Technology" },
    desc: {
      kk: "Заттардың құрамын химиялық және спектрлік әдістермен талдау, өнім сапасын бақылау.",
      ru: "Химический и спектральный анализ веществ, контроль качества продукции.",
      en: "Chemical and spectral analysis of substances, product quality control."
    },
    quals: [
      { code: "3W07110401", lvl: "3W", kk: "Спектрлік талдау зертханашысы", ru: "Лаборант спектрального анализа", en: "Spectral analysis lab assistant" },
      { code: "3W07110402", lvl: "3W", kk: "Химиялық талдау зертханашысы", ru: "Лаборант химического анализа", en: "Chemical analysis lab assistant" },
      { code: "4S07110404", lvl: "4S", kk: "Техник-лаборант", ru: "Техник-лаборант", en: "Laboratory technician" }
    ]
  },
  {
    id: "oilrefining", code: "07110500", icon: "🏭",
    name: { kk: "Мұнай мен газды қайта өңдеу технологиясы", ru: "Технология переработки нефти и газа", en: "Oil and Gas Processing Technology" },
    desc: {
      kk: "Мұнай мен газдан отын және басқа өнімдер алу, технологиялық қондырғыларды басқару.",
      ru: "Получение топлива и продуктов из нефти и газа, управление технологическими установками.",
      en: "Producing fuel and products from oil and gas, operating process units."
    },
    quals: [
      { code: "3W07110501", lvl: "3W", kk: "Технологиялық қондырғылардың операторы", ru: "Оператор технологических установок", en: "Process unit operator" },
      { code: "4S07110502", lvl: "4S", kk: "Техник-технолог", ru: "Техник-технолог", en: "Process technician" }
    ]
  },
  {
    id: "power", code: "07130200", icon: "⚡",
    name: { kk: "Электрмен қамтамасыз ету (салалар бойынша)", ru: "Электроснабжение (по отраслям)", en: "Power Supply (by industry)" },
    desc: {
      kk: "Электр желілерін, қосалқы станцияларды монтаждау және оларға қызмет көрсету.",
      ru: "Монтаж и обслуживание электрических сетей и подстанций.",
      en: "Installing and maintaining power grids and substations."
    },
    quals: [
      { code: "3W0710901", lvl: "3W", kk: "Электр монтаждаушы (салалар бойынша)", ru: "Электромонтажник (по отраслям)", en: "Electrician-installer (by industry)" },
      { code: "4S07130202", lvl: "4S", kk: "Техник-электрик", ru: "Техник-электрик", en: "Electrical technician" }
    ]
  },
  {
    id: "electromech", code: "07130700", icon: "⚙️",
    name: {
      kk: "Электромеханикалық жабдықтарға техникалық қызмет көрсету, жөндеу және пайдалану (түрлері және салалары бойынша)",
      ru: "Техническое обслуживание, ремонт и эксплуатация электромеханического оборудования (по видам и отраслям)",
      en: "Maintenance, Repair and Operation of Electromechanical Equipment"
    },
    desc: {
      kk: "Электр қозғалтқыштары, генераторлар және өндірістік жабдықтарды монтаждау мен жөндеу.",
      ru: "Монтаж и ремонт электродвигателей, генераторов и промышленного оборудования.",
      en: "Installing and repairing electric motors, generators and industrial equipment."
    },
    quals: [
      { code: "3W07130701", lvl: "3W", kk: "Электр жабдықтарын монтаждаушы", ru: "Монтажник электрооборудования", en: "Electrical equipment installer" },
      { code: "4S07130704", lvl: "4S", kk: "Техник-электромеханик", ru: "Техник-электромеханик", en: "Electromechanical technician" }
    ]
  },
  {
    id: "automation", code: "07140100", icon: "🤖",
    name: {
      kk: "Технологиялық процестерді автоматтандыру және басқару (бейін бойынша)",
      ru: "Автоматизация и управление технологическими процессами (по профилю)",
      en: "Automation and Control of Technological Processes"
    },
    desc: {
      kk: "Датчиктер, контроллерлер, бақылау-өлшеу аспаптары — зауыттарды «ақылды» ету.",
      ru: "Датчики, контроллеры, КИПиА — делаем заводы «умными».",
      en: "Sensors, controllers and instrumentation — making plants “smart”."
    },
    quals: [
      { code: "3W07140101", lvl: "3W", kk: "Бақылау-өлшеу аспаптары мен автоматикаға қызмет көрсету және жөндеу жөніндегі слесарь", ru: "Слесарь по обслуживанию и ремонту контрольно-измерительных приборов и автоматики", en: "Instrumentation and automation fitter" },
      { code: "4S07140102", lvl: "4S", kk: "Техник-электромеханик", ru: "Техник-электромеханик", en: "Electromechanical technician" }
    ]
  },
  {
    id: "machine", code: "07150100", icon: "🔩",
    name: { kk: "Машина жасау технологиясы (түрлері бойынша)", ru: "Технология машиностроения (по видам)", en: "Mechanical Engineering Technology (by type)" },
    desc: {
      kk: "Металл бөлшектерді станоктарда өңдеу, механизмдерді құрастыру және жөндеу.",
      ru: "Обработка металлических деталей на станках, сборка и ремонт механизмов.",
      en: "Machining metal parts, assembling and repairing mechanisms."
    },
    quals: [
      { code: "3W07150101", lvl: "3W", kk: "Жөндеуші-слесарь", ru: "Слесарь-ремонтник", en: "Repair fitter" },
      { code: "4S07150106", lvl: "4S", kk: "Техник-механик", ru: "Техник-механик", en: "Mechanical technician" }
    ]
  },
  {
    id: "auto", code: "07161300", icon: "🚗",
    name: {
      kk: "Автомобиль көлігіне техникалық қызмет көрсету, жөндеу және пайдалану",
      ru: "Техническое обслуживание, ремонт и эксплуатация автомобильного транспорта",
      en: "Maintenance, Repair and Operation of Motor Vehicles"
    },
    desc: {
      kk: "Автомобиль құрылысы, диагностика, қозғалтқыш пен ходовой бөлікті жөндеу.",
      ru: "Устройство автомобиля, диагностика, ремонт двигателя и ходовой части.",
      en: "Car design, diagnostics, engine and chassis repair."
    },
    quals: [
      { code: "3W07161301", lvl: "3W", kk: "Автомобиль жөндеу слесарі", ru: "Слесарь по ремонту автомобилей", en: "Car repair mechanic" },
      { code: "3W07161303", lvl: "3W", kk: "Автомобиль көлігін жөндеу шебері", ru: "Мастер по ремонту автомобильного транспорта", en: "Motor vehicle repair master" },
      { code: "4S07161304", lvl: "4S", kk: "Техник-механик", ru: "Техник-механик", en: "Mechanical technician" }
    ]
  },
  {
    id: "oilfield", code: "07240900", icon: "🛢️",
    name: { kk: "Мұнай және газ кен орындарын пайдалану", ru: "Эксплуатация нефтяных и газовых месторождений", en: "Oil and Gas Field Operation" },
    desc: {
      kk: "Мұнай мен газды жер қойнауынан өндіру, ұңғымалар мен жабдықтарды пайдалану.",
      ru: "Добыча нефти и газа, эксплуатация скважин и промыслового оборудования.",
      en: "Extracting oil and gas, operating wells and field equipment."
    },
    quals: [
      { code: "3W07240901", lvl: "3W", kk: "Оператор", ru: "Оператор", en: "Operator" },
      { code: "4S07240902", lvl: "4S", kk: "Техник-технолог", ru: "Техник-технолог", en: "Process technician" }
    ]
  },
  {
    id: "construction", code: "07320100", icon: "🏗️",
    name: { kk: "Ғимараттар мен құрылыстарды салу және пайдалану", ru: "Строительство и эксплуатация зданий и сооружений", en: "Construction and Operation of Buildings and Structures" },
    desc: {
      kk: "Үйлер мен ғимараттарды салу, сызба оқу, әрлеу жұмыстары және құрылысты басқару.",
      ru: "Возведение зданий, чтение чертежей, отделочные работы и управление стройкой.",
      en: "Building construction, reading drawings, finishing works and site management."
    },
    quals: [
      { code: "3W07320104", lvl: "3W", kk: "Кең бейінді құрылыс жұмыстарының шебері", ru: "Мастер строитель широкого профиля", en: "General construction master" },
      { code: "3W07320105", lvl: "3W", kk: "Құрылыс-әрлеу жұмыстарының шебері", ru: "Мастер отделочных строительных работ", en: "Finishing works master" },
      { code: "4S07320106", lvl: "4S", kk: "Техник-құрылысшы", ru: "Техник-строитель", en: "Construction technician" }
    ]
  }
];

/* =========================================================
   4 БАҒЫТ
   love — не ұнайды, good — неден жақсысың,
   need — әлемге не керек, paid — не үшін табыс алуға болады
   Әр жауаптың "s" өрісі — қай мамандыққа неше ұпай береді.
   ========================================================= */
const DIMS = [
  { id: "love", icon: "❤️", color: "#E5484D",
    name: { kk: "Не ұнайды", ru: "Что ты любишь", en: "What you love" } },
  { id: "good", icon: "💪", color: "#2B3BD9",
    name: { kk: "Неден жақсысың", ru: "В чём ты хорош", en: "What you are good at" } },
  { id: "need", icon: "🌍", color: "#1B9C6B",
    name: { kk: "Әлемге не керек", ru: "Что нужно миру", en: "What the world needs" } },
  { id: "paid", icon: "💰", color: "#E8A300",
    name: { kk: "Не үшін табыс алуға болады", ru: "За что могут платить", en: "What you can be paid for" } }
];

const QUESTIONS = [
  /* ===== ❤ НЕ ҰНАЙДЫ (15 сұрақ) ===== */
  {
    dim: "love",
    q: {kk: "Бос уақытыңда не істегенді ұнатасың?", ru: "Чем ты любишь заниматься в свободное время?", en: "What do you like doing in your free time?"},
    a: [
      { t: {kk: "Компьютерде отыру, сайт не ойын жасап көру", ru: "Сидеть за компьютером, пробовать делать сайты или игры", en: "Using a computer, trying to make websites or games"}, s: {software: 3, automation: 1} },
      { t: {kk: "Бірдеңені құрастыру немесе жөндеу", ru: "Что-то собирать или чинить", en: "Building or fixing things"}, s: {machine: 2, auto: 2, electromech: 1} },
      { t: {kk: "Кітап оқу, шет тілін үйрену, фильмді түпнұсқада көру", ru: "Читать, учить иностранные языки, смотреть фильмы в оригинале", en: "Reading, learning languages, watching films in the original"}, s: {translation: 3} },
      { t: {kk: "Тәжірибе жасау, заттардың қалай өзгеретінін бақылау", ru: "Ставить опыты, наблюдать, как меняются вещества", en: "Doing experiments, watching how substances change"}, s: {lab: 3, oilrefining: 1} },
      { t: {kk: "Бюджет есептеу, ақшаны жоспарлау", ru: "Считать бюджет, планировать деньги", en: "Counting a budget, planning money"}, s: {accounting: 3} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Мына тақырыптардың қайсысы қызықтырады?", ru: "Что из этого тебе интереснее?", en: "Which of these interests you most?"},
    a: [
      { t: {kk: "Роботтар мен датчиктер қалай жұмыс істейді", ru: "Как работают роботы и датчики", en: "How robots and sensors work"}, s: {automation: 3, electromech: 1} },
      { t: {kk: "Мұнайдан бензин қалай алынады", ru: "Как из нефти получают бензин", en: "How petrol is made from crude oil"}, s: {oilrefining: 3, lab: 1} },
      { t: {kk: "Мұнай жер астынан қалай шығарылады", ru: "Как нефть добывают из-под земли", en: "How oil is extracted from underground"}, s: {oilfield: 3} },
      { t: {kk: "Көпқабатты үй қалай салынады", ru: "Как строят многоэтажный дом", en: "How a tall building is built"}, s: {construction: 3} },
      { t: {kk: "Станокта металл бөлшек қалай жасалады", ru: "Как на станке делают металлическую деталь", en: "How a metal part is made on a machine tool"}, s: {machine: 3} },
      { t: {kk: "Электр қалай өндіріліп, үйге жетеді", ru: "Как электричество производится и доходит до дома", en: "How electricity reaches your home"}, s: {power: 3} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Электрмен жұмыс істеу туралы не ойлайсың?", ru: "Что думаешь о работе с электричеством?", en: "What do you think about working with electricity?"},
    a: [
      { t: {kk: "Сым, розетка, щит қосу — қызық!", ru: "Проводка, розетки, щиты — интересно!", en: "Wiring, sockets, panels — exciting!"}, s: {power: 3, electromech: 1} },
      { t: {kk: "Электроника, платалар, контроллерлер", ru: "Электроника, платы, контроллеры", en: "Electronics, boards, controllers"}, s: {automation: 3, software: 1} },
      { t: {kk: "Электр қозғалтқыштары мен генераторлар", ru: "Электродвигатели и генераторы", en: "Electric motors and generators"}, s: {electromech: 3} },
      { t: {kk: "Бұл маған онша қызық емес", ru: "Мне это не очень интересно", en: "Not really my thing"}, s: {translation: 1, accounting: 1, lab: 1, construction: 1} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Интернетте қандай видеоларды жиі көресің?", ru: "Какие видео ты чаще всего смотришь в интернете?", en: "What kind of videos do you watch most online?"},
    a: [
      { t: {kk: "IT, гаджеттер, бағдарламалау", ru: "IT, гаджеты, программирование", en: "IT, gadgets, coding"}, s: {software: 3, automation: 1} },
      { t: {kk: "Көліктер, тюнинг, жөндеу", ru: "Автомобили, тюнинг, ремонт", en: "Cars, tuning, repairs"}, s: {auto: 3, machine: 1} },
      { t: {kk: "Құрылыс, ремонт, интерьер", ru: "Стройка, ремонт, интерьер", en: "Construction, renovation, interiors"}, s: {construction: 3} },
      { t: {kk: "Ғылыми тәжірибелер", ru: "Научные эксперименты", en: "Science experiments"}, s: {lab: 3, oilrefining: 1} },
      { t: {kk: "Саяхат, шет тілдері, шетелдік блогерлер", ru: "Путешествия, языки, зарубежные блогеры", en: "Travel, languages, foreign bloggers"}, s: {translation: 3} },
      { t: {kk: "Бизнес, қаржы, инвестиция", ru: "Бизнес, финансы, инвестиции", en: "Business, finance, investing"}, s: {accounting: 3} },
      { t: {kk: "Зауыттар мен ауыр техника қалай жұмыс істейді", ru: "Как работают заводы и тяжёлая техника", en: "How plants and heavy machinery work"}, s: {oilfield: 2, oilrefining: 1, electromech: 1, machine: 1} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Қай үйірмеге қуана барар едің?", ru: "В какой кружок ты бы с радостью пошёл?", en: "Which club would you happily join?"},
    a: [
      { t: {kk: "Робототехника", ru: "Робототехника", en: "Robotics"}, s: {automation: 3, electromech: 1, software: 1} },
      { t: {kk: "Бағдарламалау", ru: "Программирование", en: "Programming"}, s: {software: 3} },
      { t: {kk: "Химия үйірмесі", ru: "Кружок химии", en: "Chemistry club"}, s: {lab: 3, oilrefining: 1} },
      { t: {kk: "Техникалық модельдеу, слесарлық іс", ru: "Техническое моделирование, слесарное дело", en: "Technical modelling, metalwork"}, s: {machine: 3, auto: 1} },
      { t: {kk: "Шет тілі клубы, дебат", ru: "Клуб иностранного языка, дебаты", en: "Language club, debates"}, s: {translation: 3} },
      { t: {kk: "Жас кәсіпкер, экономика", ru: "Юный предприниматель, экономика", en: "Young entrepreneurs, economics"}, s: {accounting: 3} },
      { t: {kk: "Радиоэлектроника", ru: "Радиоэлектроника", en: "Radio electronics"}, s: {power: 2, electromech: 2} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Үлкен дүкенге кірсең, қай бөлімде көп тұрып қаласың?", ru: "В большом магазине в каком отделе ты задерживаешься дольше всего?", en: "In a big store, which section do you spend the most time in?"},
    a: [
      { t: {kk: "Гаджеттер мен компьютерлер", ru: "Гаджеты и компьютеры", en: "Gadgets and computers"}, s: {software: 2, automation: 1} },
      { t: {kk: "Құрал-саймандар", ru: "Инструменты", en: "Tools"}, s: {machine: 2, construction: 2, auto: 1} },
      { t: {kk: "Автотауарлар", ru: "Автотовары", en: "Car parts and accessories"}, s: {auto: 3} },
      { t: {kk: "Кітаптар", ru: "Книги", en: "Books"}, s: {translation: 2, accounting: 1} },
      { t: {kk: "Электр тауарлары: кабель, шамдар, розеткалар", ru: "Электротовары: кабели, лампы, розетки", en: "Electrical goods: cables, lamps, sockets"}, s: {power: 3, electromech: 1} },
      { t: {kk: "Құрылыс материалдары", ru: "Стройматериалы", en: "Building materials"}, s: {construction: 3} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Қандай ойын немесе симулятор саған ұнайды?", ru: "Какие игры или симуляторы тебе нравятся?", en: "Which games or simulators do you like?"},
    a: [
      { t: {kk: "Құрылыс ойындары (Minecraft сияқты)", ru: "Строительные игры (как Minecraft)", en: "Building games (like Minecraft)"}, s: {construction: 2, software: 1} },
      { t: {kk: "Көлік симуляторлары", ru: "Автосимуляторы", en: "Driving simulators"}, s: {auto: 2, oilfield: 1} },
      { t: {kk: "Экономикалық стратегиялар", ru: "Экономические стратегии", en: "Economic strategy games"}, s: {accounting: 2, automation: 1} },
      { t: {kk: "Логикалық пазлдар", ru: "Логические головоломки", en: "Logic puzzles"}, s: {software: 2, automation: 1} },
      { t: {kk: "Зауыт салу ойындары (Factorio сияқты)", ru: "Игры про заводы (как Factorio)", en: "Factory-building games (like Factorio)"}, s: {automation: 2, oilrefining: 2, electromech: 1} },
      { t: {kk: "Ойын ойнамаймын — оқығанды не сөйлескенді жақсы көремін", ru: "Не играю — люблю читать или общаться", en: "I don’t play — I prefer reading or talking"}, s: {translation: 2, lab: 1} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Демалыс күні қай іс-шараға барар едің?", ru: "На какое мероприятие ты пошёл бы в выходной?", en: "Which event would you go to on a day off?"},
    a: [
      { t: {kk: "IT-хакатонға", ru: "На IT-хакатон", en: "An IT hackathon"}, s: {software: 3} },
      { t: {kk: "Автокөлік көрмесіне", ru: "На автовыставку", en: "A car show"}, s: {auto: 3} },
      { t: {kk: "Ғылыми тәжірибелер шоуына", ru: "На шоу научных экспериментов", en: "A science experiment show"}, s: {lab: 2, oilrefining: 1} },
      { t: {kk: "Шетел мәдениетінің фестиваліне", ru: "На фестиваль зарубежной культуры", en: "A foreign culture festival"}, s: {translation: 3} },
      { t: {kk: "Сәулет пен жаңа ғимараттарға экскурсияға", ru: "На экскурсию по архитектуре и новым зданиям", en: "An architecture tour"}, s: {construction: 3} },
      { t: {kk: "Зауытқа экскурсияға", ru: "На экскурсию на завод", en: "A factory tour"}, s: {machine: 2, electromech: 1, automation: 1} },
      { t: {kk: "Электр станциясына экскурсияға", ru: "На экскурсию на электростанцию", en: "A power plant tour"}, s: {power: 3} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Қандай сыйлық алсаң қуанар едің?", ru: "Какому подарку ты бы обрадовался?", en: "Which gift would make you happiest?"},
    a: [
      { t: {kk: "Жаңа ноутбук", ru: "Новый ноутбук", en: "A new laptop"}, s: {software: 3} },
      { t: {kk: "Құрал-сайман жиынтығы", ru: "Набор инструментов", en: "A tool kit"}, s: {machine: 2, auto: 2} },
      { t: {kk: "Химиялық тәжірибелер жинағы", ru: "Набор для химических опытов", en: "A chemistry experiment set"}, s: {lab: 3} },
      { t: {kk: "Arduino немесе робот конструкторы", ru: "Arduino или конструктор роботов", en: "An Arduino or robot kit"}, s: {automation: 3, electromech: 1} },
      { t: {kk: "Шетелге саяхат", ru: "Поездка за границу", en: "A trip abroad"}, s: {translation: 3} },
      { t: {kk: "Қаржылық сауаттылық туралы кітап пен жинақ шот", ru: "Книга о финансах и накопительный счёт", en: "A finance book and a savings account"}, s: {accounting: 3} },
      { t: {kk: "Техникалық немесе сәулет конструкторы", ru: "Технический или архитектурный конструктор", en: "A technical or architecture building set"}, s: {construction: 2, machine: 1} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Мектептегі қандай тапсырманы қуана орындайсың?", ru: "Какое школьное задание ты выполняешь с удовольствием?", en: "Which school task do you enjoy most?"},
    a: [
      { t: {kk: "Презентация немесе сайт жасау", ru: "Сделать презентацию или сайт", en: "Making a presentation or website"}, s: {software: 2, translation: 1} },
      { t: {kk: "Зертханалық жұмыс", ru: "Лабораторная работа", en: "A lab assignment"}, s: {lab: 3} },
      { t: {kk: "Сызба сызу", ru: "Начертить чертёж", en: "Technical drawing"}, s: {construction: 2, machine: 2} },
      { t: {kk: "Шығарма жазу немесе мәтін аудару", ru: "Написать сочинение или перевести текст", en: "Writing an essay or translating a text"}, s: {translation: 3} },
      { t: {kk: "Есеп шығару, кесте толтыру", ru: "Решать задачи, заполнять таблицы", en: "Solving problems, filling in tables"}, s: {accounting: 2, automation: 1} },
      { t: {kk: "Физикадан электр тізбегін жинау", ru: "Собрать электрическую цепь на физике", en: "Building a circuit in physics"}, s: {power: 2, electromech: 2} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Қандай кітап немесе мақаланы қызығып оқисың?", ru: "Какую книгу или статью ты прочитаешь с интересом?", en: "Which book or article would you read with interest?"},
    a: [
      { t: {kk: "Жасанды интеллект туралы", ru: "Про искусственный интеллект", en: "About artificial intelligence"}, s: {software: 2, automation: 2} },
      { t: {kk: "Әлемнің ұлы құрылыстары туралы", ru: "Про великие стройки мира", en: "About the world’s great buildings"}, s: {construction: 3} },
      { t: {kk: "Мұнай мен энергетика тарихы туралы", ru: "Про историю нефти и энергетики", en: "About the history of oil and energy"}, s: {oilfield: 2, oilrefining: 2, power: 1} },
      { t: {kk: "Атақты ғалымдар мен жаңалықтар туралы", ru: "Про великих учёных и открытия", en: "About famous scientists and discoveries"}, s: {lab: 3} },
      { t: {kk: "Шетел жазушысының кітабын түпнұсқада", ru: "Книгу зарубежного автора в оригинале", en: "A foreign author’s book in the original"}, s: {translation: 3} },
      { t: {kk: "Табысты кәсіпкерлер туралы", ru: "Про успешных предпринимателей", en: "About successful entrepreneurs"}, s: {accounting: 3} },
      { t: {kk: "Автокөліктер мен моторлар туралы", ru: "Про автомобили и моторы", en: "About cars and engines"}, s: {auto: 3, machine: 1} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Қай іспен сағаттап жалықпай отыра аласың?", ru: "Каким делом ты можешь заниматься часами без скуки?", en: "What can you do for hours without getting bored?"},
    a: [
      { t: {kk: "Код жазу немесе ойын жасау", ru: "Писать код или делать игры", en: "Coding or making games"}, s: {software: 3} },
      { t: {kk: "Механизмді бөлшектеп, қалай жұмыс істейтінін зерттеу", ru: "Разбирать механизм и изучать, как он работает", en: "Taking a mechanism apart to see how it works"}, s: {machine: 2, auto: 1, electromech: 1} },
      { t: {kk: "Тіл үйрену", ru: "Учить языки", en: "Learning languages"}, s: {translation: 3} },
      { t: {kk: "Сандар мен кестелерді ретке келтіру", ru: "Приводить в порядок цифры и таблицы", en: "Organising numbers and tables"}, s: {accounting: 3} },
      { t: {kk: "Бір затты басынан аяғына дейін құрастырып бітіру", ru: "Собирать что-то от начала до конца", en: "Building something from start to finish"}, s: {construction: 2, machine: 1} },
      { t: {kk: "Электроника дәнекерлеу", ru: "Паять электронику", en: "Soldering electronics"}, s: {automation: 2, power: 1, electromech: 1} },
      { t: {kk: "Табиғатты бақылап, тәжірибе жазу", ru: "Наблюдать за природой и записывать опыты", en: "Observing nature and recording experiments"}, s: {lab: 3} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Қай маманның жанында бір күн өткізгің келер еді?", ru: "С каким специалистом ты хотел бы провести один день?", en: "Which professional would you like to shadow for a day?"},
    a: [
      { t: {kk: "Программист", ru: "Программист", en: "A programmer"}, s: {software: 3} },
      { t: {kk: "Кен орнындағы мұнайшы", ru: "Нефтяник на месторождении", en: "An oil worker at a field"}, s: {oilfield: 3} },
      { t: {kk: "Мұнай өңдеу зауытының операторы", ru: "Оператор нефтеперерабатывающего завода", en: "A refinery operator"}, s: {oilrefining: 3} },
      { t: {kk: "Энергетик", ru: "Энергетик", en: "A power engineer"}, s: {power: 3} },
      { t: {kk: "Халықаралық кездесудегі аудармашы", ru: "Переводчик на международной встрече", en: "An interpreter at an international meeting"}, s: {translation: 3} },
      { t: {kk: "Құрылыс алаңындағы прораб", ru: "Прораб на стройке", en: "A site foreman"}, s: {construction: 3} },
      { t: {kk: "Автомеханик", ru: "Автомеханик", en: "A car mechanic"}, s: {auto: 3} },
      { t: {kk: "Ірі компанияның бухгалтері", ru: "Бухгалтер крупной компании", en: "An accountant at a big company"}, s: {accounting: 3} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Ал мына мамандардың қайсысының жұмысы қызығырақ?", ru: "А чья работа из этих специалистов интереснее?", en: "And which of these jobs looks more interesting?"},
    a: [
      { t: {kk: "Зертханадағы талдау маманы", ru: "Специалист по анализам в лаборатории", en: "A lab analyst"}, s: {lab: 3} },
      { t: {kk: "Станокта бөлшек жасайтын технолог", ru: "Технолог, который делает детали на станке", en: "A machinist making parts"}, s: {machine: 3} },
      { t: {kk: "Зауыттағы электромеханик", ru: "Электромеханик на заводе", en: "A plant electromechanic"}, s: {electromech: 3} },
      { t: {kk: "Роботтандырылған желінің автоматика маманы", ru: "Специалист по автоматике роботизированной линии", en: "An automation specialist on a robotic line"}, s: {automation: 3} }
    ]
  },
  {
    dim: "love",
    q: {kk: "Қандай жобаны өз қолыңмен жасағың келер еді?", ru: "Какой проект ты хотел бы сделать своими руками?", en: "Which project would you like to build yourself?"},
    a: [
      { t: {kk: "Мобильді қосымша", ru: "Мобильное приложение", en: "A mobile app"}, s: {software: 3} },
      { t: {kk: "«Ақылды үй» жүйесі", ru: "Систему «умный дом»", en: "A smart home system"}, s: {automation: 2, power: 2} },
      { t: {kk: "Аулада шағын үй немесе беседка", ru: "Беседку или домик во дворе", en: "A gazebo or small house in the yard"}, s: {construction: 3} },
      { t: {kk: "Ескі мотоциклді қалпына келтіру", ru: "Восстановить старый мотоцикл", en: "Restoring an old motorcycle"}, s: {auto: 2, machine: 2} },
      { t: {kk: "Суды тазартатын сүзгі", ru: "Фильтр для очистки воды", en: "A water purification filter"}, s: {lab: 2, oilrefining: 1} },
      { t: {kk: "Мектеп газетін екі тілде шығару", ru: "Школьную газету на двух языках", en: "A bilingual school newspaper"}, s: {translation: 3} },
      { t: {kk: "Шағын бизнес-жоспар", ru: "Небольшой бизнес-план", en: "A small business plan"}, s: {accounting: 3} }
    ]
  },
  /* ===== 💪 НЕДЕН ЖАҚСЫСЫҢ (15 сұрақ) ===== */
  {
    dim: "good",
    q: {kk: "Мектепте қай пән саған көбірек ұнайды?", ru: "Какой школьный предмет тебе нравится больше всего?", en: "Which school subject do you like most?"},
    a: [
      { t: {kk: "Информатика", ru: "Информатика", en: "Computer science"}, s: {software: 3, automation: 1} },
      { t: {kk: "Физика", ru: "Физика", en: "Physics"}, s: {power: 2, electromech: 2, automation: 1} },
      { t: {kk: "Химия", ru: "Химия", en: "Chemistry"}, s: {lab: 3, oilrefining: 2, oilfield: 1} },
      { t: {kk: "Математика", ru: "Математика", en: "Mathematics"}, s: {accounting: 2, construction: 1, software: 1} },
      { t: {kk: "Тілдер (қазақ, орыс, ағылшын)", ru: "Языки (казахский, русский, английский)", en: "Languages (Kazakh, Russian, English)"}, s: {translation: 3} },
      { t: {kk: "Технология / еңбек сабағы", ru: "Технология / труд", en: "Technology / crafts"}, s: {machine: 2, construction: 2, auto: 1} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Сенің ең мықты қасиетің қандай?", ru: "Какое твоё самое сильное качество?", en: "What is your strongest quality?"},
    a: [
      { t: {kk: "Логикалық ойлау", ru: "Логическое мышление", en: "Logical thinking"}, s: {software: 2, automation: 2} },
      { t: {kk: "Қолым шебер, дәл жұмыс істеймін", ru: "Умелые руки, аккуратность", en: "Skilled hands, precision"}, s: {machine: 2, auto: 1, construction: 1, electromech: 1} },
      { t: {kk: "Ұқыптылық, сандармен тиянақты жұмыс", ru: "Внимательность, точность в цифрах", en: "Attention to detail with numbers"}, s: {accounting: 3, lab: 1} },
      { t: {kk: "Адамдармен тіл табысу, сөйлей білу", ru: "Общительность, умение говорить", en: "Communication skills"}, s: {translation: 3} },
      { t: {kk: "Төзімділік, қиын жағдайда жұмыс істей алу", ru: "Выносливость, работа в сложных условиях", en: "Endurance in tough conditions"}, s: {oilfield: 2, construction: 2, oilrefining: 1} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Сызба мен дизайнға қалайсың?", ru: "Как ты относишься к черчению и дизайну?", en: "How do you feel about drawing and design?"},
    a: [
      { t: {kk: "Түстер, интерфейстер, әдемі дизайн ұнайды", ru: "Люблю цвета, интерфейсы, красивый дизайн", en: "I love colours, interfaces and nice design"}, s: {software: 2, construction: 1} },
      { t: {kk: "Техникалық сызба сызу ұнайды", ru: "Нравится техническое черчение", en: "I like technical drawing"}, s: {construction: 2, machine: 2} },
      { t: {kk: "Маған кестелер мен сандар жақынырақ", ru: "Мне ближе таблицы и цифры", en: "I prefer tables and numbers"}, s: {accounting: 2, lab: 1} },
      { t: {kk: "Маған мәтін мен сөз маңызды", ru: "Для меня важнее текст и слова", en: "Text and words matter more to me"}, s: {translation: 2} },
      { t: {kk: "Электр схемалары қызықтырады", ru: "Интересны электрические схемы", en: "Electrical circuits interest me"}, s: {power: 2, automation: 1, electromech: 1} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Командада сен көбіне кімсің?", ru: "Кем ты чаще бываешь в команде?", en: "What is your usual role in a team?"},
    a: [
      { t: {kk: "Идея беруші", ru: "Генератор идей", en: "The idea generator"}, s: {software: 1, translation: 1, construction: 1} },
      { t: {kk: "Қолымен істейтін шебер", ru: "Мастер, который делает руками", en: "The hands-on maker"}, s: {auto: 2, machine: 2, construction: 1} },
      { t: {kk: "Сапаны тексеретін бақылаушы", ru: "Контролёр, проверяющий качество", en: "The quality checker"}, s: {lab: 2, accounting: 1, automation: 1} },
      { t: {kk: "Бәрін ұйымдастыратын жетекші", ru: "Организатор и лидер", en: "The organiser and leader"}, s: {construction: 1, oilfield: 1, accounting: 1, oilrefining: 1} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Саған оңай шығатын нәрсе:", ru: "Что у тебя получается легко?", en: "What comes easily to you?"},
    a: [
      { t: {kk: "Компьютерді баптау, бағдарлама орнату", ru: "Настроить компьютер, установить программы", en: "Setting up computers and software"}, s: {software: 3} },
      { t: {kk: "Ұсақ бөлшектерді жинау-бөлшектеу", ru: "Собирать и разбирать мелкие детали", en: "Assembling small parts"}, s: {machine: 2, electromech: 1, automation: 1} },
      { t: {kk: "Ойша тез есептеу", ru: "Быстро считать в уме", en: "Mental arithmetic"}, s: {accounting: 3} },
      { t: {kk: "Шетел сөздерін тез жаттау", ru: "Быстро запоминать иностранные слова", en: "Memorising foreign words"}, s: {translation: 3} },
      { t: {kk: "Нұсқаулық бойынша қадамдап дәл орындау", ru: "Точно выполнять инструкцию шаг за шагом", en: "Following instructions precisely"}, s: {lab: 2, oilrefining: 1, power: 1} },
      { t: {kk: "Физикалық жұмыс, ұзақ уақыт тынымсыз еңбек", ru: "Физическая работа, долго без усталости", en: "Physical work for long hours"}, s: {oilfield: 2, construction: 2} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Физика мен химияда қай есептер оңайырақ?", ru: "Какие задачи по физике и химии даются легче?", en: "Which physics or chemistry problems are easier for you?"},
    a: [
      { t: {kk: "Электр тізбегі, ток, кернеу", ru: "Электрические цепи, ток, напряжение", en: "Electric circuits, current, voltage"}, s: {power: 3, electromech: 1, automation: 1} },
      { t: {kk: "Механика: күш, қозғалыс, иінтірек", ru: "Механика: сила, движение, рычаг", en: "Mechanics: force, motion, levers"}, s: {machine: 2, auto: 1, construction: 1} },
      { t: {kk: "Химиялық реакциялар мен ерітінділер", ru: "Химические реакции и растворы", en: "Chemical reactions and solutions"}, s: {lab: 3, oilrefining: 2} },
      { t: {kk: "Есептерден гөрі мәтінмен жұмыс оңай", ru: "Мне легче работать с текстом, чем с задачами", en: "I find texts easier than problems"}, s: {translation: 2, accounting: 1} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Қателесуге болмайтын жұмыс туралы не ойлайсың?", ru: "Как ты относишься к работе, где нельзя ошибаться?", en: "How do you handle work where mistakes aren’t allowed?"},
    a: [
      { t: {kk: "Ұнайды — бәрін бірнеше рет тексеремін", ru: "Нравится — всё перепроверяю", en: "I like it — I double-check everything"}, s: {accounting: 2, lab: 2} },
      { t: {kk: "Қауіпсіздік ережесін қатаң сақтаймын", ru: "Строго соблюдаю технику безопасности", en: "I strictly follow safety rules"}, s: {power: 2, oilrefining: 1, oilfield: 1, automation: 1} },
      { t: {kk: "Қателессем, тез тауып түзетемін", ru: "Если ошибусь — быстро найду и исправлю", en: "If I slip, I quickly find and fix it"}, s: {software: 2, auto: 1} },
      { t: {kk: "Нәтижені көзбен көріп тексергенді ұнатамын", ru: "Люблю проверять результат на глаз", en: "I like checking results visually"}, s: {construction: 2, machine: 2} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Мұғалімдер сені көбіне не үшін мақтайды?", ru: "За что тебя чаще всего хвалят учителя?", en: "What do teachers praise you for most often?"},
    a: [
      { t: {kk: "Логикам мен жылдамдығым үшін", ru: "За логику и скорость", en: "Logic and speed"}, s: {software: 2, automation: 1} },
      { t: {kk: "Ұқыптылығым үшін", ru: "За аккуратность", en: "Neatness and accuracy"}, s: {accounting: 2, lab: 2} },
      { t: {kk: "Қолымның шеберлігі үшін", ru: "За умелые руки", en: "Being good with my hands"}, s: {machine: 2, auto: 1, construction: 1} },
      { t: {kk: "Тілдерді жақсы білгенім үшін", ru: "За хорошее знание языков", en: "Being good at languages"}, s: {translation: 3} },
      { t: {kk: "Жауапкершілігім мен тәртібім үшін", ru: "За ответственность и дисциплину", en: "Responsibility and discipline"}, s: {oilfield: 1, oilrefining: 1, power: 1, electromech: 1} },
      { t: {kk: "Жаңа нәрсені тез түсінгенім үшін", ru: "За то, что быстро схватываю новое", en: "Picking up new things fast"}, s: {software: 1, automation: 1, electromech: 1} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Бір зат бұзылса, сен не істейсің?", ru: "Если что-то сломалось, что ты делаешь?", en: "When something breaks, what do you do?"},
    a: [
      { t: {kk: "Нұсқаулығын тауып, себебін іздеймін", ru: "Нахожу инструкцию и ищу причину", en: "Find the manual and look for the cause"}, s: {automation: 2, electromech: 1, power: 1} },
      { t: {kk: "Бірден бөлшектеп көремін", ru: "Сразу разбираю", en: "Take it apart straight away"}, s: {machine: 2, auto: 2} },
      { t: {kk: "Интернеттен шешімін тауып, бағдарламасын жаңартамын", ru: "Ищу решение в интернете, обновляю программу", en: "Search online and update the software"}, s: {software: 3} },
      { t: {kk: "Шеберге апарамын, бірақ шығынын алдын ала есептеймін", ru: "Несу мастеру, но заранее считаю расходы", en: "Take it to a repairer, but work out the cost first"}, s: {accounting: 2} },
      { t: {kk: "Материалы мен құрамын зерттеймін", ru: "Изучаю материал и состав", en: "Study what it is made of"}, s: {lab: 2, oilrefining: 1} },
      { t: {kk: "Шетелдік форумдардан ағылшынша іздеймін", ru: "Ищу на зарубежных форумах на английском", en: "Search foreign forums in English"}, s: {translation: 2, software: 1} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Сызбаға қарап, затты көз алдыңа елестете аласың ба?", ru: "Можешь ли ты представить предмет, глядя на чертёж?", en: "Can you picture an object by looking at a drawing?"},
    a: [
      { t: {kk: "Иә, оңай", ru: "Да, легко", en: "Yes, easily"}, s: {construction: 3, machine: 2} },
      { t: {kk: "Иә, әсіресе механизмдерді", ru: "Да, особенно механизмы", en: "Yes, especially mechanisms"}, s: {auto: 2, machine: 1, electromech: 1} },
      { t: {kk: "Электр схемасын оңай оқимын", ru: "Легко читаю электрические схемы", en: "I read electrical diagrams easily"}, s: {power: 2, automation: 2} },
      { t: {kk: "Маған кесте мен мәтін түсініктірек", ru: "Мне понятнее таблицы и текст", en: "Tables and text are clearer to me"}, s: {accounting: 2, translation: 1, lab: 1} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Топтық жобада қай жұмысты өзіңе аласың?", ru: "Какую часть группового проекта ты возьмёшь на себя?", en: "Which part of a group project would you take?"},
    a: [
      { t: {kk: "Бағдарламалық бөлігін", ru: "Программную часть", en: "The software part"}, s: {software: 3} },
      { t: {kk: "Есеп пен бюджетін", ru: "Расчёты и бюджет", en: "The calculations and budget"}, s: {accounting: 3} },
      { t: {kk: "Макетін құрастыруды", ru: "Сборку макета", en: "Building the model"}, s: {construction: 2, machine: 1} },
      { t: {kk: "Шет тіліндегі ақпаратты аударуды", ru: "Перевод информации с иностранного языка", en: "Translating foreign-language sources"}, s: {translation: 3} },
      { t: {kk: "Электр бөлігін, сымдарын", ru: "Электрическую часть, проводку", en: "The electrical part and wiring"}, s: {power: 2, electromech: 1, automation: 1} },
      { t: {kk: "Тәжірибе жүргізіп, өлшеулер жасауды", ru: "Проведение опытов и измерений", en: "Running experiments and measurements"}, s: {lab: 2, oilrefining: 1} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Қай жерде өзіңді ең сенімді сезінесің?", ru: "Где ты чувствуешь себя увереннее всего?", en: "Where do you feel most confident?"},
    a: [
      { t: {kk: "Компьютер алдында", ru: "За компьютером", en: "At a computer"}, s: {software: 2, accounting: 1} },
      { t: {kk: "Шеберханада, құралмен", ru: "В мастерской, с инструментом", en: "In a workshop with tools"}, s: {machine: 2, auto: 2} },
      { t: {kk: "Зертханада, приборлармен", ru: "В лаборатории, с приборами", en: "In a lab with instruments"}, s: {lab: 2, automation: 1} },
      { t: {kk: "Көп адамның алдында сөйлегенде", ru: "Выступая перед людьми", en: "Speaking in front of people"}, s: {translation: 3} },
      { t: {kk: "Далада, физикалық жұмыста", ru: "На улице, на физической работе", en: "Outdoors doing physical work"}, s: {oilfield: 2, construction: 2} },
      { t: {kk: "Басқару пультінің алдында", ru: "За пультом управления", en: "At a control panel"}, s: {oilrefining: 2, power: 1, electromech: 1} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Математиканың қай бөлімі саған оңай?", ru: "Какой раздел математики даётся тебе легче?", en: "Which part of maths is easiest for you?"},
    a: [
      { t: {kk: "Алгебра мен логика", ru: "Алгебра и логика", en: "Algebra and logic"}, s: {software: 2, automation: 1} },
      { t: {kk: "Геометрия", ru: "Геометрия", en: "Geometry"}, s: {construction: 2, machine: 1} },
      { t: {kk: "Пайыздар мен есептеулер", ru: "Проценты и вычисления", en: "Percentages and calculations"}, s: {accounting: 3} },
      { t: {kk: "Физикалық формулалар мен шамалар", ru: "Физические формулы и величины", en: "Physics formulas and units"}, s: {power: 2, electromech: 1, oilrefining: 1} },
      { t: {kk: "Математикадан гөрі тілдер жақын", ru: "Языки мне ближе математики", en: "Languages suit me more than maths"}, s: {translation: 3} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Қиын тапсырма берілсе, қалай шешесің?", ru: "Как ты решаешь сложную задачу?", en: "How do you tackle a difficult task?"},
    a: [
      { t: {kk: "Кішкене бөліктерге бөліп, алгоритм құрамын", ru: "Делю на части и строю алгоритм", en: "Break it into parts and build an algorithm"}, s: {software: 2, automation: 2} },
      { t: {kk: "Қолмен жасап көріп, қатесін табамын", ru: "Пробую руками и нахожу ошибку", en: "Try it hands-on and find the mistake"}, s: {machine: 1, auto: 1, construction: 1, electromech: 1} },
      { t: {kk: "Нұсқаулық пен стандартты қарап, қадамдап орындаймын", ru: "Смотрю инструкцию и стандарт, делаю по шагам", en: "Follow the manual and standard step by step"}, s: {lab: 2, oilrefining: 1, power: 1, oilfield: 1} },
      { t: {kk: "Сандарды жинап, кестеге салып талдаймын", ru: "Собираю цифры в таблицу и анализирую", en: "Collect the numbers in a table and analyse"}, s: {accounting: 3} },
      { t: {kk: "Басқалармен ақылдасып, сөйлесіп шешемін", ru: "Советуюсь и обсуждаю с другими", en: "Talk it through with others"}, s: {translation: 2} }
    ]
  },
  {
    dim: "good",
    q: {kk: "Сенің жадың нені жақсы сақтайды?", ru: "Что лучше всего запоминает твоя память?", en: "What does your memory hold best?"},
    a: [
      { t: {kk: "Кодтар мен командаларды", ru: "Коды и команды", en: "Codes and commands"}, s: {software: 2, automation: 1} },
      { t: {kk: "Сөздер мен мәтіндерді", ru: "Слова и тексты", en: "Words and texts"}, s: {translation: 3} },
      { t: {kk: "Сандар мен даталарды", ru: "Цифры и даты", en: "Numbers and dates"}, s: {accounting: 3} },
      { t: {kk: "Бөлшектердің орнын, құрылғының құрылысын", ru: "Расположение деталей, устройство механизма", en: "Where parts go and how devices are built"}, s: {auto: 2, machine: 2, electromech: 1} },
      { t: {kk: "Формулалар мен реакцияларды", ru: "Формулы и реакции", en: "Formulas and reactions"}, s: {lab: 2, oilrefining: 2} },
      { t: {kk: "Схемалар мен сызбаларды", ru: "Схемы и чертежи", en: "Diagrams and drawings"}, s: {power: 1, automation: 1, construction: 2} }
    ]
  },
  /* ===== 🌍 ӘЛЕМГЕ НЕ КЕРЕК (15 сұрақ) ===== */
  {
    dim: "need",
    q: {kk: "Қай мәселені шешкің келер еді?", ru: "Какую задачу тебе было бы интересно решить?", en: "Which problem would you like to solve?"},
    a: [
      { t: {kk: "Машина неге оталмай тұр?", ru: "Почему машина не заводится?", en: "Why won’t the car start?"}, s: {auto: 3} },
      { t: {kk: "Үйде жарық неге сөніп қалды?", ru: "Почему в доме пропал свет?", en: "Why did the power go out at home?"}, s: {power: 3, electromech: 1} },
      { t: {kk: "Сайт неге баяу жүктеледі?", ru: "Почему сайт медленно грузится?", en: "Why is the website loading slowly?"}, s: {software: 3} },
      { t: {kk: "Есеп неге сәйкес келмейді, ақша қайда кетті?", ru: "Почему не сходится отчёт и куда ушли деньги?", en: "Why don’t the numbers add up?"}, s: {accounting: 3} },
      { t: {kk: "Бұл судың құрамында не бар?", ru: "Что содержится в этой воде?", en: "What is in this water?"}, s: {lab: 3} },
      { t: {kk: "Шетелдік қонақ не айтып тұр?", ru: "Что говорит иностранный гость?", en: "What is the foreign guest saying?"}, s: {translation: 3} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Жұмыстың қандай нәтижесі сені қуантады?", ru: "Какой результат работы тебя порадует?", en: "Which work result would make you proud?"},
    a: [
      { t: {kk: "Мен жазған бағдарлама жұмыс істеп тұр", ru: "Работает программа, которую я написал", en: "A program I wrote is working"}, s: {software: 3} },
      { t: {kk: "Бұзылған техника қайта жүріп кетті", ru: "Сломанная техника снова работает", en: "A broken machine runs again"}, s: {auto: 2, machine: 2, electromech: 1} },
      { t: {kk: "Мен салған ғимарат тұр", ru: "Стоит здание, которое я построил", en: "A building I helped build stands"}, s: {construction: 3} },
      { t: {kk: "Дәл жасалған анализ қорытындысы", ru: "Точное заключение анализа", en: "An accurate lab analysis"}, s: {lab: 3} },
      { t: {kk: "Мінсіз аударылған құжат", ru: "Безупречно переведённый документ", en: "A perfectly translated document"}, s: {translation: 3} },
      { t: {kk: "Теңестірілген баланс", ru: "Сведённый баланс", en: "A balanced ledger"}, s: {accounting: 3} },
      { t: {kk: "Зауыт желісі автоматты түрде жұмыс істейді", ru: "Линия завода работает автоматически", en: "A production line runs automatically"}, s: {automation: 3, oilrefining: 1} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Қай салаға үлес қосқың келеді?", ru: "В какую сферу ты хочешь внести вклад?", en: "Which area would you like to contribute to?"},
    a: [
      { t: {kk: "Елді цифрландыру", ru: "Цифровизация страны", en: "The country’s digital transformation"}, s: {software: 3, automation: 1} },
      { t: {kk: "Энергетика — әр үйде жарық болсын", ru: "Энергетика — свет в каждом доме", en: "Energy — power in every home"}, s: {power: 3, electromech: 1} },
      { t: {kk: "Экология — таза су мен ауа", ru: "Экология — чистая вода и воздух", en: "Ecology — clean water and air"}, s: {lab: 3, oilrefining: 1} },
      { t: {kk: "Қалада жаңа үйлер мен мектептер", ru: "Новые дома и школы в городе", en: "New homes and schools in the city"}, s: {construction: 3} },
      { t: {kk: "Халықаралық байланыстар", ru: "Международные связи", en: "International relations"}, s: {translation: 3} },
      { t: {kk: "Бизнесті қолдау, адал қаржы есебі", ru: "Поддержка бизнеса, честный учёт", en: "Supporting business, honest accounting"}, s: {accounting: 3} },
      { t: {kk: "Ел экономикасы — мұнай мен газ", ru: "Экономика страны — нефть и газ", en: "The economy — oil and gas"}, s: {oilfield: 3, oilrefining: 2} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Айналаңдағы қай мәселе сені көбірек мазалайды?", ru: "Какая проблема вокруг тебя волнует тебя больше?", en: "Which problem around you bothers you most?"},
    a: [
      { t: {kk: "Жолдағы ақаулы көліктер, қауіпсіздік", ru: "Неисправные машины на дорогах, безопасность", en: "Faulty cars on the roads, safety"}, s: {auto: 3} },
      { t: {kk: "Зауыттардағы ескі жабдықтар", ru: "Устаревшее оборудование на заводах", en: "Outdated equipment at plants"}, s: {machine: 2, electromech: 2, automation: 1} },
      { t: {kk: "Тамақ пен су сапасы", ru: "Качество еды и воды", en: "Food and water quality"}, s: {lab: 3} },
      { t: {kk: "Тұрғын үй жетіспеушілігі", ru: "Нехватка жилья", en: "Housing shortage"}, s: {construction: 3} },
      { t: {kk: "Жарықтың жиі сөнуі", ru: "Частые отключения света", en: "Frequent power cuts"}, s: {power: 3} },
      { t: {kk: "Адамдардың тіл кедергісінен түсінбеуі", ru: "Языковой барьер между людьми", en: "Language barriers between people"}, s: {translation: 3} },
      { t: {kk: "Қолмен істелетін бір сарынды жұмыс", ru: "Монотонная ручная работа", en: "Repetitive manual work"}, s: {automation: 3, software: 1} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Сенің жұмысың адамдарға қандай пайда әкелсін?", ru: "Какую пользу твоя работа должна приносить людям?", en: "How should your work help people?"},
    a: [
      { t: {kk: "Уақытын үнемдесін", ru: "Экономить их время", en: "Save their time"}, s: {software: 2, automation: 2} },
      { t: {kk: "Қауіпсіздігін қамтамасыз етсін", ru: "Обеспечивать безопасность", en: "Keep them safe"}, s: {power: 2, auto: 1, lab: 1} },
      { t: {kk: "Үйі жылы әрі жайлы болсын", ru: "Чтобы дома было тепло и уютно", en: "Make homes warm and comfortable"}, s: {construction: 3, power: 1} },
      { t: {kk: "Ақшасы дұрыс есептелсін", ru: "Чтобы деньги считались правильно", en: "Keep their money in order"}, s: {accounting: 3} },
      { t: {kk: "Өнімдер сапалы болсын", ru: "Чтобы продукция была качественной", en: "Ensure products are high-quality"}, s: {lab: 2, machine: 1, oilrefining: 1} },
      { t: {kk: "Әр елдің адамдарын жақындатсын", ru: "Сближать людей разных стран", en: "Bring people of different countries together"}, s: {translation: 3} },
      { t: {kk: "Елге отын мен энергия берсін", ru: "Обеспечивать страну топливом и энергией", en: "Provide fuel and energy for the country"}, s: {oilfield: 2, oilrefining: 2, electromech: 1} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Бір күнде бір нәрсені жақсарта алсаң, нені таңдайсың?", ru: "Если бы за день можно было улучшить одно — что бы ты выбрал?", en: "If you could improve one thing in a day, what would it be?"},
    a: [
      { t: {kk: "Мектептің компьютерлері мен интернетін", ru: "Компьютеры и интернет в школе", en: "School computers and internet"}, s: {software: 2, automation: 1} },
      { t: {kk: "Аулаға жаңа ойын алаңын салар едім", ru: "Построил бы новую площадку во дворе", en: "Build a new playground"}, s: {construction: 3} },
      { t: {kk: "Көшедегі жарықты", ru: "Освещение на улицах", en: "Street lighting"}, s: {power: 3} },
      { t: {kk: "Көршілердің бұзылған көліктерін жөндер едім", ru: "Починил бы машины соседей", en: "Fix the neighbours’ cars"}, s: {auto: 3} },
      { t: {kk: "Ауыз судың тазалығын тексерер едім", ru: "Проверил бы чистоту питьевой воды", en: "Test drinking water quality"}, s: {lab: 3} },
      { t: {kk: "Отбасы бюджетін ретке келтірер едім", ru: "Навёл бы порядок в семейном бюджете", en: "Sort out the family budget"}, s: {accounting: 3} },
      { t: {kk: "Зауыттағы ескі станоктарды", ru: "Старые станки на заводе", en: "Old machine tools at a plant"}, s: {machine: 3, electromech: 1} },
      { t: {kk: "Шетелдік қонақтарға қала туралы айтып берер едім", ru: "Рассказал бы иностранцам о городе", en: "Show foreign guests around the city"}, s: {translation: 3} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Қай жаңалықтың авторы болғың келер еді?", ru: "Автором какой новости ты хотел бы стать?", en: "Which news headline would you like to be behind?"},
    a: [
      { t: {kk: "Жаңа қосымша мыңдаған адамға көмектесті", ru: "Новое приложение помогло тысячам людей", en: "A new app helped thousands of people"}, s: {software: 3} },
      { t: {kk: "Жаңа электр қосалқы станциясы іске қосылды", ru: "Запущена новая электроподстанция", en: "A new power substation was launched"}, s: {power: 3, electromech: 1} },
      { t: {kk: "Зертхана судағы зиянды затты уақытында анықтады", ru: "Лаборатория вовремя выявила вредное вещество в воде", en: "A lab caught a harmful substance in the water in time"}, s: {lab: 3} },
      { t: {kk: "Жаңа тұрғын аудан салынды", ru: "Построен новый жилой район", en: "A new residential district was built"}, s: {construction: 3} },
      { t: {kk: "Зауыт желісі толық автоматтандырылды", ru: "Заводскую линию полностью автоматизировали", en: "A factory line was fully automated"}, s: {automation: 3, machine: 1} },
      { t: {kk: "Жаңа мұнай кен орны игеріле бастады", ru: "Началась разработка нового месторождения", en: "A new oil field went into production"}, s: {oilfield: 3, oilrefining: 1} },
      { t: {kk: "Қалада заманауи автосервис ашылды", ru: "В городе открылся современный автосервис", en: "A modern car service opened in town"}, s: {auto: 3} },
      { t: {kk: "Шетелдік серіктестермен келісімшарт жасалды", ru: "Подписан договор с иностранными партнёрами", en: "A deal was signed with foreign partners"}, s: {translation: 2, accounting: 1} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Ақтөбеде қай сала көбірек дамыса екен дейсің?", ru: "Какая сфера, по-твоему, должна сильнее развиваться в Актобе?", en: "Which sector should grow most in Aktobe?"},
    a: [
      { t: {kk: "IT және цифрлық қызметтер", ru: "IT и цифровые сервисы", en: "IT and digital services"}, s: {software: 3} },
      { t: {kk: "Өнеркәсіп зауыттары", ru: "Промышленные заводы", en: "Industrial plants"}, s: {machine: 2, electromech: 2, automation: 1} },
      { t: {kk: "Мұнай-газ саласы", ru: "Нефтегазовая отрасль", en: "Oil and gas"}, s: {oilfield: 2, oilrefining: 2} },
      { t: {kk: "Тұрғын үй құрылысы", ru: "Жилищное строительство", en: "Housing construction"}, s: {construction: 3} },
      { t: {kk: "Энергетика", ru: "Энергетика", en: "Energy"}, s: {power: 3} },
      { t: {kk: "Халықаралық туризм мен бизнес", ru: "Международный туризм и бизнес", en: "International tourism and business"}, s: {translation: 2, accounting: 1} },
      { t: {kk: "Көлік инфрақұрылымы, автосервис", ru: "Транспортная инфраструктура, автосервис", en: "Transport infrastructure, car services"}, s: {auto: 3} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Волонтер болсаң, қандай көмек көрсетер едің?", ru: "Если бы ты был волонтёром, чем бы ты помог?", en: "As a volunteer, how would you help?"},
    a: [
      { t: {kk: "Қарттарға смартфон қолдануды үйретемін", ru: "Научил бы пожилых пользоваться смартфоном", en: "Teach older people to use smartphones"}, s: {software: 2, translation: 1} },
      { t: {kk: "Мектепте экологиялық зерттеу жүргіземін", ru: "Провёл бы экологическое исследование", en: "Run an environmental study at school"}, s: {lab: 3} },
      { t: {kk: "Мектеп ауласын абаттандырамын", ru: "Благоустроил бы школьный двор", en: "Improve the school yard"}, s: {construction: 3} },
      { t: {kk: "Мұқтаж отбасылардың көлігін жөндеймін", ru: "Ремонтировал бы машины нуждающимся семьям", en: "Repair cars for families in need"}, s: {auto: 3} },
      { t: {kk: "Мектептегі жарықты жөндеуге көмектесемін", ru: "Помог бы починить освещение в школе", en: "Help fix the school’s lighting"}, s: {power: 2, electromech: 1} },
      { t: {kk: "Жастарға қаржылық сауаттылықты үйретемін", ru: "Учил бы молодёжь финансовой грамотности", en: "Teach young people about money"}, s: {accounting: 3} },
      { t: {kk: "Халықаралық іс-шарада аудармашы боламын", ru: "Был бы переводчиком на международном мероприятии", en: "Interpret at an international event"}, s: {translation: 3} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Болашақта қай бағыт ең маңызды болады деп ойлайсың?", ru: "Какое направление, по-твоему, станет самым важным в будущем?", en: "Which field will matter most in the future?"},
    a: [
      { t: {kk: "Роботтандыру және автоматтандыру", ru: "Роботизация и автоматизация", en: "Robotics and automation"}, s: {automation: 3, electromech: 1} },
      { t: {kk: "Жасыл энергетика", ru: "Зелёная энергетика", en: "Green energy"}, s: {power: 2, electromech: 1, lab: 1} },
      { t: {kk: "Киберқауіпсіздік пен цифрлық жүйелер", ru: "Кибербезопасность и цифровые системы", en: "Cybersecurity and digital systems"}, s: {software: 3} },
      { t: {kk: "Мұнайды терең өңдеу", ru: "Глубокая переработка нефти", en: "Advanced oil refining"}, s: {oilrefining: 3} },
      { t: {kk: "Қолжетімді баспана", ru: "Доступное жильё", en: "Affordable housing"}, s: {construction: 3} },
      { t: {kk: "Жаңа металл бұйымдарын шығару", ru: "Производство новых металлических изделий", en: "Making new metal products"}, s: {machine: 3} },
      { t: {kk: "Халықаралық ынтымақтастық", ru: "Международное сотрудничество", en: "International cooperation"}, s: {translation: 3} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Сенің жұмысыңның нәтижесін кімдер көрсе екен дейсің?", ru: "Кто, по-твоему, должен видеть результат твоей работы?", en: "Who should see the results of your work?"},
    a: [
      { t: {kk: "Мыңдаған пайдаланушылар", ru: "Тысячи пользователей", en: "Thousands of users"}, s: {software: 3} },
      { t: {kk: "Бүкіл қала тұрғындары — жарық пен жылу арқылы", ru: "Жители всего города — через свет и тепло", en: "The whole city, through light and heating"}, s: {power: 2, construction: 1} },
      { t: {kk: "Жолдағы жүргізушілер", ru: "Водители на дорогах", en: "Drivers on the roads"}, s: {auto: 3} },
      { t: {kk: "Компания басшылары мен серіктестері", ru: "Руководители и партнёры компании", en: "Company managers and partners"}, s: {accounting: 3} },
      { t: {kk: "Сапалы өнімді алатын тұтынушылар", ru: "Покупатели, получающие качественный продукт", en: "Customers getting a quality product"}, s: {lab: 2, oilrefining: 1, machine: 1} },
      { t: {kk: "Шетелдік серіктестер", ru: "Иностранные партнёры", en: "Foreign partners"}, s: {translation: 3} },
      { t: {kk: "Жұмысы жеңілдеген зауыт жұмысшылары", ru: "Рабочие завода, чей труд стал легче", en: "Factory workers whose work got easier"}, s: {automation: 2, electromech: 2} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Сен үшін ең маңызды құндылық қайсы?", ru: "Какая ценность для тебя важнее всего?", en: "Which value matters most to you?"},
    a: [
      { t: {kk: "Адамдардың қауіпсіздігі", ru: "Безопасность людей", en: "People’s safety"}, s: {power: 1, auto: 1, lab: 1, oilfield: 1} },
      { t: {kk: "Табиғатты сақтау", ru: "Сохранение природы", en: "Protecting nature"}, s: {lab: 2, oilrefining: 1} },
      { t: {kk: "Технологиялық прогресс", ru: "Технологический прогресс", en: "Technological progress"}, s: {software: 2, automation: 2} },
      { t: {kk: "Әділдік пен ашықтық", ru: "Честность и прозрачность", en: "Honesty and transparency"}, s: {accounting: 3} },
      { t: {kk: "Адамдар арасындағы түсіністік", ru: "Взаимопонимание между людьми", en: "Understanding between people"}, s: {translation: 3} },
      { t: {kk: "Ел өнеркәсібінің дамуы", ru: "Развитие промышленности страны", en: "Growth of national industry"}, s: {machine: 2, electromech: 1, oilfield: 1} },
      { t: {kk: "Әр отбасына жайлы үй", ru: "Уютный дом для каждой семьи", en: "A comfortable home for every family"}, s: {construction: 3} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Мектептің қай мәселесін шешіп берер едің?", ru: "Какую проблему школы ты бы решил?", en: "Which school problem would you fix?"},
    a: [
      { t: {kk: "Электрондық күнделік пен мектеп сайты", ru: "Электронный дневник и школьный сайт", en: "The e-diary and school website"}, s: {software: 3} },
      { t: {kk: "Сынып жиһазын жөндеу", ru: "Ремонт школьной мебели", en: "Repairing classroom furniture"}, s: {machine: 2, construction: 1} },
      { t: {kk: "Асханадағы тамақ сапасын тексеру", ru: "Проверка качества еды в столовой", en: "Checking canteen food quality"}, s: {lab: 3} },
      { t: {kk: "Мектептегі жылу мен жарық", ru: "Отопление и освещение в школе", en: "School heating and lighting"}, s: {power: 2, electromech: 1} },
      { t: {kk: "Мектеп бюджетін жоспарлау", ru: "Планирование школьного бюджета", en: "Planning the school budget"}, s: {accounting: 3} },
      { t: {kk: "Шетелдік мектеппен байланыс орнату", ru: "Связь со школой за рубежом", en: "Partnering with a school abroad"}, s: {translation: 3} },
      { t: {kk: "Мектеп маңындағы көлік қауіпсіздігі", ru: "Безопасность транспорта возле школы", en: "Traffic safety near the school"}, s: {auto: 2, construction: 1} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Табиғи ресурстар туралы қай пікір саған жақын?", ru: "Какое мнение о природных ресурсах тебе ближе?", en: "Which view on natural resources is closest to yours?"},
    a: [
      { t: {kk: "Мұнай мен газ — ел байлығы, оны тиімді өндіру керек", ru: "Нефть и газ — богатство страны, их нужно добывать эффективно", en: "Oil and gas are national wealth and should be extracted efficiently"}, s: {oilfield: 3} },
      { t: {kk: "Шикізатты сатпай, өңдеп, дайын өнім шығару керек", ru: "Сырьё нужно не продавать, а перерабатывать", en: "Raw materials should be processed, not just sold"}, s: {oilrefining: 3, machine: 1} },
      { t: {kk: "Ресурстарды үнемдеу үшін өндірісті автоматтандыру керек", ru: "Нужно автоматизировать производство ради экономии ресурсов", en: "Automate production to save resources"}, s: {automation: 2, electromech: 1} },
      { t: {kk: "Табиғатқа келетін зиянды бақылау керек", ru: "Нужно контролировать вред природе", en: "Monitor the harm to nature"}, s: {lab: 3} },
      { t: {kk: "Энергияны тиімді тарату керек", ru: "Нужно эффективно распределять энергию", en: "Distribute energy efficiently"}, s: {power: 3} }
    ]
  },
  {
    dim: "need",
    q: {kk: "Өз қалаң не ауылың үшін не жасар едің?", ru: "Что бы ты сделал для своего города или села?", en: "What would you do for your town or village?"},
    a: [
      { t: {kk: "Жаңа спорт кешенін салар едім", ru: "Построил бы новый спорткомплекс", en: "Build a new sports centre"}, s: {construction: 3} },
      { t: {kk: "Тегін Wi-Fi мен цифрлық қызметтер", ru: "Бесплатный Wi-Fi и цифровые сервисы", en: "Free Wi-Fi and digital services"}, s: {software: 2, automation: 1} },
      { t: {kk: "Заманауи автосервис ашар едім", ru: "Открыл бы современный автосервис", en: "Open a modern car service"}, s: {auto: 3} },
      { t: {kk: "Күн панельдерін орнатар едім", ru: "Установил бы солнечные панели", en: "Install solar panels"}, s: {power: 2, electromech: 2} },
      { t: {kk: "Су сапасын тексеретін зертхана ашар едім", ru: "Открыл бы лабораторию для проверки воды", en: "Open a water-testing lab"}, s: {lab: 3} },
      { t: {kk: "Кәсіпкерлерге кеңес орталығын ашар едім", ru: "Открыл бы консультационный центр для предпринимателей", en: "Open an advice centre for entrepreneurs"}, s: {accounting: 3} },
      { t: {kk: "Тегін тіл курстарын ұйымдастырар едім", ru: "Организовал бы бесплатные языковые курсы", en: "Run free language courses"}, s: {translation: 3} }
    ]
  },
  /* ===== 💰 НЕ ҮШІН ТАБЫС АЛУҒА БОЛАДЫ (15 сұрақ) ===== */
  {
    dim: "paid",
    q: {kk: "Қандай ортада жұмыс істегің келеді?", ru: "В какой обстановке ты хочешь работать?", en: "Where would you like to work?"},
    a: [
      { t: {kk: "Кеңседе, компьютер алдында", ru: "В офисе, за компьютером", en: "In an office, at a computer"}, s: {software: 2, accounting: 2, translation: 1} },
      { t: {kk: "Шеберханада немесе автосервисте", ru: "В мастерской или автосервисе", en: "In a workshop or car service"}, s: {auto: 3, machine: 2} },
      { t: {kk: "Зертханада", ru: "В лаборатории", en: "In a laboratory"}, s: {lab: 3, oilrefining: 1} },
      { t: {kk: "Кен орнында, далада, өндірісте", ru: "На месторождении, в поле, на производстве", en: "At an oil field or production site"}, s: {oilfield: 3, oilrefining: 2} },
      { t: {kk: "Құрылыс алаңында", ru: "На стройке", en: "On a construction site"}, s: {construction: 3} },
      { t: {kk: "Зауытта, жабдықтардың арасында", ru: "На заводе, среди оборудования", en: "At a plant, among equipment"}, s: {electromech: 2, automation: 2, power: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Болашақта өзіңді қай жерде көресің?", ru: "Где ты видишь себя в будущем?", en: "Where do you see yourself in the future?"},
    a: [
      { t: {kk: "IT-компанияда программист не дизайнер ретінде", ru: "В IT-компании программистом или дизайнером", en: "At an IT company as a developer or designer"}, s: {software: 3} },
      { t: {kk: "Ірі мұнай-газ компаниясында", ru: "В крупной нефтегазовой компании", en: "At a large oil and gas company"}, s: {oilfield: 2, oilrefining: 2, lab: 1} },
      { t: {kk: "Өз автосервисімде", ru: "В собственном автосервисе", en: "Running my own car service"}, s: {auto: 3} },
      { t: {kk: "Компанияның қаржы бөлімінде", ru: "В финансовом отделе компании", en: "In a company finance department"}, s: {accounting: 3} },
      { t: {kk: "Халықаралық компанияда аудармашы болып", ru: "Переводчиком в международной компании", en: "As a translator at an international company"}, s: {translation: 3} },
      { t: {kk: "Энергетика немесе өнеркәсіп кәсіпорнында", ru: "На энергетическом или промышленном предприятии", en: "At an energy or industrial enterprise"}, s: {power: 2, electromech: 2, automation: 1, machine: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Қандай жұмыс кестесі саған ыңғайлы?", ru: "Какой график работы тебе подходит?", en: "Which work schedule suits you?"},
    a: [
      { t: {kk: "Тұрақты кеңсе кестесі", ru: "Стабильный офисный график", en: "A stable office schedule"}, s: {accounting: 2, translation: 1, software: 1} },
      { t: {kk: "Вахта, бірақ жоғары жалақы", ru: "Вахта, но высокая зарплата", en: "Rotational shifts with high pay"}, s: {oilfield: 3, oilrefining: 2} },
      { t: {kk: "Қашықтан немесе фриланс", ru: "Удалённо или фриланс", en: "Remote or freelance"}, s: {software: 2, translation: 2} },
      { t: {kk: "Әр күні жаңа объект", ru: "Каждый день новый объект", en: "A new site every day"}, s: {construction: 2, power: 2} },
      { t: {kk: "Зауыттағы ауысымдық жұмыс", ru: "Сменная работа на заводе", en: "Shift work at a plant"}, s: {electromech: 2, automation: 2, machine: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Болашақ жұмысыңда сен үшін ең маңыздысы:", ru: "Что для тебя важнее всего в будущей работе?", en: "What matters most to you in a future job?"},
    a: [
      { t: {kk: "Жоғары жалақы", ru: "Высокая зарплата", en: "High salary"}, s: {oilfield: 2, oilrefining: 2, software: 1} },
      { t: {kk: "Тұрақтылық — маман әрқашан керек", ru: "Стабильность — специалист нужен всегда", en: "Stability — always in demand"}, s: {accounting: 2, power: 1, auto: 1, electromech: 1} },
      { t: {kk: "Мансаптық тез өсу", ru: "Быстрый карьерный рост", en: "Fast career growth"}, s: {software: 2, automation: 1} },
      { t: {kk: "Өз ісімді ашу мүмкіндігі", ru: "Возможность открыть своё дело", en: "Chance to start my own business"}, s: {auto: 2, construction: 2} },
      { t: {kk: "Шетелде жұмыс істеу мүмкіндігі", ru: "Возможность работать за рубежом", en: "Chance to work abroad"}, s: {translation: 2, software: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Колледжді бітірген соң не істегің келеді?", ru: "Что ты хочешь делать после колледжа?", en: "What do you want to do after college?"},
    a: [
      { t: {kk: "Бірден жұмысқа шығамын", ru: "Сразу пойду работать", en: "Start working right away"}, s: {auto: 1, construction: 1, power: 1, machine: 1, oilfield: 1} },
      { t: {kk: "Университетте оқуымды жалғастырамын", ru: "Продолжу учёбу в университете", en: "Continue at university"}, s: {software: 1, automation: 1, accounting: 1, lab: 1, translation: 1} },
      { t: {kk: "Онлайн / фриланс табыс табамын", ru: "Буду зарабатывать онлайн / фрилансом", en: "Earn online / freelance"}, s: {software: 2, translation: 2} },
      { t: {kk: "Ірі өндірістік компанияда мансап құрамын", ru: "Построю карьеру в крупной промышленной компании", en: "Build a career at a big industrial company"}, s: {oilrefining: 2, oilfield: 1, electromech: 1, automation: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Қай жұмыс орнын таңдар едің?", ru: "Какое место работы ты бы выбрал?", en: "Which employer would you choose?"},
    a: [
      { t: {kk: "Мемлекеттік мекеме", ru: "Государственное учреждение", en: "A government agency"}, s: {accounting: 2, lab: 1, translation: 1} },
      { t: {kk: "Халықаралық компания", ru: "Международная компания", en: "An international company"}, s: {translation: 2, oilfield: 1, oilrefining: 1} },
      { t: {kk: "IT-компания немесе стартап", ru: "IT-компания или стартап", en: "An IT company or start-up"}, s: {software: 3} },
      { t: {kk: "Өнеркәсіп зауыты", ru: "Промышленный завод", en: "An industrial plant"}, s: {electromech: 2, automation: 2, machine: 2} },
      { t: {kk: "Құрылыс компаниясы", ru: "Строительная компания", en: "A construction company"}, s: {construction: 3} },
      { t: {kk: "Энергетикалық компания", ru: "Энергетическая компания", en: "An energy company"}, s: {power: 3} },
      { t: {kk: "Автосалон немесе автосервис", ru: "Автосалон или автосервис", en: "A car dealership or service centre"}, s: {auto: 3} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Жұмыста қандай киіммен жүргің келеді?", ru: "В какой одежде ты хотел бы ходить на работе?", en: "What would you like to wear at work?"},
    a: [
      { t: {kk: "Кеңсе киімі", ru: "Офисный стиль", en: "Office clothes"}, s: {accounting: 2, translation: 2} },
      { t: {kk: "Ыңғайлы киім және ноутбук", ru: "Удобная одежда и ноутбук", en: "Casual clothes and a laptop"}, s: {software: 3} },
      { t: {kk: "Ақ халат", ru: "Белый халат", en: "A lab coat"}, s: {lab: 3} },
      { t: {kk: "Арнайы киім мен каска", ru: "Спецовка и каска", en: "Workwear and a hard hat"}, s: {oilfield: 2, construction: 2, oilrefining: 1, power: 1} },
      { t: {kk: "Комбинезон, шеберхана", ru: "Комбинезон, мастерская", en: "Overalls in a workshop"}, s: {auto: 2, machine: 2, electromech: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Жалақы мен жұмыс жағдайы туралы қай пікір саған жақын?", ru: "Какое мнение о зарплате и условиях работы тебе ближе?", en: "Which view on pay and conditions is closest to yours?"},
    a: [
      { t: {kk: "Жұмыс ауыр болса да, табыс көп болсын", ru: "Пусть работа тяжёлая, но доход высокий", en: "Hard work is fine if the pay is high"}, s: {oilfield: 3, oilrefining: 1} },
      { t: {kk: "Жайлы кеңсе мен орташа жалақы жетеді", ru: "Хватит уютного офиса и средней зарплаты", en: "A comfy office and average pay are enough"}, s: {accounting: 2, translation: 1} },
      { t: {kk: "Басында аз болса да, тез өсетін жалақы", ru: "Пусть сначала мало, но зарплата быстро растёт", en: "Low at first but fast-growing pay"}, s: {software: 2, automation: 1} },
      { t: {kk: "Клиенттерден тікелей табыс табу", ru: "Зарабатывать напрямую с клиентов", en: "Earning directly from clients"}, s: {auto: 2, construction: 2} },
      { t: {kk: "Тұрақты, кепілді жалақы", ru: "Стабильная, гарантированная зарплата", en: "A stable, guaranteed salary"}, s: {power: 2, electromech: 1, lab: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Мансапта қандай деңгейге жеткің келеді?", ru: "Какой должности ты хочешь достичь в карьере?", en: "Which career level would you like to reach?"},
    a: [
      { t: {kk: "IT-командасының жетекшісі", ru: "Руководитель IT-команды", en: "IT team lead"}, s: {software: 3} },
      { t: {kk: "Цех бастығы", ru: "Начальник цеха", en: "Workshop manager"}, s: {machine: 2, electromech: 2} },
      { t: {kk: "Бас бухгалтер", ru: "Главный бухгалтер", en: "Chief accountant"}, s: {accounting: 3} },
      { t: {kk: "Кен орнының шебері", ru: "Мастер месторождения", en: "Oil field supervisor"}, s: {oilfield: 3} },
      { t: {kk: "Құрылыс компаниясының директоры", ru: "Директор строительной компании", en: "Construction company director"}, s: {construction: 3} },
      { t: {kk: "Зертхана меңгерушісі", ru: "Заведующий лабораторией", en: "Head of a laboratory"}, s: {lab: 3} },
      { t: {kk: "Аударма бюросының иесі", ru: "Владелец бюро переводов", en: "Owner of a translation agency"}, s: {translation: 3} },
      { t: {kk: "Автосервистер желісінің иесі", ru: "Владелец сети автосервисов", en: "Owner of a chain of car services"}, s: {auto: 3} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Ал мына лауазымдардың қайсысы саған жақын?", ru: "А какая из этих должностей тебе ближе?", en: "And which of these positions suits you more?"},
    a: [
      { t: {kk: "Энергетикалық компанияның бас инженері", ru: "Главный инженер энергокомпании", en: "Chief engineer at an energy company"}, s: {power: 3} },
      { t: {kk: "Зауыттың автоматика бөлімінің бастығы", ru: "Начальник отдела автоматики завода", en: "Head of a plant’s automation department"}, s: {automation: 3} },
      { t: {kk: "Мұнай өңдеу қондырғысының бас операторы", ru: "Старший оператор установки нефтепереработки", en: "Senior operator of a refining unit"}, s: {oilrefining: 3} },
      { t: {kk: "Өнеркәсіптік жабдық сервисінің басшысы", ru: "Руководитель сервиса промышленного оборудования", en: "Head of an industrial equipment service"}, s: {electromech: 3} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Қай жерде жұмыс істегің келеді?", ru: "Где ты хочешь работать?", en: "Where would you like to work?"},
    a: [
      { t: {kk: "Ақтөбеде, үйге жақын", ru: "В Актобе, рядом с домом", en: "In Aktobe, close to home"}, s: {construction: 1, auto: 1, accounting: 1, power: 1} },
      { t: {kk: "Қазақстанның басқа ірі қаласында", ru: "В другом крупном городе Казахстана", en: "In another big city in Kazakhstan"}, s: {software: 1, translation: 1, automation: 1} },
      { t: {kk: "Кен орындарында, вахтамен", ru: "На месторождениях, вахтой", en: "At oil fields, on rotation"}, s: {oilfield: 3, oilrefining: 1} },
      { t: {kk: "Шетелде", ru: "За границей", en: "Abroad"}, s: {translation: 2, software: 2} },
      { t: {kk: "Маман керек кез келген өнеркәсіп орнында", ru: "На любом предприятии, где нужен специалист", en: "At any plant that needs a specialist"}, s: {electromech: 1, machine: 1, lab: 1, automation: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Түнгі немесе ауысымдық жұмысқа қалай қарайсың?", ru: "Как ты относишься к ночным или сменным работам?", en: "How do you feel about night or shift work?"},
    a: [
      { t: {kk: "Ақысы жоғары болса, қалыпты", ru: "Нормально, если хорошо платят", en: "Fine if it pays well"}, s: {oilrefining: 2, oilfield: 1, electromech: 1, power: 1} },
      { t: {kk: "Тек күндіз жұмыс істегім келеді", ru: "Хочу работать только днём", en: "I only want to work days"}, s: {accounting: 2, construction: 1, auto: 1} },
      { t: {kk: "Кесте маңызды емес, нәтиже маңызды", ru: "График не важен, важен результат", en: "Schedule doesn’t matter, results do"}, s: {software: 2, translation: 1} },
      { t: {kk: "Зауыттағы ауысымдық жұмыс маған келеді", ru: "Мне подходит сменная работа на заводе", en: "Shift work at a plant suits me"}, s: {automation: 2, machine: 1, lab: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Қандай еңбек түрі саған ұнайды?", ru: "Какой вид труда тебе нравится?", en: "What type of work do you prefer?"},
    a: [
      { t: {kk: "Ой еңбегі", ru: "Умственный труд", en: "Mental work"}, s: {software: 2, accounting: 1, translation: 1} },
      { t: {kk: "Дене еңбегі", ru: "Физический труд", en: "Physical work"}, s: {construction: 2, oilfield: 1, auto: 1} },
      { t: {kk: "Ой мен қолды біріктіретін жұмыс", ru: "Работа, где нужны и голова, и руки", en: "Work that uses both head and hands"}, s: {machine: 2, electromech: 2, automation: 1, power: 1} },
      { t: {kk: "Мұқият бақылау мен талдау", ru: "Внимательный контроль и анализ", en: "Careful monitoring and analysis"}, s: {lab: 3, oilrefining: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Оқып жүргенде қалай қосымша табыс табар едің?", ru: "Как бы ты подрабатывал во время учёбы?", en: "How would you earn extra money while studying?"},
    a: [
      { t: {kk: "Сайт пен қосымша жасау", ru: "Делать сайты и приложения", en: "Building websites and apps"}, s: {software: 3} },
      { t: {kk: "Аударма жасау, репетиторлық", ru: "Переводы, репетиторство", en: "Translation and tutoring"}, s: {translation: 3} },
      { t: {kk: "Шағын бизнеске есеп жүргізу", ru: "Вести учёт для малого бизнеса", en: "Bookkeeping for small businesses"}, s: {accounting: 3} },
      { t: {kk: "Көлік жөндеу", ru: "Ремонт машин", en: "Repairing cars"}, s: {auto: 3} },
      { t: {kk: "Үй жөндеу, әрлеу жұмыстары", ru: "Ремонт и отделка квартир", en: "Home renovation and finishing"}, s: {construction: 3} },
      { t: {kk: "Электр монтаждау", ru: "Электромонтаж", en: "Electrical installation"}, s: {power: 3} },
      { t: {kk: "Тұрмыстық техниканы жөндеу", ru: "Ремонт бытовой техники", en: "Repairing household appliances"}, s: {electromech: 2, machine: 1} }
    ]
  },
  {
    dim: "paid",
    q: {kk: "Жұмыс берушіге қандай құжатпен келгің келеді?", ru: "С каким документом ты хотел бы прийти к работодателю?", en: "What credential would you like to show an employer?"},
    a: [
      { t: {kk: "IT сертификаттары мен жобалар портфолиосы", ru: "IT-сертификаты и портфолио проектов", en: "IT certificates and a project portfolio"}, s: {software: 3} },
      { t: {kk: "Электр қауіпсіздігі бойынша рұқсат тобы", ru: "Группа допуска по электробезопасности", en: "An electrical safety clearance"}, s: {power: 2, electromech: 2} },
      { t: {kk: "1С бухгалтериясы сертификаты", ru: "Сертификат по 1С:Бухгалтерии", en: "A 1C accounting certificate"}, s: {accounting: 3} },
      { t: {kk: "Халықаралық тіл сертификаты (IELTS)", ru: "Международный языковой сертификат (IELTS)", en: "An international language certificate (IELTS)"}, s: {translation: 3} },
      { t: {kk: "Жоғары разрядты слесарь куәлігі", ru: "Удостоверение слесаря высокого разряда", en: "A high-grade fitter licence"}, s: {machine: 2, auto: 2} },
      { t: {kk: "Зертханалық талдау бойынша куәлік", ru: "Удостоверение по лабораторному анализу", en: "A laboratory analysis certificate"}, s: {lab: 3} },
      { t: {kk: "Бақылау-өлшеу аспаптары маманының куәлігі", ru: "Удостоверение специалиста КИПиА", en: "An instrumentation specialist licence"}, s: {automation: 3} },
      { t: {kk: "Мұнай-газ саласындағы өнеркәсіптік қауіпсіздік куәлігі", ru: "Удостоверение по промбезопасности в нефтегазе", en: "An oil and gas industrial safety certificate"}, s: {oilfield: 2, oilrefining: 2} }
    ]
  }
];
