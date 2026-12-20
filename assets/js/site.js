/* Chalet Les Plumes: shared header/footer, motion, and event (CMS stand-in) rendering. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const EVENTS = window.EVENTS || [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Lucide icons (inline paths, MIT) ---------- */
  const I = {
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5"/>',
    bed: '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    tree: '<path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"/><path d="M12 22v-3"/>',
    mountain: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    presentation: '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
    parking: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    chevD: '<path d="m6 9 6 6 6-6"/>',
    trees: '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
    landmark: '<path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
    download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
    tent: '<path d="M3.5 21 14 3"/><path d="M20.5 21 10 3"/><path d="M15.5 21 12 15l-3.5 6"/><path d="M2 21h20"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    bath: '<path d="M10 4 8 6"/><path d="M17 19v2"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>'
  };
  const icon = (n, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ""}</svg>`;
  window.lpIcon = icon;

  /* ---------- Header + footer ---------- */
  const t = window.lpT || ((k, f) => f);
  const LANG = window.LP_LANG || "nl";
  /* Menu (Len 20 Dec): Home, "Plan je bezoek" dropdown (bedrijven, particulieren), Het huis, De regio */
  const PAGES = [
    ["home", "index.html", t("nav.home", "Home")],
    ["bedrijven", "voor-bedrijven.html", t("nav.bedrijven", "Voor bedrijven")],
    ["particulieren", "particulieren.html", t("nav.particulieren", "Voor particulieren")],
    ["huis", "het-huis.html", t("nav.huis", "Het huis")],
    ["regio", "de-regio.html", t("nav.regio", "De regio")]
  ].map(([k, href, L]) => [k, href, L.toUpperCase(), L]);
  const PLAN = t("nav.plan", "Plan je bezoek");
  const SUB = ["bedrijven", "particulieren"];
  const CONTACT = t("nav.contact", "Contact");
  /* Language switch (Len 18 Dec): NL FR EN DE, active one orange with underline */
  const langSwitch = (cls) => `<div class="lang ${cls}" role="group" aria-label="Taal">${icon("globe", "icon lang__globe")}${(window.LP_LANGS || ["nl", "fr", "en", "de"]).map((l) => `<button type="button" data-lang="${l}"${l === LANG ? ' aria-current="true"' : ""}>${l.toUpperCase()}</button>`).join("")}</div>`;
  const cur = document.body.dataset.page || "";
  const item = ([k, href, U, L], upper) => `<li><a href="${href}"${k === cur ? ' aria-current="page"' : ""}>${upper ? U : L}</a></li>`;
  const flat = () => PAGES.map((x) => item(x, false)).join("");
  const links = (upper) => {
    const sub = PAGES.filter((x) => SUB.includes(x[0]));
    const drop = `<li class="dd${SUB.includes(cur) ? " is-cur" : ""}"><button type="button" class="dd__btn" aria-expanded="false">${upper ? PLAN.toUpperCase() : PLAN}${icon("chevD", "icon dd__chev")}</button><ul class="dd__menu">${sub.map((x) => item(x, upper)).join("")}</ul></li>`;
    return PAGES.filter((x) => !SUB.includes(x[0])).map((x, i) => (i === 1 ? drop : "") + item(x, upper)).join("");
  };

  const header = $("[data-header]");
  if (header) {
    const light = header.dataset.variant === "light";
    header.outerHTML = `
      <nav class="nav${light ? " nav--light" : ""}${header.dataset.variant === "split" ? " nav--split" : ""}" aria-label="Hoofdmenu">
        <div class="wrap">
          <ul class="nav__links">${links(true)}</ul>
          <a href="index.html" class="nav__logo"><img src="assets/logo.png" alt="Chalet Les Plumes"></a>
          ${langSwitch("nav__lang")}
          <a href="contact.html" class="btn btn--orange nav__cta">${CONTACT}</a>
          <button class="burger" type="button" aria-label="Menu openen" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
        </div>
      </nav>
      <div class="bar" aria-hidden="true">
        <div class="wrap">
          <a href="index.html"><img class="bar__logo" src="assets/logo.png" alt=""></a>
          <ul>${links(true)}</ul>
          ${langSwitch("bar__lang")}
          <a href="contact.html" class="btn btn--orange">${CONTACT}</a>
          <button class="burger" type="button" aria-label="Menu openen" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
        </div>
      </div>
      <div class="menu" id="menu" aria-hidden="true">
        <ul>${links(false)}</ul>
        <a href="contact.html" class="btn btn--orange">${CONTACT}</a>
        ${langSwitch("menu__lang")}
      </div>`;
    /* Dropdown: opens on hover (desktop) and on click/tap (keyboard, touch, mobile menu) */
    document.querySelectorAll(".dd__btn").forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation();
      const li = b.parentElement, open = !li.classList.contains("is-open");
      document.querySelectorAll(".dd.is-open").forEach((x) => { x.classList.remove("is-open"); x.querySelector(".dd__btn").setAttribute("aria-expanded", "false"); });
      li.classList.toggle("is-open", open); b.setAttribute("aria-expanded", String(open));
    }));
    document.addEventListener("click", () => document.querySelectorAll(".nav .dd.is-open, .bar .dd.is-open").forEach((x) => x.classList.remove("is-open")));
    document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => { if (b.dataset.lang !== LANG && window.lpSetLang) window.lpSetLang(b.dataset.lang); }));
    /* Keep the switch 24px left of the Contact button, whatever its width */
    const placeLang = () => {
      const cta = document.querySelector(".nav__cta"), sw = document.querySelector(".nav__lang");
      if (!cta || !sw) return;
      sw.style.right = (cta.offsetParent ? cta.offsetParent.clientWidth - cta.offsetLeft + 24 : 0) + "px";
      sw.style.top = (cta.offsetTop + cta.offsetHeight / 2) + "px";
    };
    placeLang(); addEventListener("resize", placeLang); document.fonts && document.fonts.ready.then(placeLang);
    const menu = document.getElementById("menu");
    const setMenu = (open) => {
      document.body.classList.toggle("menu-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      document.querySelectorAll(".burger").forEach((b) => { b.setAttribute("aria-expanded", String(open)); b.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen"); });
    };
    document.querySelectorAll(".burger").forEach((b) => b.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open"))));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    addEventListener("resize", () => { if (innerWidth > 820) setMenu(false); });
  }

  const footer = $("[data-footer]");
  if (footer) {
    footer.outerHTML = `
      <footer class="footer">
        <div class="wrap">
          <div class="footer__top">
            <div class="reveal">
              <img class="footer__logo" src="assets/logo-footer.png" alt="Chalet Les Plumes">
              <p>Les Plumes is de ideale plek om samen stil te staan bij wat telt. Een mijlpaal vieren met familie of vrienden, een intiem huwelijksmoment, een creatieve brunch of een inspirerend bedrijfsevent, hier krijgt elk samenzijn ruimte en betekenis.</p>
            </div>
            <div class="reveal" style="--d:.1s">
              <h4>MENU</h4>
              <ul>${flat()}<li><a href="contact.html"${cur === "contact" ? ' aria-current="page"' : ""}>${CONTACT}</a></li></ul>
            </div>
            <div class="reveal" style="--d:.2s">
              <h4>Contact</h4>
              <ul><li><a href="mailto:veerle@lesplumes.be">veerle@lesplumes.be</a></li></ul>
            </div>
          </div>
          <div class="footer__bottom">
            <div class="social">
              <a href="#" aria-label="Instagram"><img src="assets/instagram.svg" alt=""></a>
              <a href="#" aria-label="Facebook"><img src="assets/facebook.svg" alt=""></a>
            </div>
            <a href="privacy.html" class="privacy">Privacy Policy</a>
          </div>
        </div>
      </footer>`;
  }

  /* ---------- Icons by attribute ---------- */
  $$("[data-icon]").forEach((el) => { el.outerHTML = icon(el.dataset.icon, el.className || "icon"); });

  /* ---------- Event cards (upcoming) ---------- */
  const eventUrl = (e) => `event.html?e=${e.slug}`;
  const card = (e, i) => `
    <article class="card reveal" style="--d:${i * 0.1}s">
      <a href="${eventUrl(e)}" class="card__media"><img src="${e.image}" alt=""></a>
      <div class="card__body">
        <div><h3>${e.title}</h3><div class="date">${e.dates}</div></div>
        <p>${e.short}</p>
        <a href="${eventUrl(e)}" class="btn btn--r8">Meer info</a>
      </div>
    </article>`;
  $$("[data-events]").forEach((el) => {
    const status = el.dataset.events;
    const not = el.dataset.not;
    const max = +el.dataset.max || 99;
    el.innerHTML = EVENTS.filter((e) => (status === "all" || e.status === status) && e.slug !== not).slice(0, max).map(card).join("");
  });

  /* ---------- Memories: auto-rotating feature + list ---------- */
  const mem = $("[data-memories]");
  if (mem) {
    const past = EVENTS.filter((e) => e.status === "past").slice(0, 4);
    const PHOTO_MS = 2200;
    mem.innerHTML = `
      <div class="mem__feature reveal">
        <div class="mem__img"><div class="dots"></div></div>
        <div class="mem__card">
          <div class="mem__row mem__fade"><h3></h3><span class="date"></span></div>
          <a href="#" class="btn btn--r8">Meer info</a>
        </div>
      </div>
      <div class="mem__list reveal" style="--d:.12s">
        ${past.map((e, i) => `
          <div class="mem__item" data-i="${i}">
            <span class="rail"><i></i></span>
            <div><h3>${e.title}</h3><div class="date">${e.dates}</div></div>
            <a href="${eventUrl(e)}" class="btn btn--r8">Bekijk</a>
          </div>`).join("")}
      </div>`;

    const imgBox = $(".mem__img", mem), dots = $(".dots", mem), row = $(".mem__row", mem);
    const title = $("h3", row), date = $(".date", row), more = $(".mem__card .btn", mem);
    const items = $$(".mem__item", mem);
    let ev = 0, ph = 0, t0 = performance.now(), paused = false, pauseAt = 0;

    function show(i, instant) {
      ev = i; ph = 0; t0 = performance.now();
      const e = past[i];
      $$("img", imgBox).forEach((n) => n.remove());
      e.photos.forEach((src, k) => {
        const im = new Image(); im.src = src; im.alt = "";
        if (k === 0) requestAnimationFrame(() => requestAnimationFrame(() => im.classList.add("is-on")));
        imgBox.insertBefore(im, dots);
      });
      dots.innerHTML = e.photos.map((_, k) => `<button aria-label="Foto ${k + 1}"${k === 0 ? ' class="is-on"' : ""}></button>`).join("");
      $$("button", dots).forEach((b, k) => b.addEventListener("click", (evn) => { evn.preventDefault(); setPhoto(k); t0 = performance.now() - k * PHOTO_MS; }));
      row.classList.add("is-out");
      setTimeout(() => { title.textContent = e.title; date.textContent = e.dates; row.classList.remove("is-out"); }, instant ? 0 : 300);
      more.href = eventUrl(e);
      items.forEach((it, k) => { it.classList.toggle("is-active", k === i); $(".rail i", it).style.height = "0%"; });
    }
    function setPhoto(k) {
      ph = k;
      $$("img", imgBox).forEach((n, j) => n.classList.toggle("is-on", j === k));
      $$("button", dots).forEach((b, j) => b.classList.toggle("is-on", j === k));
    }
    function tick(now) {
      if (!paused) {
        const e = past[ev], total = e.photos.length * PHOTO_MS, el = now - t0;
        const p = Math.min(el / total, 1);
        const rail = $(".rail i", items[ev]); if (rail) rail.style.height = (p * 100) + "%";
        const k = Math.min(Math.floor(el / PHOTO_MS), e.photos.length - 1);
        if (k !== ph) setPhoto(k);
        if (el >= total) show((ev + 1) % past.length);
      }
      requestAnimationFrame(tick);
    }
    items.forEach((it, k) => it.addEventListener("click", (evn) => { if (evn.target.closest(".btn")) return; show(k); }));
    mem.addEventListener("mouseenter", () => { paused = true; pauseAt = performance.now(); });
    mem.addEventListener("mouseleave", () => { paused = false; t0 += performance.now() - pauseAt; });
    show(0, true);
    if (!reduce) requestAnimationFrame(tick);
  }

  /* ---------- Marquee: duplicate track for a seamless loop ---------- */
  $$(".marquee__track").forEach((t) => { t.innerHTML += t.innerHTML; $$("figure", t).slice(t.children.length / 2).forEach((f) => f.setAttribute("aria-hidden", "true")); });

  /* ---------- Event detail page ---------- */
  const evRoot = $("[data-event]");
  if (evRoot) {
    const slug = new URLSearchParams(location.search).get("e") || EVENTS[0].slug;
    const e = EVENTS.find((x) => x.slug === slug) || EVENTS[0];
    const past = e.status === "past";
    document.title = `${e.title} | Chalet Les Plumes`;
    const tpl = (s) => s;
    evRoot.innerHTML = tpl(`
      <header class="ev-hero">
        <div data-header-slot></div>
        <div class="ph"><img src="${e.image}" alt=""></div>
        <div class="ev-hero__text">
          <a href="events.html" class="back reveal">${icon("left")}Alle events</a>
          <h1 class="split-words">${e.title}</h1>
          <p class="reveal" style="--d:.25s">${e.short}</p>
          <ul class="meta reveal" style="--d:.35s">
            <li>${icon("tag")}${past ? `${e.type}, afgelopen` : e.type}</li>
            <li>${icon("calendar")}${e.dates}</li>
            <li>${icon("users")}${e.spots}</li>
            <li>${icon("pin")}Chalet Les Plumes, Chiny (Gaume)</li>
          </ul>
          ${past ? "" : `<div class="actions reveal" style="--d:.45s"><a href="#inschrijven" class="btn btn--orange">Schrijf je in ${icon("right")}</a>${e.program.length ? `<a href="#programma" class="btn btn--white">Bekijk programma</a>` : ""}</div>`}
        </div>
      </header>

      <section class="section">
        <div class="wrap ev-body">
          <div>
            <div class="prose">
              <h2 class="reveal">${past ? "Zo was het" : "Over dit event"}</h2>
              <p class="reveal">${e.intro}</p>
              ${e.body.map((p, i) => `<p class="reveal" style="--d:${0.05 * (i + 1)}s">${p}</p>`).join("")}
            </div>
            ${e.program.length ? `
            <div class="program" id="programma">
              <h2 class="reveal">Programma</h2>
              ${e.program.map((d, i) => `
                <div class="day reveal" style="--d:${i * 0.08}s">
                  <h3>${d.day}</h3>
                  <ul>${d.items.map(([t, l]) => `<li><time>${t}</time><span>${l}</span></li>`).join("")}</ul>
                </div>`).join("")}
            </div>` : ""}
          </div>
          <aside class="aside reveal" id="inschrijven">
            <h3>${e.title}</h3>
            <div class="date">${e.dates}</div>
            ${past ? `<p style="margin-top:16px;font-size:15px;line-height:1.6">Ook iets organiseren bij Les Plumes?</p><a href="voor-bedrijven.html#aanvraag" class="btn btn--orange">Plan je eigen event</a>`
                   : `<div class="price">${e.price}</div><small>Vraag de prijs en praktische info aan</small><a href="contact.html?event=${e.slug}" class="btn btn--orange">Schrijf je in</a>`}
            ${e.host ? `<div class="host"><span class="av">${e.host.initials}</span><div><strong style="font-weight:500">${e.host.name}</strong><br><span class="date">${e.host.role}</span></div></div>` : ""}
          </aside>
        </div>
      </section>

      <section class="section section--sand">
        <div class="wrap">
          <div class="section-head"><div><h2 class="reveal">${past ? "Herinneringen" : "Sfeer"}</h2><p class="reveal">Een plek om te landen. Om stil te worden. Of net samen te komen.</p></div></div>
          <div class="ev-gallery reveal">${e.photos.map((p) => `<div class="ph"><img src="${p}" alt=""></div>`).join("")}</div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="section-head"><div><h2 class="reveal">Binnenkort bij ons</h2><p class="reveal">Hieronder ontdek je de eerstvolgende retraites die doorgaan bij Chalet les Plumes.</p></div><a href="events.html" class="btn btn--white btn--strong reveal">Bekijk alle events</a></div>
          <div class="cards" data-events-next></div>
        </div>
      </section>`);
    const next = $("[data-events-next]", evRoot);
    next.innerHTML = EVENTS.filter((x) => x.status === "upcoming" && x.slug !== e.slug).slice(0, 3).map(card).join("");
    // header was injected before evRoot rendered; move nav into hero
    const nav = $(".nav"), slot = $("[data-header-slot]");
    if (nav && slot) slot.replaceWith(nav);
  }

  /* ---------- Events overview (filter) ---------- */
  const list = $("[data-events-list]");
  if (list) {
    const render = (f) => { list.innerHTML = EVENTS.filter((e) => f === "all" || e.status === f).map(card).join(""); observe(); };
    $$(".filter button").forEach((b) => b.addEventListener("click", () => {
      $$(".filter button").forEach((x) => x.classList.toggle("is-on", x === b));
      render(b.dataset.f);
    }));
    render(new URLSearchParams(location.search).get("f") || "upcoming");
    $$(".filter button").forEach((x) => x.classList.toggle("is-on", x.dataset.f === (new URLSearchParams(location.search).get("f") || "upcoming")));
  }


  /* ---------- Spaces overview (Het huis) ---------- */
  const spRoot = $("[data-spaces]");
  if (spRoot && window.SPACES) {
    const S = window.SPACES, groups = ["Alles", ...new Set(S.map((x) => x.group))];
    const count = (g) => S.filter((x) => g === "Alles" || x.group === g).length;
    spRoot.innerHTML = `<div class="filter reveal">${groups.map((g, k) => `<button data-g="${g}"${k ? "" : ' class="is-on"'}>${g} <span>${count(g)}</span></button>`).join("")}</div><div class="spaces"></div>`;
    const grid = $(".spaces", spRoot);
    const render = (g) => {
      grid.innerHTML = S.filter((x) => g === "Alles" || x.group === g).map((x, k) => `
        <article class="space reveal" style="--d:${(k % 3) * 0.08}s">
          <div class="ph"><img src="${x.photo}" alt="${x.name}"></div>
          <div class="space__body"><div class="space__head">${icon(x.icon)}<h3>${x.name}</h3></div>
          <ul>${x.specs.map((t) => `<li>${t}</li>`).join("")}</ul></div>
        </article>`).join("");
      observe();
    };
    $$(".filter button", spRoot).forEach((b) => b.addEventListener("click", () => { $$(".filter button", spRoot).forEach((x) => x.classList.toggle("is-on", x === b)); render(b.dataset.g); }));
    render("Alles");
  }

  /* ---------- Split headline words ---------- */
  $$(".split-words").forEach((h) => {
    let n = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const s = document.createElement("span"); s.className = "w"; s.textContent = part;
            s.style.transitionDelay = (0.15 + n++ * 0.06) + "s"; frag.appendChild(s);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
      });
    };
    walk(h);
  });

  /* ---------- Reveal on scroll ---------- */
  var io;
  function observe() {
    if (reduce || !("IntersectionObserver" in window)) { $$(".reveal,.reveal-img,.split-words").forEach((n) => n.classList.add("is-in")); return; }
    io = io || new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal:not(.is-in),.reveal-img:not(.is-in),.split-words:not(.is-in)").forEach((n) => io.observe(n));
  }
  observe();


  /* ---------- Lightbox: click any photo to open, browse within its section ---------- */
  (function () {
    const SEL = ".marquee figure, .mosaic .ph, .ev-gallery .ph, .space .ph, .split .media, .sauna .ph";
    const lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
    lb.innerHTML = `<img class="lb__img" alt=""><button class="lb__close" aria-label="Sluiten">${icon("x")}</button><button class="lb__prev" aria-label="Vorige">${icon("chevL")}</button><button class="lb__next" aria-label="Volgende">${icon("chevR")}</button><div class="lb__count"></div><div class="lb__cap"></div>`;
    document.body.appendChild(lb);
    const im = $(".lb__img", lb), cnt = $(".lb__count", lb), cap = $(".lb__cap", lb);
    let caps = {};
    let list = [], i = 0, last = null;
    const srcOf = (el) => { const img = el.matches(".mem__img, [data-slides]") ? $("img.is-on", el) || $("img", el) : $("img:not(.corner)", el); return img && img.currentSrc || img && img.src; };
    function groupFor(el) {
      const sec = el.closest("section, header, .floors, .mem") || document.body;
      if (el.matches(".mem__img, [data-slides]")) return $$("img", el).map((n) => n.src);
      const seen = new Set();
      caps = {};
      return $$(SEL, sec).filter((n) => !n.matches(".mem__img")).map((n) => { const s = srcOf(n); const a = n.closest(".space") && $("img", n).alt; if (s && a) caps[s] = a; return s; }).filter((s) => s && !seen.has(s) && seen.add(s));
    }
    function show(k) {
      i = (k + list.length) % list.length;
      im.classList.remove("is-on");
      const src = list[i];
      const pre = new Image(); pre.onload = () => { im.src = src; requestAnimationFrame(() => im.classList.add("is-on")); }; pre.src = src;
      cnt.textContent = list.length > 1 ? `${i + 1} / ${list.length}` : "";
      cap.textContent = caps[src] || "";
      $(".lb__prev", lb).style.display = $(".lb__next", lb).style.display = list.length > 1 ? "" : "none";
    }
    function open(el) {
      last = document.activeElement;
      list = groupFor(el); const s = srcOf(el);
      show(Math.max(0, list.indexOf(s)));
      lb.classList.add("is-open"); document.documentElement.style.overflow = "hidden";
      $(".lb__close", lb).focus();
    }
    function close() { lb.classList.remove("is-open"); document.documentElement.style.overflow = ""; last && last.focus && last.focus(); }
    document.addEventListener("click", (e) => {
      const el = e.target.closest(SEL);
      if (!el || e.target.closest("a, button")) return;
      e.preventDefault(); open(el);
    });
    $(".lb__close", lb).onclick = close;
    $(".lb__prev", lb).onclick = () => show(i - 1);
    $(".lb__next", lb).onclick = () => show(i + 1);
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") show(i - 1); else if (e.key === "ArrowRight") show(i + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  })();

  /* ---------- Photo slideshow (sauna): crossfade every 5s, arrows, pause on hover (Len 20 Dec) ---------- */
  $$("[data-slides]").forEach((box) => {
    const imgs = $$("img", box), cnt = $(".slides__count", box);
    if (imgs.length < 2) return;
    let k = 0, timer = null;
    const go = (n) => {
      imgs[k].classList.remove("is-on");
      k = (n + imgs.length) % imgs.length;
      imgs[k].classList.add("is-on");
      if (cnt) cnt.textContent = `${k + 1} / ${imgs.length}`;
    };
    const play = () => { if (reduce) return; clearInterval(timer); timer = setInterval(() => go(k + 1), 5000); };
    $(".slides__prev", box).addEventListener("click", () => { go(k - 1); play(); });
    $(".slides__next", box).addEventListener("click", () => { go(k + 1); play(); });
    box.addEventListener("mouseenter", () => clearInterval(timer));
    box.addEventListener("mouseleave", play);
    let x0 = null;
    box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(k + (dx < 0 ? 1 : -1)); play(); } x0 = null; });
    play();
  });

  /* ---------- Sticky bar after the hero ---------- */
  const bar = $(".bar");
  if (bar) {
    const limit = () => (($(".hero,.phero,.ev-hero") || {}).offsetHeight || 400) - 80;
    const onScroll = () => bar.classList.toggle("is-on", scrollY > limit());
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* ---------- Subtle parallax on hero images ---------- */
  if (!reduce) {
    const par = $$("[data-parallax]");
    if (par.length) {
      const run = () => { par.forEach((el) => { const r = el.getBoundingClientRect(); const y = (r.top + r.height / 2 - innerHeight / 2) * -0.06; el.style.translate = `0 ${y.toFixed(1)}px`; }); };
      addEventListener("scroll", () => requestAnimationFrame(run), { passive: true }); run();
    }
  }
})();

/* Date range picker on "Gewenste data" (flatpickr, Dutch). Falls back to a plain text field if the library did not load. */
(function () {
  if (!window.flatpickr) return;
  document.querySelectorAll("[data-daterange]").forEach(function (el) {
    flatpickr(el, {
      mode: "range",
      locale: "nl",
      minDate: "today",
      dateFormat: "Y-m-d",
      altInput: true,
      altFormat: "j M Y",
      disableMobile: true,
      showMonths: window.innerWidth > 820 ? 2 : 1
    });
  });
})();
