/* =========================================================
   1) FIREBASE БАПТАУЛАРЫ
   Firebase Console → Project settings → General → Your apps → Web app
   → "firebaseConfig" объектісін осында көшіріп қойыңыз.
   apiKey бос тұрса, сайт ДЕМО режимде жұмыс істейді
   (деректер тек осы браузерде сақталады).
   ========================================================= */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCSJT2Go1ZrbtUEeZUhUKHEzWBgR9HN-dc",
  authDomain: "proforientasia.firebaseapp.com",
  projectId: "proforientasia",
  storageBucket: "proforientasia.firebasestorage.app",
  messagingSenderId: "525995223890",
  appId: "1:525995223890:web:e38b273ef94104b858688b",
  measurementId: "G-4HC312MJ3F"
};

/* Деректер сақталатын Firestore коллекциясы */
const FIRESTORE_COLLECTION = "applicants";

/* =========================================================
   2) КОЛЛЕДЖ БАЙЛАНЫСТАРЫ (бос қалса — сайтта көрсетілмейді)
   ========================================================= */
const CONTACTS = {
  phone: "+7 (771) 149 12 02",      // Қабылдау комиссиясы
  trustPhone: "+7 (7132) 578 491",  // Сенім телефоны
  email: "info@apk-edu.kz",
  whatsapp: "",                      // мысалы: "77711491202" (тек сандар)
  instagram: "",                     // мысалы: "aktobe_polytech"
  website: "https://ahpc.edu.kz/",
  address: {
    kk: "Ақтөбе қ., Астана ауданы, Рысқұлов көшесі, 267",
    ru: "г. Актобе, район Астана, ул. Рыскулова, 267",
    en: "267 Ryskulov St, Astana District, Aktobe"
  }
};
