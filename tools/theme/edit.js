/* "Pagina bewerken": edit texts and photos on the page itself (logged-in editors only).
   Texts: elements with data-edit. Photos: img[data-edit-img], picked from the WordPress media library. */
(function () {
  if (!window.CLP_EDIT) return;
  var RICH = /^(P|BLOCKQUOTE|LI)$/;
  var editing = false, orig = new Map(), imgOrig = {}, bar;

  function isRich(el) { return RICH.test(el.tagName); }
  function value(el) {
    if (isRich(el)) return el.innerHTML.trim();
    return el.innerText.trim().replace(/\n+/g, "<br>");
  }
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  function start(e) {
    if (e) e.preventDefault();
    if (editing) return;
    editing = true;
    document.body.classList.add("clp-editing");
    document.querySelectorAll("[data-edit]").forEach(function (el) {
      if (!isRich(el)) el.innerHTML = esc(el.innerText.trim()).replace(/\n+/g, "<br>"); // undo word-split animation spans
      orig.set(el, value(el));
      el.setAttribute("contenteditable", isRich(el) ? "true" : "plaintext-only");
      el.setAttribute("spellcheck", "true");
    });
    document.querySelectorAll("[data-edit-img]").forEach(function (img) {
      var k = img.dataset.editImg;
      if (!(k in imgOrig)) imgOrig[k] = img.getAttribute("src");
    });
    document.addEventListener("click", onClick, true);
    showBar();
  }

  function onClick(e) {
    if (!editing || (bar && bar.contains(e.target))) return;
    var img = e.target.closest && e.target.closest("[data-edit-img]");
    if (img) { e.preventDefault(); e.stopPropagation(); pick(img.dataset.editImg); return; }
    if (e.target.closest && e.target.closest("a")) e.preventDefault(); // no navigating while editing
  }

  function pick(key) {
    var frame = wp.media({ title: "Kies een foto", button: { text: "Gebruik deze foto" }, library: { type: "image" }, multiple: false });
    frame.on("select", function () {
      var a = frame.state().get("selection").first().toJSON();
      var url = (a.sizes && (a.sizes["2048x2048"] || a.sizes.large || a.sizes.full) || a).url;
      document.querySelectorAll('[data-edit-img="' + key + '"]').forEach(function (img) { img.src = url; img.removeAttribute("srcset"); });
    });
    frame.open();
  }

  function showBar() {
    bar = document.createElement("div");
    bar.className = "clp-editbar";
    bar.innerHTML = '<span>Je bewerkt deze pagina. Klik op een tekst om te typen, of op een foto om ze te vervangen.</span>' +
      (CLP_EDIT.hasPrev ? '<button type="button" data-a="undo">Vorige versie terugzetten</button>' : "") +
      '<button type="button" data-a="cancel">Annuleren</button><button type="button" data-a="save" class="is-primary">Opslaan</button>';
    bar.addEventListener("click", function (e) {
      var a = e.target.dataset && e.target.dataset.a;
      if (a === "cancel") location.reload();
      if (a === "save") save();
      if (a === "undo" && confirm("De versie van vóór de laatste keer opslaan terugzetten?")) send({ undo: 1 });
    });
    document.body.appendChild(bar);
  }

  function save() {
    var edits = {};
    orig.forEach(function (before, el) { var now = value(el); if (now !== before) edits[el.dataset.edit] = now; });
    document.querySelectorAll("[data-edit-img]").forEach(function (img) {
      var k = img.dataset.editImg;
      if (img.getAttribute("src") !== imgOrig[k]) edits[k] = img.getAttribute("src");
    });
    if (!Object.keys(edits).length) { location.reload(); return; }
    send({ edits: JSON.stringify(edits) });
  }

  function send(extra) {
    var fd = new FormData();
    fd.append("action", "clp_save_edits"); fd.append("nonce", CLP_EDIT.nonce); fd.append("page", CLP_EDIT.page);
    Object.keys(extra).forEach(function (k) { fd.append(k, extra[k]); });
    bar.classList.add("is-busy");
    fetch(CLP_EDIT.url, { method: "POST", body: fd, credentials: "same-origin" })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.success) throw 0; location.reload(); })
      .catch(function () { bar.classList.remove("is-busy"); alert("Opslaan lukte niet. Probeer opnieuw."); });
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".clp-edit-toggle a, a[href='#clp-edit']");
    if (t) start(e);
  });
  if (location.hash === "#clp-edit") start();
})();
