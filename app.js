/* STUDIO·IA — logique du site (contenu dans data.js, textes/langues dans i18n.js) */
/* Où sont les données modifiées par Zahra ?
   - sur claude.ai : dans la page (<script id="site-data">)
   - sur GitHub Pages : dans content/site.json (modifié avec Pages CMS) */
/* VIDÉO D’ACCUEIL : lancée tout de suite, sans attendre content/site.json (elle vient de data.js)
   → sur une connexion lente, l’accueil s’affiche ~5 s plus tôt. Un fichier ou une liste jouée à la suite, en boucle, avec fondu. */
const isPhone = matchMedia("(max-width: 700px)").matches;
(function startHero() {
  const bg = document.getElementById("heroBg");
  if (!bg || typeof SITE === "undefined") return;
  const phoneClips = isPhone && SITE.heroVideoMobile && SITE.heroVideoMobile.length;
  const pick = phoneClips ? SITE.heroVideoMobile : SITE.heroVideo;
  // économiseur de données / réseau 2G : pas de vidéo, seulement l'image (poster)
  const conn = navigator.connection || {};
  const lowData = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || "");
  const clips = [].concat(pick || []).filter(Boolean).slice(0, lowData ? 1 : 9);
  if (clips.length) {
    bg.classList.add("has-video");
    bg.insertAdjacentHTML("beforeend", '<div class="hero-film"></div>');
    // téléphones (iPhone surtout) : il faut les ATTRIBUTS muted + playsinline, sinon la vidéo reste noire
    const posters = [].concat((phoneClips ? SITE.heroPosterMobile : SITE.heroPoster) || []);
    const players = [0, 1].map((k) => {
      const v = document.createElement("video");
      v.muted = true; v.defaultMuted = true; v.playsInline = true; v.autoplay = true;
      v.preload = k === 0 ? "auto" : "none"; // le 2e clip ne se télécharge qu'une fois le 1er en route
      ["muted", "playsinline", "webkit-playsinline", "autoplay"].forEach((a) => v.setAttribute(a, ""));
      bg.appendChild(v);
      return v;
    });
    const setClip = (v, i) => { if (posters[i]) v.poster = posters[i]; if (!lowData) v.src = clips[i]; };
    // si le navigateur bloque la lecture automatique : on relance au premier toucher de l'écran
    const kick = () => { players.forEach((p) => p.classList.contains("on") && p.play().catch(() => {})); };
    ["touchstart", "click", "scroll"].forEach((ev) => addEventListener(ev, kick, { once: true, passive: true }));
    let idx = 0, cur = 0;
    const show = (v) => { players.forEach((p) => p.classList.toggle("on", p === v)); };
    setClip(players[0], 0);
    players[0].play().catch(() => {});
    show(players[0]);
    // l'image d'accueil (CSS) s'efface quand la vidéo joue vraiment
    players[0].addEventListener("playing", () => bg.classList.add("vid-on"), { once: true });
    if (clips.length === 1) players[0].loop = true;
    else {
      // 2e clip : préparé seulement quand le 1er joue déjà (la page s'affiche d'abord)
      players[0].addEventListener("playing", () => setTimeout(() => { if (!players[1].getAttribute("src")) { setClip(players[1], 1); players[1].preload = "auto"; players[1].load(); } }, 1200), { once: true });
      players.forEach((p) => p.addEventListener("ended", () => {
        if (p !== players[cur]) return;
        idx = (idx + 1) % clips.length;
        const next = players[1 - cur];
        next.currentTime = 0;
        next.play().catch(() => {});
        show(next);
        cur = 1 - cur;
        // même clip qu'avant (cas de 2 clips) : on ne le recharge pas → pas de nouveau téléchargement à chaque boucle
        setTimeout(() => { const k = (idx + 1) % clips.length; if (p.getAttribute("src") !== clips[k]) { setClip(p, k); p.load(); } }, 900);
      }));
    }
  }
})();

