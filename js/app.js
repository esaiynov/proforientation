/* Профориентация сайтының негізгі логикасы */
(function () {
  "use strict";

  /* ---------- Тіл ---------- */
  let lang = "kk";
  try { lang = localStorage.getItem("po_lang") || "kk"; } catch (e) {}
  if (!UI[lang]) lang = "kk";

  const t = (key) => (UI[lang] && UI[lang][key]) || UI.kk[key] || key;
  const tr = (obj) => (obj && (obj[lang] || obj.kk)) || "";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Firebase ---------- */
  let db = null;
  try {
    if (FIREBASE_CONFIG.apiKey && window.firebase) {
      firebase.initializeApp(FIREBASE_CONFIG);
      db = firebase.firestore();
    } else {
      console.warn("[Профориентация] Firebase бапталмаған — ДЕМО режим (деректер localStorage-ке жазылады).");
    }
  } catch (e) { console.error(e); }

  /* ---------- Күй ---------- */
  const state = { step: 0, answers: new Array(QUESTIONS.length).fill(null), result: null, person: null, docRef: null, demoIdx: null, intro: false, resume: null };

  /* ---------- Прогресті сақтау (бет жабылса, жалғастыру үшін) ---------- */
  const PROGRESS_KEY = "po_progress";
  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify({
        v: QUESTIONS.length, person: state.person, docId: state.docRef ? state.docRef.id : null,
        demoIdx: state.demoIdx, step: state.step, answers: state.answers, ts: Date.now()
      }));
    } catch (e) {}
  }
  function clearProgress() { try { localStorage.removeItem(PROGRESS_KEY); } catch (e) {} state.resume = null; }
  function loadProgress() {
    try {
      const p = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "null");
      if (!p || p.v !== QUESTIONS.length || !p.person || Date.now() - p.ts > 3 * 86400000) return null;
      if (!p.answers.some((a) => a !== null)) return null;
      return p;
    } catch (e) { return null; }
  }

  /* ---------- Экрандар ---------- */
  function show(id) {
    $$(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
    document.body.dataset.screen = id;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- Статикалық мәтіндер ---------- */
  function applyStatic() {
    document.documentElement.lang = lang === "kk" ? "kk" : lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$("[data-i18n]").forEach((el) => { el.textContent = el.textContent.replace("{n}", QUESTIONS.length); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$(".lang-menu button").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("active", on); b.setAttribute("aria-selected", on);
    });
    $(".lang-cur").textContent = { kk: "ҚАЗ", ru: "РУС", en: "ENG" }[lang];
    document.title = (lang === "kk" ? "Кәсіби бағдар" : lang === "ru" ? "Профориентация" : "Career guidance") + " · " + t("collegeName");

    const qualCount = SPECIALTIES.reduce((n, s) => n + s.quals.length, 0);
    $("#stat-specs").textContent = SPECIALTIES.length;
    $("#stat-quals").textContent = qualCount;
    $("#stat-q").textContent = QUESTIONS.length;

    renderSpecs();
    renderContacts();
    updateStartLabels();
    if (document.body.dataset.screen === "screen-quiz") renderQuestion();
    if (document.body.dataset.screen === "screen-result") renderResult();
  }

  function toggleLang(open) {
    const dd = $(".lang-dd");
    dd.classList.toggle("open", open);
    $(".lang-toggle").setAttribute("aria-expanded", open);
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleLang(false); });

  function updateStartLabels() {
    const p = state.resume;
    $$(".hero-actions [data-action=start] span, .nav [data-action=start]").forEach((el) => {
      if (el.closest(".nav")) return;
      el.textContent = p ? `${t("resume")} (${p.answers.filter((a) => a !== null).length}/${QUESTIONS.length})` : t("start");
    });
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem("po_lang", l); } catch (e) {}
    applyStatic();
  }

  /* ---------- Біліктілік тізімі ---------- */
  function qualsHTML(spec) {
    return '<ul class="quals">' + spec.quals.map((q) =>
      `<li><span class="q-dot" aria-hidden="true">✓</span>
        <span class="q-name">${esc(tr(q))}<small>${esc(q.code)}</small></span></li>`
    ).join("") + "</ul>";
  }

  /* ---------- Мамандықтар картасы ---------- */
  function renderSpecs() {
    $("#specs-grid").innerHTML = SPECIALTIES.map((s) => `
      <details class="spec-card" id="spec-${s.id}">
        <summary>
          <span class="spec-icon">${s.icon}</span>
          <span class="spec-head">
            <span class="spec-code">${s.code}</span>
            <span class="spec-name">${esc(tr(s.name))}</span>
          </span>
          <span class="chev" aria-hidden="true"></span>
        </summary>
        <div class="spec-body">
          <p>${esc(tr(s.desc))}</p>
          ${qualsHTML(s)}
        </div>
      </details>`).join("");
  }

  function renderContacts() {
    const c = CONTACTS, items = [];
    const row = (icon, label, value) => `<li><span class="c-ico">${icon}</span><span><small>${esc(label)}</small>${value}</span></li>`;
    const tel = (n) => `<a href="tel:${esc(n.replace(/[^\d+]/g, ""))}">${esc(n)}</a>`;
    items.push(row("📍", t("cAddress"), esc(tr(c.address))));
    if (c.phone) items.push(row("📞", t("cAdmission"), tel(c.phone)));
    if (c.trustPhone) items.push(row("☎️", t("cTrust"), tel(c.trustPhone)));
    if (c.email) items.push(row("✉️", "E-mail", `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`));
    if (c.whatsapp) items.push(row("💬", "WhatsApp", `<a href="https://wa.me/${esc(c.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>`));
    if (c.instagram) items.push(row("📷", "Instagram", `<a href="https://instagram.com/${esc(c.instagram)}" target="_blank" rel="noopener">@${esc(c.instagram)}</a>`));
    if (c.website) items.push(row("🌐", t("cSite"), `<a href="${esc(c.website)}" target="_blank" rel="noopener">${esc(c.website.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</a>`));
    $("#contacts-list").innerHTML = items.join("");
  }

  /* ---------- Тест ---------- */
  function startFlow() {
    if (state.resume) {                       // үзілген тестті жалғастыру
      const p = state.resume; state.resume = null;
      state.person = p.person; state.demoIdx = p.demoIdx;
      state.docRef = (db && p.docId) ? db.collection(FIRESTORE_COLLECTION).doc(p.docId) : null;
      state.answers = p.answers.slice(); state.step = Math.min(p.step, QUESTIONS.length - 1);
      state.result = null; state.intro = false;
      show("screen-quiz"); renderQuestion(); updateStartLabels();
      return;
    }
    if (!state.person) { show("screen-form"); return; }
    savePerson().then(startQuiz); // қайта өткенде — сол адамға жаңа жазба
  }

  function startQuiz() {
    state.step = 0;
    state.answers.fill(null);
    state.result = null;
    state.intro = true;
    saveProgress();
    show("screen-quiz");
    renderQuestion();
  }

  /* Телефонда жаңа сұрақ әрдайым экранның басынан көрінсін */
  function scrollQuizTop() {
    const top = $("#screen-quiz").getBoundingClientRect().top + window.scrollY - 70;
    if (window.scrollY > top + 5) window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  /* Бөлім басталар алдындағы қысқа экран */
  function renderIntro() {
    const Q = QUESTIONS[state.step], di = DIMS.findIndex((d) => d.id === Q.dim), D = DIMS[di];
    const n = QUESTIONS.filter((q) => q.dim === D.id).length;
    $("#q-card").classList.add("is-intro");
    $("#q-intro").innerHTML = `
      <span class="intro-ico" style="--c:${D.color}">${D.icon}</span>
      <span class="dim-step">${esc(t("block"))} ${di + 1}/${DIMS.length}</span>
      <h2 style="color:${D.color}">${esc(tr(D.name))}</h2>
      <p>${esc(t("secDesc_" + D.id))}</p>
      <div class="intro-meta"><span>📝 ${n} ${esc(t("statQ"))}</span><span>⏱ ~${Math.max(1, Math.round(n * 15 / 60))} ${esc(t("minutes"))}</span></div>
      ${di > 0 ? `<p class="intro-cheer">${esc(t("cheer" + di))}</p>` : ""}
      <button type="button" class="btn btn-primary" data-action="intro-go">${esc(t(di === 0 ? "go" : "continue"))} →</button>`;
    $("#q-counter").textContent = `${t("question")} ${state.step + 1} ${t("of")} ${QUESTIONS.length}`;
    $("#q-progress").style.width = (state.step / QUESTIONS.length * 100) + "%";
    const card = $("#q-card");
    card.classList.remove("anim"); void card.offsetWidth; card.classList.add("anim");
    scrollQuizTop();
  }

  function renderQuestion() {
    if (state.intro) return renderIntro();
    $("#q-card").classList.remove("is-intro");
    const i = state.step, Q = QUESTIONS[i];
    $("#q-counter").textContent = `${t("question")} ${i + 1} ${t("of")} ${QUESTIONS.length}`;
    $("#q-progress").style.width = ((i) / QUESTIONS.length * 100) + "%";
    const di = DIMS.findIndex((d) => d.id === Q.dim), D = DIMS[di];
    $("#q-dim").innerHTML = `<span class="dim-chip" style="--c:${D.color}">${D.icon} ${esc(tr(D.name))}</span>
      <span class="dim-step">${esc(t("block"))} ${di + 1}/${DIMS.length}</span>`;
    $("#q-text").textContent = tr(Q.q);
    $("#q-options").innerHTML = Q.a.map((a, k) =>
      `<button type="button" class="option${state.answers[i] === k ? " selected" : ""}" data-k="${k}">
         <span class="opt-letter">${String.fromCharCode(65 + k)}</span><span>${esc(tr(a.t))}</span>
       </button>`).join("");
    $("#q-back").disabled = i === 0;
    $("#q-next").disabled = state.answers[i] === null;
    const card = $("#q-card");
    card.classList.remove("anim"); void card.offsetWidth; card.classList.add("anim");
    scrollQuizTop();
  }

  function choose(k) {
    if (state.intro) return;
    state.answers[state.step] = k;
    saveProgress();
    $$("#q-options .option").forEach((b) => b.classList.toggle("selected", +b.dataset.k === k));
    $("#q-next").disabled = false;
    setTimeout(next, 280);
  }

  function next() {
    if (state.answers[state.step] === null) return;
    if (state.step < QUESTIONS.length - 1) {
      state.step++;
      state.intro = QUESTIONS[state.step].dim !== QUESTIONS[state.step - 1].dim;
      saveProgress();
      renderQuestion();
    }
    else { $("#q-progress").style.width = "100%"; computeResult(); finish(); }
  }
  function back() {
    if (state.intro) { state.intro = false; if (state.step > 0) state.step--; renderQuestion(); return; }
    if (state.step > 0) { state.step--; renderQuestion(); }
  }

  /* ---------- Есептеу ---------- */
  /* Әр мамандық бойынша 4 бағыттың әрқайсысы жеке есептеледі.
     Жалпы сәйкестік = орташа мән (70%) + ең әлсіз шеңбер (30%) —
     яғни 4 шеңбердің бәрі қиылысқан мамандық жоғары шығады. */
  function computeResult() {
    const dims = DIMS.map((d) => d.id);
    const raw = {}, max = {};
    SPECIALTIES.forEach((s) => {
      raw[s.id] = {}; max[s.id] = {};
      dims.forEach((d) => { raw[s.id][d] = 0; max[s.id][d] = 0; });
    });
    QUESTIONS.forEach((Q, i) => {
      SPECIALTIES.forEach((s) => { max[s.id][Q.dim] += Math.max(0, ...Q.a.map((a) => a.s[s.id] || 0)); });
      const a = Q.a[state.answers[i]];
      if (a) Object.entries(a.s).forEach(([id, v]) => { raw[id][Q.dim] += v; });
    });
    const list = SPECIALTIES.map((s) => {
      const dim = {};
      dims.forEach((d) => { dim[d] = max[s.id][d] ? raw[s.id][d] / max[s.id][d] : 0; });
      const vals = dims.map((d) => dim[d]);
      const mean = vals.reduce((x, y) => x + y, 0) / vals.length;
      const overall = 0.7 * mean + 0.3 * Math.min(...vals);
      const dimPct = {};
      dims.forEach((d) => { dimPct[d] = Math.round(Math.sqrt(dim[d]) * 100); });
      return { id: s.id, raw: mean, pct: Math.round(Math.sqrt(overall) * 100), dims: dimPct };
    }).sort((x, y) => y.pct - x.pct || y.raw - x.raw);
    state.result = list;
  }

  /* ---------- Форма ---------- */
  function formatPhone(value) {
    let d = value.replace(/\D/g, "");
    if (d.startsWith("8")) d = "7" + d.slice(1);
    if (!d.startsWith("7")) d = "7" + d;
    if (d.startsWith("78")) d = "7" + d.slice(2); // "+7 (" кейін 8 терсе — артық 8-ді алып тастаймыз
    d = d.slice(0, 11);
    const p = d.slice(1);
    let out = "+7";
    if (p.length) out += " (" + p.slice(0, 3);
    if (p.length >= 3) out += ")";
    if (p.length > 3) out += " " + p.slice(3, 6);
    if (p.length > 6) out += "-" + p.slice(6, 8);
    if (p.length > 8) out += "-" + p.slice(8, 10);
    return out;
  }

  function fieldError(name, msg) {
    const box = $(`[data-err="${name}"]`);
    if (box) box.textContent = msg || "";
    const input = $(`[name="${name}"]`);
    if (input && input.closest(".field")) input.closest(".field").classList.toggle("invalid", !!msg);
  }

  /* Firestore-ға жазу (10 сек күту шегі) */
  const withTimeout = (p) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 10000))]);

  /* 1-қадам: тест алдында аты, телефон, мектеп сақталады */
  async function savePerson() {
    const rec = { name: state.person.name, phone: state.person.phone, school: state.person.school, lang };
    state.docRef = null; state.demoIdx = null;
    try {
      if (db) {
        rec.createdAt = firebase.firestore.FieldValue.serverTimestamp();
        state.docRef = await withTimeout(db.collection(FIRESTORE_COLLECTION).add(rec));
      } else {
        rec.createdAt = new Date().toISOString();
        const arr = JSON.parse(localStorage.getItem("po_demo_records") || "[]");
        state.demoIdx = arr.push(rec) - 1;
        localStorage.setItem("po_demo_records", JSON.stringify(arr));
      }
      return true;
    } catch (err) { console.error(err); return false; }
  }

  /* 2-қадам: тест біткенде нәтиже сол жазбаға қосылады */
  async function saveResult() {
    const top = state.result.slice(0, 3), scores = {};
    state.result.forEach((r) => { scores[r.id] = r.pct; });
    const upd = {
      answers: state.answers.slice(), scores,
      top: top.map((r) => r.id),
      topNames: top.map((r) => SPECIALTIES.find((s) => s.id === r.id).name.kk)
    };
    try {
      if (state.docRef) {
        upd.finishedAt = firebase.firestore.FieldValue.serverTimestamp();
        try {
          await withTimeout(state.docRef.update(upd));
        } catch (e1) {
          // Ескі ережелер (жауаптар ≤ 30) әлі тұрса — жауаптарды бір жолға жинап жібереміз
          console.warn("retry with compact answers", e1);
          upd.answers = [state.answers.join("")];
          await withTimeout(state.docRef.update(upd));
        }
      } else if (state.demoIdx !== null) {
        const arr = JSON.parse(localStorage.getItem("po_demo_records") || "[]");
        Object.assign(arr[state.demoIdx], upd, { finishedAt: new Date().toISOString() });
        localStorage.setItem("po_demo_records", JSON.stringify(arr));
      }
    } catch (err) { console.error(err); }
  }

  async function finish() {
    clearProgress();
    renderResult();
    show("screen-result");
    saveResult();
  }

  async function submitForm(e) {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim().replace(/\s+/g, " ");
    const digits = f.phone.value.replace(/\D/g, "");
    const school = f.school.value.trim().replace(/\s+/g, " ");
    const consent = f.consent.checked;

    let ok = true;
    fieldError("name", name.length >= 2 ? "" : (ok = false, t("errName")));
    fieldError("phone", /^7\d{10}$/.test(digits) ? "" : (ok = false, t("errPhone")));
    fieldError("school", school.length >= 2 ? "" : (ok = false, t("errSchool")));
    fieldError("consent", consent ? "" : (ok = false, t("errConsent")));
    if (!ok) return;

    const btn = $("#form-submit");
    btn.disabled = true; btn.textContent = t("saving");
    clearProgress();
    state.person = { name: name.slice(0, 80), phone: "+" + digits, school: school.slice(0, 120) };
    const saved = await savePerson();
    btn.disabled = false; btn.textContent = t("startTest");
    if (!saved) console.warn(t("saveErr"));
    startQuiz();
  }

  /* ---------- Нәтиже ---------- */
  function renderResult() {
    if (!state.result || !state.person) return;
    $("#res-title").textContent = t("resultTitle").replace("{name}", state.person.name.split(" ")[0]);

    const top = state.result.slice(0, 3);
    $("#res-top").innerHTML = top.map((r, idx) => {
      const s = SPECIALTIES.find((x) => x.id === r.id);
      return `
        <article class="res-card${idx === 0 ? " best" : ""}" style="--d:${idx * 120}ms">
          ${idx === 0 ? `<span class="ribbon">★ ${esc(t("bestMatch"))}</span>` : ""}
          <div class="res-head">
            <span class="res-rank">${idx + 1}</span>
            <span class="spec-icon big">${s.icon}</span>
            <div>
              <span class="spec-code">${s.code}</span>
              <h3>${esc(tr(s.name))}</h3>
            </div>
          </div>
          <div class="meter"><span style="width:${r.pct}%"></span></div>
          <div class="meter-label"><b>${r.pct}%</b> ${esc(t("match"))}</div>
          ${dimBars(r)}
          <p>${esc(tr(s.desc))}</p>
          <h4>${esc(t("qualsTitle"))}</h4>
          ${qualsHTML(s)}
        </article>`;
    }).join("");

    renderMain(top[0]);

    $("#res-others").innerHTML = state.result.slice(3).map((r) => {
      const s = SPECIALTIES.find((x) => x.id === r.id);
      return `<li><a href="#spec-${s.id}" data-open="${s.id}"><span>${s.icon} ${esc(tr(s.name))}</span>
        <span class="mini-meter"><i style="width:${r.pct}%"></i></span><b>${r.pct}%</b></a></li>`;
    }).join("");
  }

  function dimBars(r) {
    return '<ul class="dim-bars">' + DIMS.map((d) =>
      `<li style="--c:${d.color}"><span>${d.icon} ${esc(tr(d.name))}</span>
        <i><b style="width:${r.dims[d.id]}%"></b></i><em>${r.dims[d.id]}%</em></li>`).join("") + "</ul>";
  }

  /* Диаграмма: 4 бағыт шеңбері, ортасында — ең сәйкес мамандық */
  function diagramSVG(r) {
    const s = SPECIALTIES.find((x) => x.id === r.id);
    const pos = { love: [200, 120], good: [120, 200], need: [280, 200], paid: [200, 280] };
    const lbl = { love: [200, 40], good: [36, 205], need: [364, 205], paid: [200, 372] };
    const circles = DIMS.map((d) => {
      const [cx, cy] = pos[d.id], op = 0.10 + 0.30 * r.dims[d.id] / 100;
      return `<circle cx="${cx}" cy="${cy}" r="112" fill="${d.color}" fill-opacity="${op.toFixed(2)}" stroke="${d.color}" stroke-width="2"/>`;
    }).join("");
    const labels = DIMS.map((d) => {
      const [x, y] = lbl[d.id];
      const anchor = d.id === "good" ? "start" : d.id === "need" ? "end" : "middle";
      return `<text x="${x}" y="${y}" text-anchor="${anchor}" class="ik-l" fill="${d.color}">${d.icon} ${r.dims[d.id]}%</text>`;
    }).join("");
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${esc(t("resDiagram"))}">
      ${circles}${labels}
      <circle cx="200" cy="200" r="46" fill="#fff" stroke="#091299" stroke-width="3"/>
      <text x="200" y="194" text-anchor="middle" font-size="30">${s.icon}</text>
      <text x="200" y="224" text-anchor="middle" class="ik-c">${r.pct}%</text>
    </svg>`;
  }

  function renderMain(r) {
    const s = SPECIALTIES.find((x) => x.id === r.id);
    const sorted = DIMS.slice().sort((a, b) => r.dims[b.id] - r.dims[a.id]);
    $("#res-main").innerHTML = `
      <div class="ik-svg">${diagramSVG(r)}</div>
      <div class="ik-text">
        <span class="badge">${esc(t("bestDir"))}</span>
        <h2>${s.icon} ${esc(tr(s.name))}</h2>
        <p>${esc(t("resExplain"))}</p>
        ${dimBars(r)}
        <p class="ik-tip"><b>${sorted[0].icon} ${esc(tr(sorted[0].name))}</b> — ${esc(t("strongest"))}.
          <b>${sorted[3].icon} ${esc(tr(sorted[3].name))}</b> — ${esc(t("weakest"))}.</p>
      </div>`;
  }

  /* ---------- Оқиғалар ---------- */
  document.addEventListener("click", (e) => {
    const dd = $(".lang-dd");
    if (e.target.closest(".lang-toggle")) return toggleLang(!dd.classList.contains("open"));
    const langBtn = e.target.closest(".lang-menu button");
    if (langBtn) { toggleLang(false); return setLang(langBtn.dataset.lang); }
    if (!e.target.closest(".lang-dd")) toggleLang(false);
    if (e.target.closest("[data-action=intro-go]")) { state.intro = false; return renderQuestion(); }
    if (e.target.closest("[data-action=start]")) { e.preventDefault(); return startFlow(); }
    if (e.target.closest("[data-action=home]")) { e.preventDefault(); return show("screen-home"); }
    const opt = e.target.closest("#q-options .option");
    if (opt) return choose(+opt.dataset.k);
    const openLink = e.target.closest("[data-open]");
    if (openLink) {
      const d = document.getElementById("spec-" + openLink.dataset.open);
      if (d) d.open = true;
    }
  });
  $("#q-next").addEventListener("click", next);
  $("#q-back").addEventListener("click", back);
  $("#lead-form").addEventListener("submit", submitForm);
  const phone = $("#lead-form [name=phone]");
  phone.addEventListener("focus", () => { if (!phone.value) phone.value = "+7 ("; });
  phone.addEventListener("input", () => { phone.value = formatPhone(phone.value); });
  $$("#lead-form input").forEach((el) => el.addEventListener("input", () => fieldError(el.name, "")));
  document.addEventListener("keydown", (e) => {
    if (document.body.dataset.screen !== "screen-quiz") return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= QUESTIONS[state.step].a.length) choose(n - 1);
    if (e.key === "Enter") { if (state.intro) { state.intro = false; renderQuestion(); } else next(); }
    if (e.key === "Backspace") back();
  });

  document.body.dataset.screen = "screen-home";
  state.resume = loadProgress();
  applyStatic();
})();
