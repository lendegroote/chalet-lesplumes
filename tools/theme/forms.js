/* Real submit for the contact and aanvraag forms: sends every labelled field to WordPress (admin-ajax "clp_form"), which mails it and keeps a copy under "Berichten" in wp-admin. */
(function () {
  if (!window.CLP_FORM) return;
  document.querySelectorAll("form[data-clp-form]").forEach(function (form) {
    var hp = document.createElement("input");
    hp.name = "website_hp"; hp.tabIndex = -1; hp.autocomplete = "off"; hp.setAttribute("aria-hidden", "true");
    hp.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;opacity:0";
    form.appendChild(hp);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector(".btn"), label = btn.textContent;
      btn.disabled = true; btn.textContent = "Versturen...";
      var fields = [];
      form.querySelectorAll("label").forEach(function (l) {
        var el = Array.prototype.find.call(l.querySelectorAll("input,select,textarea"), function (x) { return x.type !== "hidden"; });
        if (el) fields.push({ label: (l.childNodes[0].textContent || "").trim(), value: el.value });
      });
      var fd = new FormData();
      fd.append("action", "clp_form");
      fd.append("page", location.pathname);
      fd.append("fields", JSON.stringify(fields));
      fd.append("website_hp", hp.value);
      fetch(CLP_FORM.url, { method: "POST", body: fd, credentials: "same-origin" })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || !j.success) throw new Error("fail");
          btn.textContent = "Bedankt, we nemen contact op";
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = label;
          alert("Versturen lukte niet. Probeer later opnieuw of mail ons rechtstreeks.");
        });
    });
  });
})();