(function loadSiteData() {
  let embedded = null;
  try { const el = document.getElementById("site-data"); embedded = el ? JSON.parse(el.textContent || "null") : null; } catch (_) {}
  if (embedded) return startSite(embedded);
  // connexion faible (téléphone) : on réessaie une fois ; au pire, data.js (tenu à jour avec site.json) prend le relais
  let started = false;
  const go = (j) => { if (started) return; started = true; startSite(j && j.models ? j : null); };
  const get = (cache) => fetch("content/site.json", { cache }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
  get("no-cache")
    .catch(() => new Promise((ok) => setTimeout(ok, 1500)).then(() => get("reload")))
    .then(go, () => go(null));
  setTimeout(() => go(null), 10000);
})();

function startSite(savedData) {
  const $ = (s, r = document) => r.querySelector(s);
  const hueOf = (str) => [...str].reduce((a, c) => a + c.charCodeAt(0) * 7, 0) % 360;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  /* ---------- données enregistrées (admin) ----------
     data.js = valeurs de départ ; savedData = ce que Zahra a modifié */
  (function applySiteData() {
    const saved = savedData;
    const full = saved || {
      site: { whatsapp: SITE.whatsapp, email: SITE.email, currency: SITE.currency, owner: SITE.owner || "", social: { ...(SITE.social || {}) } },
      packs: PACKS.map((p) => ({ id: p.id, name: p.name, price: p.price })),
      models: MODELS, locations: LOCATIONS, portfolio: PORTFOLIO, portfolioView: "all",
    };
    window.SITE_FULL = JSON.parse(JSON.stringify(full));
    const visible = (arr) => (arr || []).filter((x) => !x.hidden);
    if (!saved) { [MODELS, LOCATIONS, PORTFOLIO].forEach((arr) => arr.splice(0, arr.length, ...visible(arr))); return; }
    Object.assign(SITE, saved.site || {});
    (saved.packs || []).forEach((sp) => { const p = PACKS.find((x) => x.id === sp.id); if (p) p.price = sp.price || "—"; });
    MODELS.splice(0, MODELS.length, ...visible(saved.models));
    LOCATIONS.splice(0, LOCATIONS.length, ...visible(saved.locations));
    PORTFOLIO.splice(0, PORTFOLIO.length, ...visible(saved.portfolio));
  })();
  const PORT_VIEW = (window.SITE_FULL && window.SITE_FULL.portfolioView) || "all";

  const state = { cat: "femmes", size: "all", locType: "tous", models: new Set(), loc: null, customLoc: "", format: null, pack: null, port: "all" };
  let firstRender = true;

  /* media: planche 3D (sheet) / image / vidéo si dispo, sinon placeholder */
  function media(item, label) {
    if (item.sheet) {
      const n = item.frames || 4;
      return `<div class="spin" data-frames="${n}" data-turn="${item.turn || ""}">
        <div class="spin-img" data-bg="${item.sheet}" style="background-size:${n * 100}% 100%"></div>
        <span class="spin-hint">↔ 360°</span>
      </div>`;
    }
    if (item.video) return `<video class="lazy-vid" data-src="${item.video}"${item.poster ? ` data-poster="${item.poster}"` : ""} muted loop playsinline preload="none"></video>`;
    if (item.img) return `<img src="${item.img}" alt="${esc(item.name || item.title)}" loading="lazy"${item.pos ? ` style="object-position:${item.pos}"` : ""}>`;
    const name = item.name || item.title || "";
    return `<div class="ph" style="--h:${hueOf(name)}"><span class="ph-mono">${name.charAt(0)}</span><span class="ph-label">${label}</span></div>`;
  }

  /* brand */
  document.querySelectorAll("[data-brand]").forEach((el) => (el.textContent = SITE.brand));
  $("#year").textContent = new Date().getFullYear();

  /* rotating word (rebuilt when the language changes) */
  const rot = $("#rotator");
  let wi = 0, spans = [];
  const fit = () => { if (spans[wi]) rot.style.width = spans[wi].scrollWidth + "px"; };
  function buildRotator() {
    const words = t("hero.words");
    wi = 0;
    rot.innerHTML = words.map((w, i) => `<span class="${i === 0 ? "on" : ""}">${w}</span>`).join("");
    spans = [...rot.children];
    document.fonts.ready.then(fit); fit();
  }
  addEventListener("resize", fit);
  setInterval(() => {
    if (!spans.length) return;
    const prev = spans[wi];
    prev.classList.replace("on", "off");
    setTimeout(() => prev.classList.remove("off"), 700);
    wi = (wi + 1) % spans.length;
    spans[wi].classList.add("on");
    fit();
  }, 2600);

  /* chips helper */
  function chips(el, items, current, onPick) {
    el.innerHTML = items.map((i) => `<button class="chip ${i.id === current ? "active" : ""}" data-id="${i.id}" ${i.disabled ? "disabled" : ""}>${i.label}</button>`).join("");
    el.onclick = (e) => { const b = e.target.closest(".chip"); if (b && !b.disabled) onPick(b.dataset.id); };
  }

  /* 3D : la souris (ou le doigt) fait tourner le mannequin d'une vue à l'autre + léger tilt */
  // chargement paresseux : l'image d'un mannequin ne se télécharge que quand il devient visible
  const lazyBg = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const sp = e.target, img = sp.querySelector(".spin-img"), n = +sp.dataset.frames;
    lazyBg.unobserve(sp);
    const pic = new Image();
    pic.onload = () => { sp.style.setProperty("--ar", pic.naturalWidth / n / pic.naturalHeight); img.style.backgroundImage = `url('${img.dataset.bg}')`; sp.classList.add("loaded"); };
    pic.src = img.dataset.bg;
  }), { rootMargin: "300px" });

  // vidéos (portfolio, lieux) : chargées et jouées seulement quand elles sont visibles
  const lazyVid = new IntersectionObserver((entries) => entries.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.getAttribute("src")) v.src = v.dataset.src; v.play().catch(() => {}); }
    else if (!v.paused) v.pause();
  }), { rootMargin: "200px" });
  // affiches des vidéos (portfolio, lieux) : chargées quand la rangée approche de l'écran, pas au démarrage
  const showPosters = (box) => box.querySelectorAll("video[data-poster]").forEach((v) => { v.poster = v.dataset.poster; v.removeAttribute("data-poster"); });
  const posterIO = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { posterIO.unobserve(e.target); showPosters(e.target); }
  }), { rootMargin: "900px 0px" });
  function initVideos(root) {
    (root || document).querySelectorAll("video.lazy-vid").forEach((v) => lazyVid.observe(v));
    if (root) posterIO.observe(root); else showPosters(document);
  }

  function initSpins(root) {
    root.querySelectorAll(".spin").forEach((sp) => {
      const n = +sp.dataset.frames, img = sp.querySelector(".spin-img");
      lazyBg.observe(sp);
      const setFrame = (f) => { img.style.backgroundPosition = `${n > 1 ? (f / (n - 1)) * 100 : 0}% 0`; };
      const move = (clientX, clientY) => {
        const r = sp.getBoundingClientRect();
        const x = Math.min(Math.max((clientX - r.left) / r.width, 0), 0.999);
        const y = (clientY - r.top) / r.height;
        setFrame(Math.floor(x * n));
        sp.style.setProperty("--ry", `${(x - 0.5) * 14}deg`);
        sp.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
        sp.classList.add("active");
      };
      const leave = () => { setFrame(0); sp.style.setProperty("--ry", "0deg"); sp.style.setProperty("--rx", "0deg"); sp.classList.remove("active"); };
      sp.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") move(e.clientX, e.clientY); });
      sp.addEventListener("pointerleave", leave);
      // au doigt : un appui long (sans glisser la rangée) fait tourner
      sp.addEventListener("touchmove", (e) => { const tt = e.touches[0]; move(tt.clientX, tt.clientY); }, { passive: true });
      sp.addEventListener("touchend", leave);
      if (sp.dataset.turn) {
        const v = Object.assign(document.createElement("video"), { src: sp.dataset.turn, muted: true, loop: true, playsInline: true, preload: "none" });
        v.className = "spin-vid";
        sp.appendChild(v);
        sp.addEventListener("pointerenter", () => { v.play().catch(() => {}); sp.classList.add("vid"); });
        sp.addEventListener("pointerleave", () => { v.pause(); sp.classList.remove("vid"); });
      }
    });
  }

  /* MARQUEE (vrais mannequins "en l'air") */
  function renderMarquee() {
    // téléphone : 10 mannequins suffisent (moins de données à télécharger)
    const realModels = MODELS.filter((m) => m.sheet && m.hero !== false).slice(0, isPhone ? 10 : 99);
    const mq = realModels.length >= 6
      ? realModels.concat(realModels).map((m) => media(m, `${m.name} · ${m.size}`)).join("")
      : (typeof MARQUEE !== "undefined" && MARQUEE.length)
      ? MARQUEE.concat(MARQUEE).map((m) => `<figure class="mq-item"><img src="${m.img}" alt="" loading="lazy" style="object-position:${m.pos || "50% 50%"}"><figcaption>${m.label || ""}</figcaption></figure>`).join("")
      : "";
    $("#marquee").innerHTML = mq;
    $("#marquee").querySelectorAll(":scope > *").forEach((el) => el.classList.add("ph"));
    initSpins($("#marquee"));
  }

  /* CASTING — une seule rangée qu'on fait glisser */
  function renderCasting() {
    chips($("#catFilter"), CATEGORIES.map((c) => ({ id: c.id, label: `${t("cat." + c.id)} <small>${MODELS.filter((m) => m.cat === c.id).length}</small>` })), state.cat,
      (id) => { state.cat = id; state.size = "all"; renderCasting(); });
    const inCat = MODELS.filter((m) => m.cat === state.cat);
    const sizes = ["all", ...SIZES].map((s) => {
      const count = s === "all" ? inCat.length : inCat.filter((m) => m.size === s).length;
      return { id: s, label: `${s === "all" ? t("casting.all") : s}<small>${count}</small>`, disabled: !count };
    });
    chips($("#sizeFilter"), sizes, state.size, (id) => { state.size = id; renderCasting(); });
    $("#sizeFilter").insertAdjacentHTML("afterbegin", `<span class="ruler-label">${t("casting.size")}</span>`);
    const list = inCat.filter((m) => state.size === "all" || m.size === state.size);
    const row = $("#modelsGrid");
    row.innerHTML = list.length
      ? list.map((m, i) => `
        <button class="card ${state.models.has(m.id) ? "selected" : ""}" data-id="${m.id}" style="animation-delay:${Math.min(i, 8) * 50}ms">
          <div class="media">${media(m, t("casting.soon"))}${m.face ? `<img class="face" src="${m.face}" alt="${t("casting.face")} ${esc(m.name)}" loading="lazy">` : ""}
            <span class="zoom-btn" data-zoom="${m.id}" role="button" tabindex="0" aria-label="${t("casting.zoom")}">⤢</span></div>
          <span class="check">✓</span>
          <div class="meta"><span>${esc(m.name)}</span><small>${esc(m.size)}</small></div>
        </button>`).join("")
      : `<p class="empty">${t("casting.empty")}</p>`;
    row.scrollLeft = 0;
    initSpins(row);
    updateRowNav(row);
  }
  /* VUE AGRANDIE d'un mannequin : grande image, toujours en 3D (souris / doigt) */
  function openZoom(id) {
    const m = MODELS.find((x) => x.id === id); if (!m) return;
    const z = $("#zoom");
    const sel = state.models.has(m.id);
    $("#zoomBody").innerHTML = `
      <div class="zoom-stage">${media(m, "")}</div>
      <div class="zoom-side">
        ${m.face ? `<img class="zoom-face" src="${m.face}" alt="${t("casting.face")} ${esc(m.name)}">` : ""}
        <h3>${esc(m.name)}</h3>
        <p class="zoom-meta">${esc(t("cat." + m.cat))} · ${esc(m.size)}</p>
        <p class="zoom-hint">${t("casting.turn")}</p>
        <button type="button" class="btn ${sel ? "btn-ghost" : ""}" id="zoomPick">${sel ? t("casting.unpick") : t("casting.pick")}</button>
        <p class="zoom-exclu">✦ ${t("casting.exclu")}</p>
      </div>`;
    z.hidden = false; document.documentElement.classList.add("terms-open");
    initSpins($("#zoomBody"));
    $("#zoomPick").onclick = () => {
      state.models.has(m.id) ? state.models.delete(m.id) : state.models.add(m.id);
      document.querySelectorAll(`#modelsGrid .card[data-id="${m.id}"]`).forEach((c) => c.classList.toggle("selected", state.models.has(m.id)));
      update(); closeZoom();
    };
    $("#zoomClose").focus();
  }
  function closeZoom() { $("#zoom").hidden = true; document.documentElement.classList.remove("terms-open"); $("#zoomBody").innerHTML = ""; }
  $("#zoomClose").addEventListener("click", closeZoom);
  $("#zoom").addEventListener("click", (e) => { if (e.target.id === "zoom") closeZoom(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#zoom").hidden) closeZoom(); });

  $("#modelsGrid").onclick = (e) => {
    const zb = e.target.closest("[data-zoom]");
    if (zb) { e.stopPropagation(); return openZoom(zb.dataset.zoom); }
    const c = e.target.closest(".card"); if (!c) return;
    const id = c.dataset.id;
    state.models.has(id) ? state.models.delete(id) : state.models.add(id);
    c.classList.toggle("selected");
    update();
  };

  /* flèches de la rangée */
  function updateRowNav(row) {
    const wrap = row.closest(".row-wrap"); if (!wrap) return;
    const max = row.scrollWidth - row.clientWidth;
    const pos = Math.abs(row.scrollLeft);
    wrap.classList.toggle("can-prev", pos > 4);
    wrap.classList.toggle("can-next", pos < max - 4);
  }
  document.querySelectorAll(".row-nav").forEach((b) => b.addEventListener("click", () => {
    const row = document.getElementById(b.dataset.row);
    const dir = (b.classList.contains("next") ? 1 : -1) * (document.documentElement.dir === "rtl" ? -1 : 1);
    row.scrollBy({ left: dir * row.clientWidth * 0.85, behavior: "smooth" });
  }));
  document.querySelectorAll(".row").forEach((row) => row.addEventListener("scroll", () => updateRowNav(row), { passive: true }));
  addEventListener("resize", () => document.querySelectorAll(".row").forEach(updateRowNav));

  /* UNIVERS : l'objet flotte et s'incline vers la souris (3D) — seulement avec une vraie souris
     (au doigt, l'inclinaison restait bloquée et l'objet sortait de sa place) */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) document.querySelectorAll(".u-card").forEach((card) => {
    const obj = card.querySelector(".u-obj"); if (!obj) return;
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      obj.style.setProperty("--ry", `${x * 28}deg`);
      obj.style.setProperty("--rx", `${-y * 18}deg`);
    });
    card.addEventListener("pointerleave", () => { obj.style.setProperty("--ry", "0deg"); obj.style.setProperty("--rx", "0deg"); });
  });

  /* LOCATIONS */
  function renderLocs(keepScroll) {
    const types = ["tous", "studio", "interieur", "produit", "exterieur"].map((id) => ({
      id, label: `${t("loc." + id)} <small>${LOCATIONS.filter((l) => id === "tous" || l.type === id).length}</small>`,
    }));
    chips($("#locFilter"), types, state.locType, (id) => { state.locType = id; renderLocs(); });
    const list = LOCATIONS.filter((l) => state.locType === "tous" || l.type === state.locType);
    $("#locsGrid").innerHTML = list.map((l, i) => `
      <button class="card ${state.loc === l.id ? "selected" : ""}" data-id="${l.id}" style="animation-delay:${Math.min(i, 12) * 40}ms">
        <div class="media">${media(l, l.img ? t("type." + l.type) : t("loc.soonLong"))}</div>
        <span class="check">✓</span>
        <div class="meta"><span>${esc(l.name)}</span><small>${l.img ? t("type." + l.type) : t("loc.soon")}</small></div>
      </button>`).join("") + `
      <div class="card custom-loc ${state.loc === "custom" ? "selected" : ""}" data-id="custom" role="button" tabindex="0">
        <div class="media custom-media">
          <span class="custom-pin">📍</span>
          <strong>${t("custom.title")}</strong>
          <p>${t("custom.desc")}</p>
          <input type="text" id="customLoc" placeholder="${esc(t("custom.ph"))}" value="${esc(state.customLoc)}">
          <small>${t("custom.note")}</small>
        </div>
        <span class="check">✓</span>
        <div class="meta"><span>${t("custom.meta")}</span><small>${t("custom.any")}</small></div>
      </div>`;
    const row = $("#locsGrid");
    if (!keepScroll) row.scrollLeft = 0;
    updateRowNav(row);
    initVideos(row);
  }
  $("#locsGrid").onclick = (e) => {
    const c = e.target.closest(".card"); if (!c) return;
    if (c.dataset.id === "custom") {
      if (e.target.id !== "customLoc" && state.loc === "custom") state.loc = null;
      else state.loc = "custom";
      document.querySelectorAll("#locsGrid .card").forEach((x) => x.classList.toggle("selected", x.dataset.id === state.loc));
      if (state.loc === "custom" && e.target.id !== "customLoc") $("#customLoc").focus();
      update(); return;
    }
    state.loc = state.loc === c.dataset.id ? null : c.dataset.id;
    renderLocs(true); update();
  };
  $("#locsGrid").addEventListener("input", (e) => {
    if (e.target.id !== "customLoc") return;
    state.customLoc = e.target.value; state.loc = "custom";
    document.querySelectorAll("#locsGrid .card").forEach((x) => x.classList.toggle("selected", x.dataset.id === "custom"));
    update();
  });

  /* FORMATS */
  const FORMAT_KEY = { photos: "f.photos.t", pub: "f.pub.t", scenario: "f.scen.t" };
  $("#formats").onclick = (e) => {
    const c = e.target.closest(".f-card"); if (!c) return;
    state.format = state.format === c.dataset.format ? null : c.dataset.format;
    document.querySelectorAll(".f-card").forEach((f) => f.classList.toggle("selected", f.dataset.format === state.format));
    update();
  };

  /* PORTFOLIO */
  // filtres du portfolio selon le choix de Zahra (admin) : catégorie, qualité, ou photos/vidéos
  const QUALITY_LABEL = { standard: "Standard", pro: "Pro", ultra: "Ultra" };
  const portKey = (p) => PORT_VIEW === "category" ? (p.tag || "—") : PORT_VIEW === "quality" ? (QUALITY_LABEL[p.quality] || "—") : PORT_VIEW === "type" ? (p.video ? "video" : "photo") : "all";
  function renderPortfolio() {
    const filterEl = $("#portFilter");
    if (PORT_VIEW !== "all" && filterEl) {
      const keys = [...new Set(PORTFOLIO.map(portKey))];
      const label = (k) => k === "photo" ? t("port.photos") : k === "video" ? t("port.videos") : k;
      chips(filterEl, [{ id: "all", label: `${t("loc.tous")} <small>${PORTFOLIO.length}</small>` },
        ...keys.map((k) => ({ id: k, label: `${esc(label(k))} <small>${PORTFOLIO.filter((p) => portKey(p) === k).length}</small>` }))],
        state.port, (id) => { state.port = id; renderPortfolio(); });
      filterEl.hidden = false;
    } else if (filterEl) filterEl.hidden = true;
    const list = PORTFOLIO.filter((p) => state.port === "all" || portKey(p) === state.port);
    portList = list;
    $("#portGrid").innerHTML = list.map((p, i) => `
      <div class="card reveal ${firstRender ? "" : "in"}" data-i="${i}" role="button" tabindex="0" aria-label="${esc(t("port.open"))} : ${esc(p.title)}">
        <div class="media">${media(p, t("portfolio.soon"))}</div>
        <div class="meta"><span>${esc(p.title)}</span><small>${esc(p.tag || "")}</small></div>
      </div>`).join("");
    initVideos($("#portGrid"));
  }

  /* PORTFOLIO EN GRAND : clic → plein écran, flèches / clavier / glisser le doigt pour voir la suite */
  let portList = [], lbIndex = 0, lbResume = [];
  const lb = $("#lb"), lbStage = $("#lbStage");
  const isRtl = () => document.documentElement.dir === "rtl";
  function lbShow(i) {
    const n = portList.length; if (!n) return;
    lbIndex = ((i % n) + n) % n;
    const p = portList[lbIndex];
    lbStage.innerHTML = p.video
      ? `<video src="${p.video}"${p.poster ? ` poster="${p.poster}"` : ""} muted loop playsinline autoplay></video>`
      : p.img ? `<img src="${p.img}" alt="${esc(p.title)}">` : media(p, t("portfolio.soon"));
    const v = lbStage.querySelector("video");
    if (v) { v.muted = true; v.play().catch(() => {}); }
    $("#lbTitle").textContent = p.title || "";
    $("#lbTag").textContent = p.tag || "";
    $("#lbCount").textContent = `${lbIndex + 1} / ${n}`;
    [1, -1].forEach((d) => { const q = portList[(lbIndex + d + n) % n]; const src = q && (q.img || q.poster); if (src) new Image().src = src; });
  }
  function lbOpen(i) {
    $("#lbClose").setAttribute("aria-label", t("lb.close"));
    $("#lbPrev").setAttribute("aria-label", t("lb.prev"));
    $("#lbNext").setAttribute("aria-label", t("lb.next"));
    // on met en pause les vidéos de la grille derrière (économie de données)
    lbResume = [...document.querySelectorAll("#portGrid video")].filter((v) => !v.paused);
    lbResume.forEach((v) => v.pause());
    lb.hidden = false; document.documentElement.classList.add("terms-open");
    lbShow(i);
    $("#lbClose").focus();
  }
  function lbClose() {
    lb.hidden = true; document.documentElement.classList.remove("terms-open");
    lbStage.innerHTML = "";
    lbResume.forEach((v) => v.play().catch(() => {})); lbResume = [];
    const card = $(`#portGrid .card[data-i="${lbIndex}"]`);
    if (card) card.focus({ preventScroll: true });
  }
  $("#portGrid").addEventListener("click", (e) => { const c = e.target.closest(".card[data-i]"); if (c) lbOpen(+c.dataset.i); });
  $("#portGrid").addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".card[data-i]")) { e.preventDefault(); lbOpen(+e.target.dataset.i); }
  });
  $("#lbClose").addEventListener("click", lbClose);
  $("#lbPrev").addEventListener("click", () => lbShow(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => lbShow(lbIndex + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.id === "lbFig" || e.target === lbStage) lbClose(); });
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    else if (e.key === "ArrowRight") lbShow(lbIndex + (isRtl() ? -1 : 1));
    else if (e.key === "ArrowLeft") lbShow(lbIndex + (isRtl() ? 1 : -1));
  });
  let swipeX = null, swipeY = null;
  lb.addEventListener("touchstart", (e) => { const p0 = e.touches[0]; swipeX = p0.clientX; swipeY = p0.clientY; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (swipeX === null) return;
    const p1 = e.changedTouches[0], dx = p1.clientX - swipeX, dy = p1.clientY - swipeY;
    swipeX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) lbShow(lbIndex + ((dx < 0) !== isRtl() ? 1 : -1));
    else if (dy > 100 && Math.abs(dy) > Math.abs(dx) * 1.5) lbClose(); // glisser vers le bas = fermer
  }, { passive: true });

  /* PACKS */
  // « 299 » + monnaie → « $299 » (USD), « 290 € » (EUR), sinon « 24 900 » (DA : la monnaie s'affiche à côté)
  const money = (v) => { const c = String(SITE.currency || "").toUpperCase(); return c === "USD" || c === "$" ? `$${esc(v)}` : c === "EUR" || c === "€" ? `${esc(v)} €` : esc(v); };
  // nom traduit si i18n en a un (ex. « Vidéo d'essai » / « Trial video »), sinon le nom du pack
  const packName = (p) => { const k = `pack.${p.id}.name`, v = t(k); return v === k ? p.name : v; };
  function renderPacks() {
    $("#packsGrid").innerHTML = PACKS.filter((p) => !p.mini).map((p) => {
      const feats = t(`pack.${p.id}.f`);
      return `
      <div class="pack reveal ${firstRender ? "" : "in"} ${p.featured ? "featured" : ""} ${state.pack === p.id ? "selected" : ""}" data-id="${p.id}">
        ${p.featured ? `<span class="badge">${t("packs.popular")}</span>` : ""}
        <h3>${packName(p)}</h3>
        <div class="price">${p.price && p.price !== "—"
          ? `<small class="from">${t("packs.from")}</small>${money(p.price)} <small>${p.period === "une fois" ? `${esc(SITE.currency || "")} · ${t("period.once")}` : `${esc(SITE.currency || "")} ${t("period.month")}`}</small>`
          : `<span class="quote">${t("packs.quote")}</span>`}</div>
        <p class="desc">${t(`pack.${p.id}.desc`)}</p>
        <ul>${(Array.isArray(feats) ? feats : p.features).map((f) => `<li>${f}</li>`).join("")}</ul>
        <button class="btn ${p.featured ? "" : "btn-ghost"}" data-pick="${p.id}">${t("packs.choose")} ${packName(p)}</button>
      </div>`;
    }).join("");
    // petite case à part sous les packs : la vidéo d'essai (prix fixe, une seule fois)
    const mini = $("#packsMini");
    if (mini) mini.innerHTML = PACKS.filter((p) => p.mini && p.price && p.price !== "—").map((p) => `
      <div class="pack-mini reveal ${firstRender ? "" : "in"} ${state.pack === p.id ? "selected" : ""}" data-id="${p.id}">
        <div class="mini-txt"><span class="mini-tag">${t("packs.trialTag")}</span><h3>${packName(p)}</h3><p>${t(`pack.${p.id}.desc`)}</p></div>
        <div class="mini-buy"><div class="price">${money(p.price)} <small>${esc(SITE.currency || "")} · ${t("period.once")}</small></div>
          <button class="btn btn-ghost" data-pick="${p.id}">${t("packs.choose")}</button></div>
      </div>`).join("");
    // paiement PayPal : sans site.paypal → encadré « facture PayPal après l'aperçu » (envoyée à la main) ;
    // avec site.paypal (nom ou lien paypal.me/…, lien commercial) → un bouton « payer » par pack avec son montant
    const pp = String(SITE.paypal || "").trim().replace(/^https?:\/\/(www\.)?paypal\.me\//i, "").replace(/[/?#].*$/, "");
    const payBox = $("#packsPay");
    if (payBox) {
      const payable = PACKS.filter((p) => +p.price > 0);
      $("#payTitle").textContent = t(pp ? "pay.title" : "pay.titleInvoice");
      $("#payNote").textContent = t(pp ? "pay.note" : "pay.noteInvoice");
      $("#payBtns").hidden = !pp;
      $("#payBtns").innerHTML = pp ? payable.map((p) =>
        `<a class="btn btn-ghost pay-btn" target="_blank" rel="noopener" href="https://paypal.me/${encodeURIComponent(pp)}/${+p.price}${SITE.currency === "EUR" ? "EUR" : "USD"}">${esc(packName(p))} · ${money(p.price)}</a>`).join("") : "";
    }
  }
  const pickPack = (e) => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    state.pack = b.dataset.pick;
    document.querySelectorAll(".pack, .pack-mini").forEach((p) => p.classList.toggle("selected", p.dataset.id === state.pack));
    update();
    $("#commande").scrollIntoView();
  };
  $("#packsGrid").onclick = pickPack;
  if ($("#packsMini")) $("#packsMini").onclick = pickPack;

  /* PHOTOS PRODUIT : appareil photo ou galerie, envoyées dans WhatsApp par le menu de partage du téléphone.
     Rien n'est envoyé à un serveur. Un site ne peut pas joindre de photo à un lien wa.me : on envoie d'abord
     la commande (la conversation s'ouvre), puis « Envoyer les photos » → WhatsApp → conversation STUDIO·IA. */
  const photos = [];
  const MAX_PH = 10;
  const canShareFiles = () => {
    try { return photos.length > 0 && !!navigator.canShare && navigator.canShare({ files: photos }); } catch (_) { return false; }
  };
  function renderThumbs() {
    const box = $("#psThumbs"); if (!box) return;
    box.querySelectorAll("img").forEach((im) => URL.revokeObjectURL(im.src));
    box.innerHTML = photos.map((f, i) => `<figure><img src="${URL.createObjectURL(f)}" alt=""><button type="button" data-rm="${i}" aria-label="${esc(t("ps.remove"))}">×</button></figure>`).join("");
  }
  const addPhotos = (list) => {
    for (const f of list || []) if (/^image\//.test(f.type) && photos.length < MAX_PH) photos.push(f);
    renderThumbs(); update();
  };
  ["#psCam", "#psPick"].forEach((id) => { const el = $(id); if (el) el.addEventListener("change", (e) => { addPhotos(e.target.files); e.target.value = ""; }); });
  if ($("#psThumbs")) $("#psThumbs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-rm]"); if (!b) return;
    photos.splice(+b.dataset.rm, 1); renderThumbs(); update();
  });
  if ($("#psShare")) $("#psShare").addEventListener("click", async () => {
    try { await navigator.share({ files: photos, text: t("ps.shareText", { b: SITE.brand }) }); } catch (_) { /* partage annulé */ }
  });

  /* SUMMARY + WHATSAPP */
  function update() {
    const models = MODELS.filter((m) => state.models.has(m.id)).map((m) => `${m.name} (${m.size})`);
    const locName = state.loc === "custom"
      ? t("custom.summary", { x: state.customLoc.trim() || t("custom.tbd") })
      : (LOCATIONS.find((l) => l.id === state.loc) || {}).name;
    const pack = PACKS.find((p) => p.id === state.pack);
    const rows = [
      [t("sum.models"), models.join(", ") || "—"],
      [t("sum.location"), locName || "—"],
      [t("sum.format"), state.format ? t(FORMAT_KEY[state.format]) : "—"],
      [t("sum.pack"), pack ? packName(pack) + (pack.mini ? ` (${money(pack.price)})` : "") : "—"],
    ];
    // option « égérie exclusive » (6 ou 12 mois)
    if ($("#optExclu").checked) {
      const dur = (document.querySelector('input[name="exdur"]:checked') || {}).value;
      rows.push([t("sum.exclu"), t(dur === "12" ? "opt.12" : "opt.6")]);
    }
    $("#summary").innerHTML = rows.map(([k, v]) => `<li>${k} : <b>${esc(v)}</b></li>`).join("");

    const nPh = photos.length;
    const msg = `${t("msg.hello", { b: SITE.brand })}\n${t("msg.want")}\n` + rows.map(([k, v]) => `• ${k} : ${v}`).join("\n")
      + (nPh ? `\n${t("msg.photos", { n: nPh })}` : "") + `\n\n${t("msg.preview")}`;
    $("#waBtn").href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
    // avec des photos : ① envoyer la commande, ② envoyer les photos (si le téléphone sait partager des fichiers)
    const share = canShareFiles();
    $("#waBtn").textContent = nPh && share ? t("order.wa1") : t("order.wa");
    if ($("#psShare")) $("#psShare").hidden = !share;
    if ($("#psNote")) { $("#psNote").hidden = !nPh; $("#psNote").textContent = nPh ? t(share ? "ps.noteShare" : "ps.noteAttach") : ""; }
    // bouton « Je participe » (offre avant / après) → message WhatsApp déjà écrit
    $("#proofBtn").href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t("msg.proof", { b: SITE.brand }))}`;
    $("#mailBtn").hidden = !SITE.email || /exemple|example/.test(SITE.email); // caché tant que l'e-mail n'est pas le vrai
    $("#mailBtn").href = `mailto:${SITE.email}?subject=${encodeURIComponent(t("msg.subject") + " " + SITE.brand)}&body=${encodeURIComponent(msg)}`;

    const n = state.models.size + (locName ? 1 : 0) + (state.format ? 1 : 0) + (pack ? 1 : 0);
    $("#trayText").textContent = `${n} ${n > 1 ? t("tray.many") : t("tray.one")}`;
    $("#tray").classList.toggle("show", n > 0);
  }
  $("#optExclu").addEventListener("change", (e) => { $("#optDur").hidden = !e.target.checked; update(); });
  document.querySelectorAll('input[name="exdur"]').forEach((r) => r.addEventListener("change", update));

  /* PIED DE PAGE : nom de la propriétaire + réseaux sociaux (seulement ceux qui ont un lien https) */
  const ICONS = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8.9v3h2.6V21" fill="currentColor"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="9" width="3.4" height="11" fill="currentColor"/><circle cx="5.2" cy="5.3" r="2" fill="currentColor"/><path d="M10 9h3.2v1.6c.5-.9 1.7-1.9 3.6-1.9 3.4 0 4 2.2 4 5V20h-3.4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H10z" fill="currentColor"/></svg>',
    higgsfield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2z" fill="currentColor"/><circle cx="18.5" cy="18.5" r="1.6" fill="currentColor"/></svg>',
  };
  const SOCIAL_NAMES = { instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", linkedin: "LinkedIn", higgsfield: "Higgsfield" };
  function renderFooter() {
    const own = $("#footOwner");
    if (SITE.owner) { own.textContent = `${t("footer.by")} ${SITE.owner}`; own.hidden = false; } else own.hidden = true;
    const soc = SITE.social || {};
    $("#footSocial").innerHTML = Object.keys(SOCIAL_NAMES)
      .filter((k) => /^https:\/\//i.test(soc[k] || ""))
      .map((k) => `<a href="${esc(soc[k])}" target="_blank" rel="noopener" aria-label="${SOCIAL_NAMES[k]}" title="${SOCIAL_NAMES[k]}">${ICONS[k]}</a>`).join("");
  }

  /* CONDITIONS GÉNÉRALES (fenêtre) */
  function renderTerms() {
    const T = (typeof TERMS !== "undefined" && (TERMS[LANG] || TERMS.fr)) || null;
    if (!T) return;
    $("#termsBody").innerHTML = `<h2 id="termsTitle">${esc(T.title)}</h2><p class="terms-date">${esc(T.updated)}</p><p>${esc(T.intro)}</p>`
      + T.items.map(([h, p]) => `<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join("")
      + `<p class="terms-accept">${esc(T.accept)}</p>`;
    $("#termsClose").setAttribute("aria-label", T.close);
  }
  const openTerms = () => { $("#terms").hidden = false; document.documentElement.classList.add("terms-open"); $("#termsClose").focus(); };
  const closeTerms = () => { $("#terms").hidden = true; document.documentElement.classList.remove("terms-open"); };
  document.addEventListener("click", (e) => { if (e.target.closest("#termsOpen, [data-open-terms]")) openTerms(); });
  $("#termsClose").addEventListener("click", closeTerms);
  $("#terms").addEventListener("click", (e) => { if (e.target.id === "terms") closeTerms(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#terms").hidden) closeTerms(); });

  /* DÉMO « COMMENT ÇA MARCHE » : la vidéo de la langue choisie (chargée seulement quand elle devient visible) */
  function renderHowto() {
    const v = $("#howtoVid"); if (!v) return;
    const lang = ["fr", "en", "ar"].includes(LANG) ? LANG : "en";
    const src = `assets/videos/comment-ca-marche-${lang}.mp4`;
    if (v.dataset.src === src) return;
    v.dataset.src = src;
    v.poster = `assets/videos/comment-ca-marche-${lang}.webp`;
    if (v.getAttribute("src")) { v.src = src; v.play().catch(() => {}); } // déjà chargée : on change tout de suite
  }

  /* LANGUE */
  function renderAll() {
    applyStaticI18n();
    renderHowto();
    document.title = `${SITE.brand} — ${t("doc.title")}`;
    buildRotator();
    renderCasting();
    renderLocs();
    renderPortfolio();
    renderPacks();
    renderFooter();
    renderTerms();
    update();
  }
  $("#langSwitch").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]"); if (!b || b.dataset.lang === LANG) return;
    LANG = b.dataset.lang; localStorage.setItem("lang", LANG);
    renderAll();
  });

  renderMarquee();
  renderAll();
  firstRender = false;
  if ($("#howtoVid")) lazyVid.observe($("#howtoVid"));

  /* reveal on scroll */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; io.observe(el); });

  /* nav on scroll */
  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });
}
