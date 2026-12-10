# Кәсіби бағдар сайты — Ақтөбе Жоғары политехникалық колледжі

## Файлдар
| Файл | Не үшін |
|---|---|
| `index.html` | Оқушыларға арналған сайт (тест, мамандықтар, байланыс) |
| `js/data.js` | **12 мамандық, 27 біліктілік, 12 сұрақ** (3 тілде) — мазмұнды осы жерден өзгертесіз |
| `js/i18n.js` | Интерфейс мәтіндері (ҚАЗ / РУС / ENG) |
| `js/config.js` | **Firebase баптауы** және колледж байланыстары |
| `css/styles.css` | Дизайн. Түстер файлдың басында (`--navy`, `--gold`) |
| `firestore.rules` | Деректер қауіпсіздігі ережелері |

## Тексеріп көру
`index.html` файлын екі рет басып, браузерде ашыңыз. Firebase қосылмаса сайт ДЕМО режимде жұмыс істейді,
деректер тек осы браузерде сақталады.

## Firebase қосу (≈10 минут)
1. https://console.firebase.google.com → **Add project** → атауы, мысалы `aktobe-polytech-po`.
2. **Build → Firestore Database → Create database** → аймақ `europe-west` (немесе кез келген) → *Production mode*.
3. **Firestore → Rules** қойындысы → `firestore.rules` файлының мазмұнын көшіріп қойыңыз → **Publish**.
4. **Project settings (⚙) → General → Your apps → `</>` Web** → тіркеу →
   шыққан `firebaseConfig` мәндерін `js/config.js` файлына көшіріңіз.

## Деректерді қайдан көремін?
Firebase Console → **Firestore Database → Data → `applicants`**.
Әр оқушы — бір құжат: `name`, `phone`, `school`, `createdAt` (тест алдында сақталады),
ал тестті аяқтаса — `top` (ең сәйкес 3 мамандық), `scores`, `finishedAt` қосылады.
`top` жоқ жазба — оқушы тестті аяқтамаған.

## Интернетке шығару (Firebase Hosting, тегін)
```bash
npm install -g firebase-tools
firebase login
cd <жоба папкасы>
firebase use --add          # жобаңызды таңдаңыз
firebase deploy             # сайт + Firestore ережелері
```
Сайт `https://<жоба-id>.web.app` мекенжайында ашылады. Осы сілтемеден QR-код жасап, мектептерге таратуға болады.

## Сұрақтарды өзгерту
`js/data.js` → `QUESTIONS`. Әр жауапта `s: { software: 3, auto: 1 }` — қай мамандыққа неше ұпай.
Мамандық идентификаторлары: translation, accounting, software, lab, oilrefining, power,
electromech, automation, machine, auto, oilfield, construction.
