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
  /* ===== ❤ НЕ ҰНАЙДЫ ===== */
  {
    dim: "love",
    q: { kk: "Бос уақытыңда не істегенді ұнатасың?", ru: "Чем ты любишь заниматься в свободное время?", en: "What do you like doing in your free time?" },
    a: [
      { t: { kk: "Компьютерде отыру, сайт не ойын жасап көру", ru: "Сидеть за компьютером, пробовать делать сайты или игры", en: "Using a computer, trying to make websites or games" }, s: { software: 3, automation: 1 } },
      { t: { kk: "Бірдеңені құрастыру немесе жөндеу", ru: "Что-то собирать или чинить", en: "Building or fixing things" }, s: { machine: 2, auto: 2, electromech: 1 } },
      { t: { kk: "Кітап оқу, шет тілін үйрену, фильмді түпнұсқада көру", ru: "Читать, учить иностранные языки, смотреть фильмы в оригинале", en: "Reading, learning languages, watching films in the original" }, s: { translation: 3 } },
      { t: { kk: "Тәжірибе жасау, заттардың қалай өзгеретінін бақылау", ru: "Ставить опыты, наблюдать, как меняются вещества", en: "Doing experiments, watching how substances change" }, s: { lab: 3, oilrefining: 1 } },
      { t: { kk: "Бюджет есептеу, ақшаны жоспарлау", ru: "Считать бюджет, планировать деньги", en: "Counting a budget, planning money" }, s: { accounting: 3 } }
    ]
  },
  {
    dim: "love",
    q: { kk: "Мына тақырыптардың қайсысы қызықтырады?", ru: "Что из этого тебе интереснее?", en: "Which of these interests you most?" },
    a: [
      { t: { kk: "Роботтар мен датчиктер қалай жұмыс істейді", ru: "Как работают роботы и датчики", en: "How robots and sensors work" }, s: { automation: 3, electromech: 1 } },
      { t: { kk: "Мұнайдан бензин қалай алынады", ru: "Как из нефти получают бензин", en: "How petrol is made from crude oil" }, s: { oilrefining: 3, lab: 1 } },
      { t: { kk: "Мұнай жер астынан қалай шығарылады", ru: "Как нефть добывают из-под земли", en: "How oil is extracted from underground" }, s: { oilfield: 3 } },
      { t: { kk: "Көпқабатты үй қалай салынады", ru: "Как строят многоэтажный дом", en: "How a tall building is built" }, s: { construction: 3 } },
      { t: { kk: "Станокта металл бөлшек қалай жасалады", ru: "Как на станке делают металлическую деталь", en: "How a metal part is made on a machine tool" }, s: { machine: 3 } },
      { t: { kk: "Электр қалай өндіріліп, үйге жетеді", ru: "Как электричество производится и доходит до дома", en: "How electricity reaches your home" }, s: { power: 3 } }
    ]
  },
  {
    dim: "love",
    q: { kk: "Электрмен жұмыс істеу туралы не ойлайсың?", ru: "Что думаешь о работе с электричеством?", en: "What do you think about working with electricity?" },
    a: [
      { t: { kk: "Сым, розетка, щит қосу — қызық!", ru: "Проводка, розетки, щиты — интересно!", en: "Wiring, sockets, panels — exciting!" }, s: { power: 3, electromech: 1 } },
      { t: { kk: "Электроника, платалар, контроллерлер", ru: "Электроника, платы, контроллеры", en: "Electronics, boards, controllers" }, s: { automation: 3, software: 1 } },
      { t: { kk: "Электр қозғалтқыштары мен генераторлар", ru: "Электродвигатели и генераторы", en: "Electric motors and generators" }, s: { electromech: 3 } },
      { t: { kk: "Бұл маған онша қызық емес", ru: "Мне это не очень интересно", en: "Not really my thing" }, s: { translation: 1, accounting: 1, lab: 1, construction: 1 } }
    ]
  },
  {
    dim: "love",
    q: { kk: "Интернетте қандай видеоларды жиі көресің?", ru: "Какие видео ты чаще всего смотришь в интернете?", en: "What kind of videos do you watch most online?" },
    a: [
      { t: { kk: "IT, гаджеттер, бағдарламалау", ru: "IT, гаджеты, программирование", en: "IT, gadgets, coding" }, s: { software: 3, automation: 1 } },
      { t: { kk: "Көліктер, тюнинг, жөндеу", ru: "Автомобили, тюнинг, ремонт", en: "Cars, tuning, repairs" }, s: { auto: 3, machine: 1 } },
      { t: { kk: "Құрылыс, ремонт, интерьер", ru: "Стройка, ремонт, интерьер", en: "Construction, renovation, interiors" }, s: { construction: 3 } },
      { t: { kk: "Ғылыми тәжірибелер", ru: "Научные эксперименты", en: "Science experiments" }, s: { lab: 3, oilrefining: 1 } },
      { t: { kk: "Саяхат, шет тілдері, шетелдік блогерлер", ru: "Путешествия, языки, зарубежные блогеры", en: "Travel, languages, foreign bloggers" }, s: { translation: 3 } },
      { t: { kk: "Бизнес, қаржы, инвестиция", ru: "Бизнес, финансы, инвестиции", en: "Business, finance, investing" }, s: { accounting: 3 } },
      { t: { kk: "Зауыттар мен ауыр техника қалай жұмыс істейді", ru: "Как работают заводы и тяжёлая техника", en: "How plants and heavy machinery work" }, s: { oilfield: 2, oilrefining: 1, electromech: 1, machine: 1 } }
    ]
  },
  {
    dim: "love",
    q: { kk: "Қай үйірмеге қуана барар едің?", ru: "В какой кружок ты бы с радостью пошёл?", en: "Which club would you happily join?" },
    a: [
      { t: { kk: "Робототехника", ru: "Робототехника", en: "Robotics" }, s: { automation: 3, electromech: 1, software: 1 } },
      { t: { kk: "Бағдарламалау", ru: "Программирование", en: "Programming" }, s: { software: 3 } },
      { t: { kk: "Химия үйірмесі", ru: "Кружок химии", en: "Chemistry club" }, s: { lab: 3, oilrefining: 1 } },
      { t: { kk: "Техникалық модельдеу, слесарлық іс", ru: "Техническое моделирование, слесарное дело", en: "Technical modelling, metalwork" }, s: { machine: 3, auto: 1 } },
      { t: { kk: "Шет тілі клубы, дебат", ru: "Клуб иностранного языка, дебаты", en: "Language club, debates" }, s: { translation: 3 } },
      { t: { kk: "Жас кәсіпкер, экономика", ru: "Юный предприниматель, экономика", en: "Young entrepreneurs, economics" }, s: { accounting: 3 } },
      { t: { kk: "Радиоэлектроника", ru: "Радиоэлектроника", en: "Radio electronics" }, s: { power: 2, electromech: 2 } }
    ]
  },
  {
    dim: "love",
    q: { kk: "Үлкен дүкенге кірсең, қай бөлімде көп тұрып қаласың?", ru: "В большом магазине в каком отделе ты задерживаешься дольше всего?", en: "In a big store, which section do you spend the most time in?" },
    a: [
      { t: { kk: "Гаджеттер мен компьютерлер", ru: "Гаджеты и компьютеры", en: "Gadgets and computers" }, s: { software: 2, automation: 1 } },
      { t: { kk: "Құрал-саймандар", ru: "Инструменты", en: "Tools" }, s: { machine: 2, construction: 2, auto: 1 } },
      { t: { kk: "Автотауарлар", ru: "Автотовары", en: "Car parts and accessories" }, s: { auto: 3 } },
      { t: { kk: "Кітаптар", ru: "Книги", en: "Books" }, s: { translation: 2, accounting: 1 } },
      { t: { kk: "Электр тауарлары: кабель, шамдар, розеткалар", ru: "Электротовары: кабели, лампы, розетки", en: "Electrical goods: cables, lamps, sockets" }, s: { power: 3, electromech: 1 } },
      { t: { kk: "Құрылыс материалдары", ru: "Стройматериалы", en: "Building materials" }, s: { construction: 3 } }
    ]
  },
  {
    dim: "love",
    q: { kk: "Қандай ойын немесе симулятор саған ұнайды?", ru: "Какие игры или симуляторы тебе нравятся?", en: "Which games or simulators do you like?" },
    a: [
      { t: { kk: "Құрылыс ойындары (Minecraft сияқты)", ru: "Строительные игры (как Minecraft)", en: "Building games (like Minecraft)" }, s: { construction: 2, software: 1 } },
      { t: { kk: "Көлік симуляторлары", ru: "Автосимуляторы", en: "Driving simulators" }, s: { auto: 2, oilfield: 1 } },
      { t: { kk: "Экономикалық стратегиялар", ru: "Экономические стратегии", en: "Economic strategy games" }, s: { accounting: 2, automation: 1 } },
      { t: { kk: "Логикалық пазлдар", ru: "Логические головоломки", en: "Logic puzzles" }, s: { software: 2, automation: 1 } },
      { t: { kk: "Зауыт салу ойындары (Factorio сияқты)", ru: "Игры про заводы (как Factorio)", en: "Factory-building games (like Factorio)" }, s: { automation: 2, oilrefining: 2, electromech: 1 } },
      { t: { kk: "Ойын ойнамаймын — оқығанды не сөйлескенді жақсы көремін", ru: "Не играю — люблю читать или общаться", en: "I don’t play — I prefer reading or talking" }, s: { translation: 2, lab: 1 } }
    ]
  },
  /* ===== 💪 НЕДЕН ЖАҚСЫСЫҢ ===== */
  {
    dim: "good",
    q: { kk: "Мектепте қай пән саған көбірек ұнайды?", ru: "Какой школьный предмет тебе нравится больше всего?", en: "Which school subject do you like most?" },
    a: [
      { t: { kk: "Информатика", ru: "Информатика", en: "Computer science" }, s: { software: 3, automation: 1 } },
      { t: { kk: "Физика", ru: "Физика", en: "Physics" }, s: { power: 2, electromech: 2, automation: 1 } },
      { t: { kk: "Химия", ru: "Химия", en: "Chemistry" }, s: { lab: 3, oilrefining: 2, oilfield: 1 } },
      { t: { kk: "Математика", ru: "Математика", en: "Mathematics" }, s: { accounting: 2, construction: 1, software: 1 } },
      { t: { kk: "Тілдер (қазақ, орыс, ағылшын)", ru: "Языки (казахский, русский, английский)", en: "Languages (Kazakh, Russian, English)" }, s: { translation: 3 } },
      { t: { kk: "Технология / еңбек сабағы", ru: "Технология / труд", en: "Technology / crafts" }, s: { machine: 2, construction: 2, auto: 1 } }
    ]
  },
  {
    dim: "good",
    q: { kk: "Сенің ең мықты қасиетің қандай?", ru: "Какое твоё самое сильное качество?", en: "What is your strongest quality?" },
    a: [
      { t: { kk: "Логикалық ойлау", ru: "Логическое мышление", en: "Logical thinking" }, s: { software: 2, automation: 2 } },
      { t: { kk: "Қолым шебер, дәл жұмыс істеймін", ru: "Умелые руки, аккуратность", en: "Skilled hands, precision" }, s: { machine: 2, auto: 1, construction: 1, electromech: 1 } },
      { t: { kk: "Ұқыптылық, сандармен тиянақты жұмыс", ru: "Внимательность, точность в цифрах", en: "Attention to detail with numbers" }, s: { accounting: 3, lab: 1 } },
      { t: { kk: "Адамдармен тіл табысу, сөйлей білу", ru: "Общительность, умение говорить", en: "Communication skills" }, s: { translation: 3 } },
      { t: { kk: "Төзімділік, қиын жағдайда жұмыс істей алу", ru: "Выносливость, работа в сложных условиях", en: "Endurance in tough conditions" }, s: { oilfield: 2, construction: 2, oilrefining: 1 } }
    ]
  },
  {
    dim: "good",
    q: { kk: "Сызба мен дизайнға қалайсың?", ru: "Как ты относишься к черчению и дизайну?", en: "How do you feel about drawing and design?" },
    a: [
      { t: { kk: "Түстер, интерфейстер, әдемі дизайн ұнайды", ru: "Люблю цвета, интерфейсы, красивый дизайн", en: "I love colours, interfaces and nice design" }, s: { software: 2, construction: 1 } },
      { t: { kk: "Техникалық сызба сызу ұнайды", ru: "Нравится техническое черчение", en: "I like technical drawing" }, s: { construction: 2, machine: 2 } },
      { t: { kk: "Маған кестелер мен сандар жақынырақ", ru: "Мне ближе таблицы и цифры", en: "I prefer tables and numbers" }, s: { accounting: 2, lab: 1 } },
      { t: { kk: "Маған мәтін мен сөз маңызды", ru: "Для меня важнее текст и слова", en: "Text and words matter more to me" }, s: { translation: 2 } },
      { t: { kk: "Электр схемалары қызықтырады", ru: "Интересны электрические схемы", en: "Electrical circuits interest me" }, s: { power: 2, automation: 1, electromech: 1 } }
    ]
  },
  {
    dim: "good",
    q: { kk: "Командада сен көбіне кімсің?", ru: "Кем ты чаще бываешь в команде?", en: "What is your usual role in a team?" },
    a: [
      { t: { kk: "Идея беруші", ru: "Генератор идей", en: "The idea generator" }, s: { software: 1, translation: 1, construction: 1 } },
      { t: { kk: "Қолымен істейтін шебер", ru: "Мастер, который делает руками", en: "The hands-on maker" }, s: { auto: 2, machine: 2, construction: 1 } },
      { t: { kk: "Сапаны тексеретін бақылаушы", ru: "Контролёр, проверяющий качество", en: "The quality checker" }, s: { lab: 2, accounting: 1, automation: 1 } },
      { t: { kk: "Бәрін ұйымдастыратын жетекші", ru: "Организатор и лидер", en: "The organiser and leader" }, s: { construction: 1, oilfield: 1, accounting: 1, oilrefining: 1 } }
    ]
  },
  {
    dim: "good",
    q: { kk: "Саған оңай шығатын нәрсе:", ru: "Что у тебя получается легко?", en: "What comes easily to you?" },
    a: [
      { t: { kk: "Компьютерді баптау, бағдарлама орнату", ru: "Настроить компьютер, установить программы", en: "Setting up computers and software" }, s: { software: 3 } },
      { t: { kk: "Ұсақ бөлшектерді жинау-бөлшектеу", ru: "Собирать и разбирать мелкие детали", en: "Assembling small parts" }, s: { machine: 2, electromech: 1, automation: 1 } },
      { t: { kk: "Ойша тез есептеу", ru: "Быстро считать в уме", en: "Mental arithmetic" }, s: { accounting: 3 } },
      { t: { kk: "Шетел сөздерін тез жаттау", ru: "Быстро запоминать иностранные слова", en: "Memorising foreign words" }, s: { translation: 3 } },
      { t: { kk: "Нұсқаулық бойынша қадамдап дәл орындау", ru: "Точно выполнять инструкцию шаг за шагом", en: "Following instructions precisely" }, s: { lab: 2, oilrefining: 1, power: 1 } },
      { t: { kk: "Физикалық жұмыс, ұзақ уақыт тынымсыз еңбек", ru: "Физическая работа, долго без усталости", en: "Physical work for long hours" }, s: { oilfield: 2, construction: 2 } }
    ]
  },
  {
    dim: "good",
    q: { kk: "Физика мен химияда қай есептер оңайырақ?", ru: "Какие задачи по физике и химии даются легче?", en: "Which physics or chemistry problems are easier for you?" },
    a: [
      { t: { kk: "Электр тізбегі, ток, кернеу", ru: "Электрические цепи, ток, напряжение", en: "Electric circuits, current, voltage" }, s: { power: 3, electromech: 1, automation: 1 } },
      { t: { kk: "Механика: күш, қозғалыс, иінтірек", ru: "Механика: сила, движение, рычаг", en: "Mechanics: force, motion, levers" }, s: { machine: 2, auto: 1, construction: 1 } },
      { t: { kk: "Химиялық реакциялар мен ерітінділер", ru: "Химические реакции и растворы", en: "Chemical reactions and solutions" }, s: { lab: 3, oilrefining: 2 } },
      { t: { kk: "Есептерден гөрі мәтінмен жұмыс оңай", ru: "Мне легче работать с текстом, чем с задачами", en: "I find texts easier than problems" }, s: { translation: 2, accounting: 1 } }
    ]
  },
  {
    dim: "good",
    q: { kk: "Қателесуге болмайтын жұмыс туралы не ойлайсың?", ru: "Как ты относишься к работе, где нельзя ошибаться?", en: "How do you handle work where mistakes aren’t allowed?" },
    a: [
      { t: { kk: "Ұнайды — бәрін бірнеше рет тексеремін", ru: "Нравится — всё перепроверяю", en: "I like it — I double-check everything" }, s: { accounting: 2, lab: 2 } },
      { t: { kk: "Қауіпсіздік ережесін қатаң сақтаймын", ru: "Строго соблюдаю технику безопасности", en: "I strictly follow safety rules" }, s: { power: 2, oilrefining: 1, oilfield: 1, automation: 1 } },
      { t: { kk: "Қателессем, тез тауып түзетемін", ru: "Если ошибусь — быстро найду и исправлю", en: "If I slip, I quickly find and fix it" }, s: { software: 2, auto: 1 } },
      { t: { kk: "Нәтижені көзбен көріп тексергенді ұнатамын", ru: "Люблю проверять результат на глаз", en: "I like checking results visually" }, s: { construction: 2, machine: 2 } }
    ]
  },
  /* ===== 🌍 ӘЛЕМГЕ НЕ КЕРЕК ===== */
  {
    dim: "need",
    q: { kk: "Қай мәселені шешкің келер еді?", ru: "Какую задачу тебе было бы интересно решить?", en: "Which problem would you like to solve?" },
    a: [
      { t: { kk: "Машина неге оталмай тұр?", ru: "Почему машина не заводится?", en: "Why won’t the car start?" }, s: { auto: 3 } },
      { t: { kk: "Үйде жарық неге сөніп қалды?", ru: "Почему в доме пропал свет?", en: "Why did the power go out at home?" }, s: { power: 3, electromech: 1 } },
      { t: { kk: "Сайт неге баяу жүктеледі?", ru: "Почему сайт медленно грузится?", en: "Why is the website loading slowly?" }, s: { software: 3 } },
      { t: { kk: "Есеп неге сәйкес келмейді, ақша қайда кетті?", ru: "Почему не сходится отчёт и куда ушли деньги?", en: "Why don’t the numbers add up?" }, s: { accounting: 3 } },
      { t: { kk: "Бұл судың құрамында не бар?", ru: "Что содержится в этой воде?", en: "What is in this water?" }, s: { lab: 3 } },
      { t: { kk: "Шетелдік қонақ не айтып тұр?", ru: "Что говорит иностранный гость?", en: "What is the foreign guest saying?" }, s: { translation: 3 } }
    ]
  },
  {
    dim: "need",
    q: { kk: "Жұмыстың қандай нәтижесі сені қуантады?", ru: "Какой результат работы тебя порадует?", en: "Which work result would make you proud?" },
    a: [
      { t: { kk: "Мен жазған бағдарлама жұмыс істеп тұр", ru: "Работает программа, которую я написал", en: "A program I wrote is working" }, s: { software: 3 } },
      { t: { kk: "Бұзылған техника қайта жүріп кетті", ru: "Сломанная техника снова работает", en: "A broken machine runs again" }, s: { auto: 2, machine: 2, electromech: 1 } },
      { t: { kk: "Мен салған ғимарат тұр", ru: "Стоит здание, которое я построил", en: "A building I helped build stands" }, s: { construction: 3 } },
      { t: { kk: "Дәл жасалған анализ қорытындысы", ru: "Точное заключение анализа", en: "An accurate lab analysis" }, s: { lab: 3 } },
      { t: { kk: "Мінсіз аударылған құжат", ru: "Безупречно переведённый документ", en: "A perfectly translated document" }, s: { translation: 3 } },
      { t: { kk: "Теңестірілген баланс", ru: "Сведённый баланс", en: "A balanced ledger" }, s: { accounting: 3 } },
      { t: { kk: "Зауыт желісі автоматты түрде жұмыс істейді", ru: "Линия завода работает автоматически", en: "A production line runs automatically" }, s: { automation: 3, oilrefining: 1 } }
    ]
  },
  {
    dim: "need",
    q: { kk: "Қай салаға үлес қосқың келеді?", ru: "В какую сферу ты хочешь внести вклад?", en: "Which area would you like to contribute to?" },
    a: [
      { t: { kk: "Елді цифрландыру", ru: "Цифровизация страны", en: "The country’s digital transformation" }, s: { software: 3, automation: 1 } },
      { t: { kk: "Энергетика — әр үйде жарық болсын", ru: "Энергетика — свет в каждом доме", en: "Energy — power in every home" }, s: { power: 3, electromech: 1 } },
      { t: { kk: "Экология — таза су мен ауа", ru: "Экология — чистая вода и воздух", en: "Ecology — clean water and air" }, s: { lab: 3, oilrefining: 1 } },
      { t: { kk: "Қалада жаңа үйлер мен мектептер", ru: "Новые дома и школы в городе", en: "New homes and schools in the city" }, s: { construction: 3 } },
      { t: { kk: "Халықаралық байланыстар", ru: "Международные связи", en: "International relations" }, s: { translation: 3 } },
      { t: { kk: "Бизнесті қолдау, адал қаржы есебі", ru: "Поддержка бизнеса, честный учёт", en: "Supporting business, honest accounting" }, s: { accounting: 3 } },
      { t: { kk: "Ел экономикасы — мұнай мен газ", ru: "Экономика страны — нефть и газ", en: "The economy — oil and gas" }, s: { oilfield: 3, oilrefining: 2 } }
    ]
  },
  {
    dim: "need",
    q: { kk: "Айналаңдағы қай мәселе сені көбірек мазалайды?", ru: "Какая проблема вокруг тебя волнует тебя больше?", en: "Which problem around you bothers you most?" },
    a: [
      { t: { kk: "Жолдағы ақаулы көліктер, қауіпсіздік", ru: "Неисправные машины на дорогах, безопасность", en: "Faulty cars on the roads, safety" }, s: { auto: 3 } },
      { t: { kk: "Зауыттардағы ескі жабдықтар", ru: "Устаревшее оборудование на заводах", en: "Outdated equipment at plants" }, s: { machine: 2, electromech: 2, automation: 1 } },
      { t: { kk: "Тамақ пен су сапасы", ru: "Качество еды и воды", en: "Food and water quality" }, s: { lab: 3 } },
      { t: { kk: "Тұрғын үй жетіспеушілігі", ru: "Нехватка жилья", en: "Housing shortage" }, s: { construction: 3 } },
      { t: { kk: "Жарықтың жиі сөнуі", ru: "Частые отключения света", en: "Frequent power cuts" }, s: { power: 3 } },
      { t: { kk: "Адамдардың тіл кедергісінен түсінбеуі", ru: "Языковой барьер между людьми", en: "Language barriers between people" }, s: { translation: 3 } },
      { t: { kk: "Қолмен істелетін бір сарынды жұмыс", ru: "Монотонная ручная работа", en: "Repetitive manual work" }, s: { automation: 3, software: 1 } }
    ]
  },
  {
    dim: "need",
    q: { kk: "Сенің жұмысың адамдарға қандай пайда әкелсін?", ru: "Какую пользу твоя работа должна приносить людям?", en: "How should your work help people?" },
    a: [
      { t: { kk: "Уақытын үнемдесін", ru: "Экономить их время", en: "Save their time" }, s: { software: 2, automation: 2 } },
      { t: { kk: "Қауіпсіздігін қамтамасыз етсін", ru: "Обеспечивать безопасность", en: "Keep them safe" }, s: { power: 2, auto: 1, lab: 1 } },
      { t: { kk: "Үйі жылы әрі жайлы болсын", ru: "Чтобы дома было тепло и уютно", en: "Make homes warm and comfortable" }, s: { construction: 3, power: 1 } },
      { t: { kk: "Ақшасы дұрыс есептелсін", ru: "Чтобы деньги считались правильно", en: "Keep their money in order" }, s: { accounting: 3 } },
      { t: { kk: "Өнімдер сапалы болсын", ru: "Чтобы продукция была качественной", en: "Ensure products are high-quality" }, s: { lab: 2, machine: 1, oilrefining: 1 } },
      { t: { kk: "Әр елдің адамдарын жақындатсын", ru: "Сближать людей разных стран", en: "Bring people of different countries together" }, s: { translation: 3 } },
      { t: { kk: "Елге отын мен энергия берсін", ru: "Обеспечивать страну топливом и энергией", en: "Provide fuel and energy for the country" }, s: { oilfield: 2, oilrefining: 2, electromech: 1 } }
    ]
  },
  {
    dim: "need",
    q: { kk: "Бір күнде бір нәрсені жақсарта алсаң, нені таңдайсың?", ru: "Если бы за день можно было улучшить одно — что бы ты выбрал?", en: "If you could improve one thing in a day, what would it be?" },
    a: [
      { t: { kk: "Мектептің компьютерлері мен интернетін", ru: "Компьютеры и интернет в школе", en: "School computers and internet" }, s: { software: 2, automation: 1 } },
      { t: { kk: "Аулаға жаңа ойын алаңын салар едім", ru: "Построил бы новую площадку во дворе", en: "Build a new playground" }, s: { construction: 3 } },
      { t: { kk: "Көшедегі жарықты", ru: "Освещение на улицах", en: "Street lighting" }, s: { power: 3 } },
      { t: { kk: "Көршілердің бұзылған көліктерін жөндер едім", ru: "Починил бы машины соседей", en: "Fix the neighbours’ cars" }, s: { auto: 3 } },
      { t: { kk: "Ауыз судың тазалығын тексерер едім", ru: "Проверил бы чистоту питьевой воды", en: "Test drinking water quality" }, s: { lab: 3 } },
      { t: { kk: "Отбасы бюджетін ретке келтірер едім", ru: "Навёл бы порядок в семейном бюджете", en: "Sort out the family budget" }, s: { accounting: 3 } },
      { t: { kk: "Зауыттағы ескі станоктарды", ru: "Старые станки на заводе", en: "Old machine tools at a plant" }, s: { machine: 3, electromech: 1 } },
      { t: { kk: "Шетелдік қонақтарға қала туралы айтып берер едім", ru: "Рассказал бы иностранцам о городе", en: "Show foreign guests around the city" }, s: { translation: 3 } }
    ]
  },
  {
    dim: "need",
    q: { kk: "Қай жаңалықтың авторы болғың келер еді?", ru: "Автором какой новости ты хотел бы стать?", en: "Which news headline would you like to be behind?" },
    a: [
      { t: { kk: "Жаңа қосымша мыңдаған адамға көмектесті", ru: "Новое приложение помогло тысячам людей", en: "A new app helped thousands of people" }, s: { software: 3 } },
      { t: { kk: "Жаңа электр қосалқы станциясы іске қосылды", ru: "Запущена новая электроподстанция", en: "A new power substation was launched" }, s: { power: 3, electromech: 1 } },
      { t: { kk: "Зертхана судағы зиянды затты уақытында анықтады", ru: "Лаборатория вовремя выявила вредное вещество в воде", en: "A lab caught a harmful substance in the water in time" }, s: { lab: 3 } },
      { t: { kk: "Жаңа тұрғын аудан салынды", ru: "Построен новый жилой район", en: "A new residential district was built" }, s: { construction: 3 } },
      { t: { kk: "Зауыт желісі толық автоматтандырылды", ru: "Заводскую линию полностью автоматизировали", en: "A factory line was fully automated" }, s: { automation: 3, machine: 1 } },
      { t: { kk: "Жаңа мұнай кен орны игеріле бастады", ru: "Началась разработка нового месторождения", en: "A new oil field went into production" }, s: { oilfield: 3, oilrefining: 1 } },
      { t: { kk: "Қалада заманауи автосервис ашылды", ru: "В городе открылся современный автосервис", en: "A modern car service opened in town" }, s: { auto: 3 } },
      { t: { kk: "Шетелдік серіктестермен келісімшарт жасалды", ru: "Подписан договор с иностранными партнёрами", en: "A deal was signed with foreign partners" }, s: { translation: 2, accounting: 1 } }
    ]
  },
  /* ===== 💰 НЕ ҮШІН ТАБЫС АЛУҒА БОЛАДЫ ===== */
  {
    dim: "paid",
    q: { kk: "Қандай ортада жұмыс істегің келеді?", ru: "В какой обстановке ты хочешь работать?", en: "Where would you like to work?" },
    a: [
      { t: { kk: "Кеңседе, компьютер алдында", ru: "В офисе, за компьютером", en: "In an office, at a computer" }, s: { software: 2, accounting: 2, translation: 1 } },
      { t: { kk: "Шеберханада немесе автосервисте", ru: "В мастерской или автосервисе", en: "In a workshop or car service" }, s: { auto: 3, machine: 2 } },
      { t: { kk: "Зертханада", ru: "В лаборатории", en: "In a laboratory" }, s: { lab: 3, oilrefining: 1 } },
      { t: { kk: "Кен орнында, далада, өндірісте", ru: "На месторождении, в поле, на производстве", en: "At an oil field or production site" }, s: { oilfield: 3, oilrefining: 2 } },
      { t: { kk: "Құрылыс алаңында", ru: "На стройке", en: "On a construction site" }, s: { construction: 3 } },
      { t: { kk: "Зауытта, жабдықтардың арасында", ru: "На заводе, среди оборудования", en: "At a plant, among equipment" }, s: { electromech: 2, automation: 2, power: 1 } }
    ]
  },
  {
    dim: "paid",
    q: { kk: "Болашақта өзіңді қай жерде көресің?", ru: "Где ты видишь себя в будущем?", en: "Where do you see yourself in the future?" },
    a: [
      { t: { kk: "IT-компанияда программист не дизайнер ретінде", ru: "В IT-компании программистом или дизайнером", en: "At an IT company as a developer or designer" }, s: { software: 3 } },
      { t: { kk: "Ірі мұнай-газ компаниясында", ru: "В крупной нефтегазовой компании", en: "At a large oil and gas company" }, s: { oilfield: 2, oilrefining: 2, lab: 1 } },
      { t: { kk: "Өз автосервисімде", ru: "В собственном автосервисе", en: "Running my own car service" }, s: { auto: 3 } },
      { t: { kk: "Компанияның қаржы бөлімінде", ru: "В финансовом отделе компании", en: "In a company finance department" }, s: { accounting: 3 } },
      { t: { kk: "Халықаралық компанияда аудармашы болып", ru: "Переводчиком в международной компании", en: "As a translator at an international company" }, s: { translation: 3 } },
      { t: { kk: "Энергетика немесе өнеркәсіп кәсіпорнында", ru: "На энергетическом или промышленном предприятии", en: "At an energy or industrial enterprise" }, s: { power: 2, electromech: 2, automation: 1, machine: 1 } }
    ]
  },
  {
    dim: "paid",
    q: { kk: "Қандай жұмыс кестесі саған ыңғайлы?", ru: "Какой график работы тебе подходит?", en: "Which work schedule suits you?" },
    a: [
      { t: { kk: "Тұрақты кеңсе кестесі", ru: "Стабильный офисный график", en: "A stable office schedule" }, s: { accounting: 2, translation: 1, software: 1 } },
      { t: { kk: "Вахта, бірақ жоғары жалақы", ru: "Вахта, но высокая зарплата", en: "Rotational shifts with high pay" }, s: { oilfield: 3, oilrefining: 2 } },
      { t: { kk: "Қашықтан немесе фриланс", ru: "Удалённо или фриланс", en: "Remote or freelance" }, s: { software: 2, translation: 2 } },
      { t: { kk: "Әр күні жаңа объект", ru: "Каждый день новый объект", en: "A new site every day" }, s: { construction: 2, power: 2 } },
      { t: { kk: "Зауыттағы ауысымдық жұмыс", ru: "Сменная работа на заводе", en: "Shift work at a plant" }, s: { electromech: 2, automation: 2, machine: 1 } }
    ]
  },
  {
    dim: "paid",
    q: { kk: "Болашақ жұмысыңда сен үшін ең маңыздысы:", ru: "Что для тебя важнее всего в будущей работе?", en: "What matters most to you in a future job?" },
    a: [
      { t: { kk: "Жоғары жалақы", ru: "Высокая зарплата", en: "High salary" }, s: { oilfield: 2, oilrefining: 2, software: 1 } },
      { t: { kk: "Тұрақтылық — маман әрқашан керек", ru: "Стабильность — специалист нужен всегда", en: "Stability — always in demand" }, s: { accounting: 2, power: 1, auto: 1, electromech: 1 } },
      { t: { kk: "Мансаптық тез өсу", ru: "Быстрый карьерный рост", en: "Fast career growth" }, s: { software: 2, automation: 1 } },
      { t: { kk: "Өз ісімді ашу мүмкіндігі", ru: "Возможность открыть своё дело", en: "Chance to start my own business" }, s: { auto: 2, construction: 2 } },
      { t: { kk: "Шетелде жұмыс істеу мүмкіндігі", ru: "Возможность работать за рубежом", en: "Chance to work abroad" }, s: { translation: 2, software: 1 } }
    ]
  },
  {
    dim: "paid",
    q: { kk: "Колледжді бітірген соң не істегің келеді?", ru: "Что ты хочешь делать после колледжа?", en: "What do you want to do after college?" },
    a: [
      { t: { kk: "Бірден жұмысқа шығамын", ru: "Сразу пойду работать", en: "Start working right away" }, s: { auto: 1, construction: 1, power: 1, machine: 1, oilfield: 1 } },
      { t: { kk: "Университетте оқуымды жалғастырамын", ru: "Продолжу учёбу в университете", en: "Continue at university" }, s: { software: 1, automation: 1, accounting: 1, lab: 1, translation: 1 } },
      { t: { kk: "Онлайн / фриланс табыс табамын", ru: "Буду зарабатывать онлайн / фрилансом", en: "Earn online / freelance" }, s: { software: 2, translation: 2 } },
      { t: { kk: "Ірі өндірістік компанияда мансап құрамын", ru: "Построю карьеру в крупной промышленной компании", en: "Build a career at a big industrial company" }, s: { oilrefining: 2, oilfield: 1, electromech: 1, automation: 1 } }
    ]
  },
  {
    dim: "paid",
    q: { kk: "Қай жұмыс орнын таңдар едің?", ru: "Какое место работы ты бы выбрал?", en: "Which employer would you choose?" },
    a: [
      { t: { kk: "Мемлекеттік мекеме", ru: "Государственное учреждение", en: "A government agency" }, s: { accounting: 2, lab: 1, translation: 1 } },
      { t: { kk: "Халықаралық компания", ru: "Международная компания", en: "An international company" }, s: { translation: 2, oilfield: 1, oilrefining: 1 } },
      { t: { kk: "IT-компания немесе стартап", ru: "IT-компания или стартап", en: "An IT company or start-up" }, s: { software: 3 } },
      { t: { kk: "Өнеркәсіп зауыты", ru: "Промышленный завод", en: "An industrial plant" }, s: { electromech: 2, automation: 2, machine: 2 } },
      { t: { kk: "Құрылыс компаниясы", ru: "Строительная компания", en: "A construction company" }, s: { construction: 3 } },
      { t: { kk: "Энергетикалық компания", ru: "Энергетическая компания", en: "An energy company" }, s: { power: 3 } },
      { t: { kk: "Автосалон немесе автосервис", ru: "Автосалон или автосервис", en: "A car dealership or service centre" }, s: { auto: 3 } }
    ]
  },
  {
    dim: "paid",
    q: { kk: "Жұмыста қандай киіммен жүргің келеді?", ru: "В какой одежде ты хотел бы ходить на работе?", en: "What would you like to wear at work?" },
    a: [
      { t: { kk: "Кеңсе киімі", ru: "Офисный стиль", en: "Office clothes" }, s: { accounting: 2, translation: 2 } },
      { t: { kk: "Ыңғайлы киім және ноутбук", ru: "Удобная одежда и ноутбук", en: "Casual clothes and a laptop" }, s: { software: 3 } },
      { t: { kk: "Ақ халат", ru: "Белый халат", en: "A lab coat" }, s: { lab: 3 } },
      { t: { kk: "Арнайы киім мен каска", ru: "Спецовка и каска", en: "Workwear and a hard hat" }, s: { oilfield: 2, construction: 2, oilrefining: 1, power: 1 } },
      { t: { kk: "Комбинезон, шеберхана", ru: "Комбинезон, мастерская", en: "Overalls in a workshop" }, s: { auto: 2, machine: 2, electromech: 1 } }
    ]
  }
];
