/* Motore del gioco: navigazione tra le scene, controllo delle risposte,
   stelle, monete, capitoli, negozio di skin, lingue e salvataggio. */
(function () {
  "use strict";

  const DATA = window.GAME_DATA;
  const I18N = window.I18N;
  const SAVE_KEY = "dptb-save-v1";
  const LANGS = ["it", "en", "es"];

  const form = document.querySelector(".game");
  const $ = (id) => document.getElementById(id);

  /* ---------- Salvataggio ---------- */

  function defaultState() {
    const browser = (navigator.language || "en").slice(0, 2);
    return {
      lang: LANGS.includes(browser) ? browser : "en",
      coins: 0,
      levels: {},      // { "01": { stars: 3 } }
      rewards: {},     // { c1: true } capitoli di cui è già stato dato il premio
      owned: ["red"],
      skin: "red",
    };
  }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
      return saved ? Object.assign(defaultState(), saved) : defaultState();
    } catch (e) {
      return defaultState();
    }
  }

  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* storage non disponibile */ }
  }

  let state = load();
  let scene = "home";
  let mistakes = 0;
  let pendingNext = null;
  let closeToMap = false; // true se il riepilogo viene chiuso senza scegliere (es. Esc)

  /* ---------- Lingue ---------- */

  function t(key, vars) {
    let text = (I18N[state.lang] && I18N[state.lang][key]) ?? I18N.es[key] ?? key;
    if (vars) for (const k in vars) text = text.replaceAll("{" + k + "}", vars[k]);
    return text;
  }

  function applyLang() {
    document.documentElement.lang = state.lang;
    document.title = t("ui.docTitle");
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    document.querySelectorAll("[data-i18n-title]").forEach((el) => el.setAttribute("title", t(el.dataset.i18nTitle)));
    $("lang-select").value = state.lang;
    render();
  }

  /* ---------- Capitoli e livelli ---------- */

  const playable = () => DATA.chapters.filter((c) => !c.comingSoon);
  const chapterOf = (id) => DATA.chapters.find((c) => c.levels.includes(id));
  const chapterNumber = (ch) => DATA.chapters.indexOf(ch) + 1;
  const isDone = (id) => Boolean(state.levels[id]);
  const chapterDone = (ch) => ch.levels.length > 0 && ch.levels.every(isDone);
  const isLevel = (id) => Boolean(DATA.levels[id]);

  function chapterUnlocked(ch) {
    if (ch.comingSoon) return false;
    const i = DATA.chapters.indexOf(ch);
    return i === 0 || chapterDone(DATA.chapters[i - 1]);
  }

  function nextLevelAfter(id) {
    const order = playable().flatMap((c) => c.levels);
    const next = order[order.indexOf(id) + 1];
    return next && chapterUnlocked(chapterOf(next)) ? next : null;
  }

  function section(id) {
    return form.querySelector(`[data-level="${id}"]`);
  }

  function levelStatus(id) {
    const { answers, groups } = DATA.levels[id];
    const sec = section(id);
    const allAnswered = groups.every((g) => sec.querySelector(`[name="${g}"]:checked`));
    const correct = answers.every((a) => $(a) && $(a).checked);
    return { allAnswered, correct };
  }

  function resetInputs(id) {
    const sec = section(id);
    if (!sec) return;
    sec.querySelectorAll("input").forEach((i) => { i.checked = false; });
    sec.querySelectorAll("input[data-prop]").forEach((i) => {
      const el = previewTarget(sec, i);
      if (el) el.style.removeProperty(i.dataset.prop);
    });
    sec.classList.remove("is-answered", "is-solved");
  }

  /* ---------- Anteprima dal vivo ----------
     Un'opzione con data-prop e data-val applica quella proprietà CSS
     all'elemento indicato da data-target (di default .flex-demo). */

  function previewTarget(sec, input) {
    return sec.querySelector(input.dataset.target || ".flex-demo");
  }

  function applyPreview(sec, input) {
    sec.querySelectorAll(`input[name="${input.name}"][data-prop]`).forEach((i) => {
      const el = previewTarget(sec, i);
      if (el) el.style.removeProperty(i.dataset.prop);
    });
    if (input.dataset.prop && input.checked) {
      const el = previewTarget(sec, input);
      if (el) el.style.setProperty(input.dataset.prop, input.dataset.val);
    }
  }

  /* ---------- Navigazione ---------- */

  function go(target) {
    scene = target;
    form.dataset.scene = target;
    if (isLevel(target)) {
      resetInputs(target);
      mistakes = 0;
    }
    render();
    window.scrollTo({ top: 0 });
    const heading = section(target) && section(target).querySelector("h1");
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }

  form.addEventListener("submit", (e) => e.preventDefault());

  form.addEventListener("change", (e) => {
    const input = e.target;
    if (input.id === "lang-select") {
      state.lang = input.value; save(); applyLang();
      return;
    }
    const sec = input.closest("[data-level]");
    if (!sec) return;
    const id = sec.dataset.level;

    // Il bottone rosso di una scena è un radio con classe "advance".
    if (input.classList.contains("advance")) {
      input.checked = false;
      if (id === "home") go(Object.keys(state.levels).length ? "map" : "01");
      else if (isLevel(id) && levelStatus(id).correct) completeLevel(id);
      return;
    }

    if (isLevel(id)) {
      applyPreview(sec, input);
      const { allAnswered, correct } = levelStatus(id);
      if (allAnswered && !correct) mistakes++;
      // Stato del feedback per i livelli che non hanno regole :has() dedicate.
      sec.classList.toggle("is-answered", allAnswered && !correct);
      sec.classList.toggle("is-solved", correct);
    }
  });

  document.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) {
      if (nav.closest("dialog")) { pendingNext = null; closeToMap = false; $("result-dialog").close(); }
      go(nav.dataset.nav);
      return;
    }
    const play = e.target.closest("[data-play]");
    if (play && !play.disabled) { go(play.dataset.play); return; }

    const skinBtn = e.target.closest("[data-skin-action]");
    if (skinBtn && !skinBtn.disabled) skinAction(skinBtn.dataset.skinAction);

    if (e.target.closest("#reset-progress") && window.confirm(t("ui.resetConfirm"))) {
      const lang = state.lang;
      state = defaultState(); state.lang = lang; save(); applyLang(); go("home");
    }
  });

  /* ---------- Completamento livello ---------- */

  function completeLevel(id) {
    const stars = mistakes === 0 ? 3 : mistakes === 1 ? 2 : 1;
    const previous = state.levels[id] ? state.levels[id].stars : 0;
    const gained = Math.max(0, stars - previous) * DATA.COINS_PER_STAR;
    state.levels[id] = { stars: Math.max(stars, previous) };
    state.coins += gained;

    // Premio di fine capitolo, una sola volta.
    const ch = chapterOf(id);
    let chapterMsg = "";
    if (chapterDone(ch) && !state.rewards[ch.id]) {
      state.rewards[ch.id] = true;
      state.coins += DATA.CHAPTER_BONUS;
      if (ch.reward && !state.owned.includes(ch.reward)) state.owned.push(ch.reward);
      chapterMsg = t("result.chapter", { n: DATA.CHAPTER_BONUS, skin: t("skin." + ch.reward) });
    }
    save();
    render();
    bumpCoins(gained > 0 || chapterMsg);

    const next = nextLevelAfter(id);
    const allDone = playable().every(chapterDone);
    pendingNext = next || (allDone ? "out" : null);

    $("result-eyebrow").textContent = t("result.eyebrow", { id: levelCode(id) });
    $("result-title").textContent = t("result.t" + stars);
    $("result-stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
    $("result-coins").textContent = gained ? t("result.coins", { n: gained }) : t("result.noCoins");
    $("result-extra").textContent = chapterMsg || (mistakes ? t("result.mistakes", { n: mistakes }) : t("result.clean"));
    $("result-dialog").classList.toggle("chapter-clear", Boolean(chapterMsg));
    const nextBtn = $("result-next");
    nextBtn.hidden = !pendingNext;
    nextBtn.textContent = pendingNext === "out" ? t("result.finish") : t("result.next");
    closeToMap = true;
    $("result-dialog").showModal();
    nextBtn.hidden ? $("result-dialog").querySelector("[data-nav]").focus() : nextBtn.focus();
  }

  $("result-next").addEventListener("click", () => {
    const target = pendingNext;
    pendingNext = null;
    closeToMap = false;
    $("result-dialog").close();
    if (target) go(target);
  });

  // Chiudendo il riepilogo (es. con Esc) si torna alla mappa.
  // L'evento "close" arriva in modo asincrono, quindi si usa il flag closeToMap.
  $("result-dialog").addEventListener("close", () => {
    if (closeToMap && isLevel(scene)) go("map");
    closeToMap = false;
  });

  function bumpCoins(yes) {
    if (!yes) return;
    const pill = document.querySelector(".coin-pill");
    pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump");
  }

  /* ---------- Negozio ---------- */

  function skinAction(id) {
    const skin = DATA.skins.find((s) => s.id === id);
    if (state.owned.includes(id)) {
      state.skin = id;
    } else if (skin.price != null && state.coins >= skin.price) {
      state.coins -= skin.price;
      state.owned.push(id);
      state.skin = id;
    } else return;
    save(); render();
  }

  /* ---------- Rendering ---------- */

  function levelCode(id) {
    const ch = chapterOf(id);
    return chapterNumber(ch) + "-" + (ch.levels.indexOf(id) + 1);
  }

  const buttonModel = '<span class="big-button" aria-hidden="true"><span class="button-model"><i class="plinth"></i><i class="barrel"></i><i class="cap"></i></span></span>';
  const starText = (n) => "★".repeat(n) + "☆".repeat(3 - n);

  function renderMap() {
    $("chapter-list").innerHTML = DATA.chapters.map((ch, i) => {
      const n = i + 1;
      const unlocked = chapterUnlocked(ch);
      const done = ch.levels.filter(isDone).length;
      const cls = ch.comingSoon ? "soon" : unlocked ? (chapterDone(ch) ? "done" : "open") : "locked";
      let status;
      if (ch.comingSoon) status = t("ui.comingSoon");
      else if (!unlocked) status = t("map.locked", { n: n - 1 });
      else status = done + " / " + ch.levels.length;

      const levels = ch.comingSoon
        ? `<p class="chapter-soon">${t("map.soon")}</p>`
        : `<ol class="level-tiles">${ch.levels.map((id, j) => {
            const stars = state.levels[id] ? state.levels[id].stars : 0;
            return `<li><button type="button" class="level-tile${stars ? " cleared" : ""}" data-play="${id}" ${unlocked ? "" : "disabled"}>
              <span class="tile-num">${n}-${j + 1}</span>
              <span class="tile-name">${t("lvl." + id)}</span>
              <span class="tile-stars" aria-label="${stars} / 3">${starText(stars)}</span>
            </button></li>`;
          }).join("")}</ol>`;

      const reward = ch.reward
        ? `<p class="chapter-reward">${t(state.rewards[ch.id] ? "map.rewardDone" : "map.reward", { skin: t("skin." + ch.reward) })}</p>`
        : "";

      return `<article class="chapter-card ${cls}" style="--chapter:${n}">
        <header>
          <p class="chapter-kicker">${t("ui.chapter")} ${n}</p>
          <h2>${t("ch." + ch.id + ".name")}</h2>
          <p class="chapter-desc">${t("ch." + ch.id + ".desc")}</p>
          <p class="chapter-status">${status}</p>
        </header>
        ${levels}
        ${reward}
      </article>`;
    }).join("") + `<p class="map-footer"><button type="button" class="pill ghost" id="reset-progress">${t("ui.reset")}</button></p>`;
  }

  function renderShop() {
    $("skin-grid").innerHTML = DATA.skins.map((s) => {
      const owned = state.owned.includes(s.id);
      let action;
      if (state.skin === s.id) action = `<button type="button" class="pill" disabled>${t("shop.equipped")}</button>`;
      else if (owned) action = `<button type="button" class="pill primary" data-skin-action="${s.id}">${t("shop.equip")}</button>`;
      else if (s.reward) action = `<button type="button" class="pill" disabled>${t("shop.reward", { n: s.reward.slice(1) })}</button>`;
      else if (state.coins >= s.price) action = `<button type="button" class="pill primary" data-skin-action="${s.id}">${t("shop.buy", { price: s.price })}</button>`;
      else action = `<button type="button" class="pill" disabled>${t("shop.missing", { n: s.price - state.coins })}</button>`;
      return `<article class="skin-card${state.skin === s.id ? " equipped" : ""}${owned ? "" : " not-owned"}" data-skin="${s.id}">
        <div class="skin-preview">${buttonModel}</div>
        <h2>${t("skin." + s.id)}</h2>
        ${action}
      </article>`;
    }).join("");
  }

  function renderHud() {
    $("coin-count").textContent = state.coins;
    form.dataset.skin = state.skin;

    const counter = $("level-counter");
    const track = $("progress-track");
    const name = $("chapter-name");
    if (isLevel(scene)) {
      const ch = chapterOf(scene);
      counter.innerHTML = `${t("ui.level")} <b>${levelCode(scene)}</b>`;
      name.textContent = t("ch." + ch.id + ".name") + " · " + t("lvl." + scene);
      track.style.setProperty("--segments", ch.levels.length);
      track.innerHTML = ch.levels.map((id) =>
        `<i class="${id === scene ? "current" : ""}${isDone(id) ? " filled" : ""}"></i>`).join("");
    } else {
      const total = playable().flatMap((c) => c.levels);
      counter.innerHTML = "";
      name.textContent = scene === "map" ? t("ui.map") : scene === "shop" ? t("ui.shop") : "";
      track.style.setProperty("--segments", total.length);
      track.innerHTML = total.map((id) => `<i class="${isDone(id) ? "filled" : ""}"></i>`).join("");
    }
    counter.hidden = !counter.innerHTML;
    document.querySelectorAll(".tool[data-nav]").forEach((b) => b.classList.toggle("active", b.dataset.nav === scene));
  }

  function render() {
    renderHud();
    if (scene === "map") renderMap();
    if (scene === "shop") renderShop();
  }

  /* ---------- Avvio ---------- */
  applyLang();
  go("home");
})();
