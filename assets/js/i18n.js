/* Chalet Les Plumes: language switch (NL, FR, EN, DE).
   For now only the header is translated: menu, Contact button and the hero (title, intro, button) of each page.
   The rest of the site stays Dutch until the translations are in (Len, 18 Dec 2026).
   Language comes from ?lang=xx, then localStorage, else NL. */
(function () {
  const LANGS = ["nl", "fr", "en", "de"];
  const q = new URLSearchParams(location.search).get("lang");
  let lang = LANGS.includes(q) ? q : (localStorage.getItem("lp-lang") || "nl");
  if (!LANGS.includes(lang)) lang = "nl";
  if (q) localStorage.setItem("lp-lang", lang);

  const T = {
    "nav.home": { nl: "Home", fr: "Accueil", en: "Home", de: "Startseite" },
    "nav.bedrijven": { nl: "Voor bedrijven", fr: "Entreprises", en: "For businesses", de: "Für Unternehmen" },
    "nav.particulieren": { nl: "Voor particulieren", fr: "Particuliers", en: "Private stays", de: "Privatgäste" },
    "nav.plan": { nl: "Plan je bezoek", fr: "Planifier votre séjour", en: "Plan your stay", de: "Aufenthalt planen" },
    "nav.regio": { nl: "De regio", fr: "La région", en: "The region", de: "Die Region" },
    "nav.huis": { nl: "Het huis", fr: "La maison", en: "The house", de: "Das Haus" },
    "nav.contact": { nl: "Contact", fr: "Contact", en: "Contact", de: "Kontakt" },

    "home.h1": { nl: "Welkom bij<br>Chalet Les Plumes", fr: "Bienvenue au<br>Chalet Les Plumes", en: "Welcome to<br>Chalet Les Plumes", de: "Willkommen im<br>Chalet Les Plumes" },
    "home.p": {
      fr: "Les Plumes est un grand chalet élégant en Gaume, au bord de la Semois. Un lieu paisible pour des retraites, des ateliers ou des journées d’équipe, et un séjour charmant pour les familles ou les amis. Pour les groupes qui ont une mission, ou les hôtes qui veulent simplement profiter.",
      en: "Les Plumes is a spacious, stylish chalet in the Gaume, on the Semois. A quiet place for retreats, workshops or team days, and a charming stay for families or friends. For groups with a mission, or guests who simply want to enjoy.",
      de: "Les Plumes ist ein großes, stilvolles Chalet in der Gaume, an der Semois. Ein ruhiger Ort für Retreats, Workshops oder Teamtage und ein charmanter Aufenthalt für Familien oder Freunde. Für Gruppen mit einer Mission oder Gäste, die einfach genießen möchten."
    },
    "home.btn": { fr: "Demander plus d’infos", en: "Request more info", de: "Mehr Infos anfragen" },

    "bedrijven.h1": { fr: "De l’espace pour ralentir, approfondir et créer", en: "Room to slow down, go deeper and create", de: "Raum zum Entschleunigen, Vertiefen und Gestalten" },
    "bedrijven.p": {
      fr: "Organisez votre prochaine retraite, journée d’équipe ou offsite dans un cadre où le calme et l’espace sont au cœur.",
      en: "Plan your next retreat, team day or offsite in a setting where calm and space come first.",
      de: "Planen Sie Ihr nächstes Retreat, Ihren Teamtag oder Ihr Offsite an einem Ort, an dem Ruhe und Raum im Mittelpunkt stehen."
    },

    "particulieren.h1": { fr: "Un week-end en Gaume, au bord de la Semois", en: "A weekend away in the Gaume, on the Semois", de: "Ein Wochenende in der Gaume, an der Semois" },
    "particulieren.p": {
      fr: "Randonner, cuisiner, profiter : tout le confort et une vue à couper le souffle.",
      en: "Walking, cooking, enjoying: every comfort and a breathtaking view.",
      de: "Wandern, kochen, genießen: aller Komfort und ein atemberaubender Ausblick."
    },

    "huis.h1": { fr: "La maison", en: "The house", de: "Das Haus" },
    "huis.p": {
      fr: "Un chalet élégant en Gaume, au bord de la Semois, avec de la place pour 14 hôtes.",
      en: "A stylish chalet in the Gaume, on the Semois, with room for 14 guests.",
      de: "Ein stilvolles Chalet in der Gaume, an der Semois, mit Platz für 14 Gäste."
    },

    "events.h1": { fr: "Événements à Les Plumes", en: "Events at Les Plumes", de: "Veranstaltungen im Les Plumes" },
    "events.p": {
      fr: "Retraites, ateliers et journées d’équipe. Découvrez ce qui arrive bientôt, ou revivez les éditions passées.",
      en: "Retreats, workshops and team days. See what is coming up, or look back.",
      de: "Retreats, Workshops und Teamtage. Entdecken Sie, was bald stattfindet, oder blicken Sie zurück."
    },

    "contact.h1": { fr: "Contact", en: "Contact", de: "Kontakt" },
    "contact.p": {
      fr: "Une question sur un séjour, une retraite ou un événement d’entreprise ? Laissez un message, nous revenons vers vous au plus vite.",
      en: "Questions about a stay, a retreat or a company event? Leave a message and we will get back to you as soon as possible.",
      de: "Fragen zu einem Aufenthalt, einem Retreat oder einer Firmenveranstaltung? Hinterlassen Sie eine Nachricht, wir melden uns so schnell wie möglich."
    },
    "regio.h1": { fr: "Découvrez la Gaume", en: "Discover the Gaume", de: "Entdecken Sie die Gaume" },
    "regio.p": { fr: "Forêts et rivières, jolis villages et saveurs locales.", en: "Forests and rivers, charming villages and local flavours.", de: "Wälder und Flusslandschaften, schöne Dörfer und regionale Genüsse." },
    "contact.direct": { fr: "Les particuliers réservent directement via ce formulaire", en: "Private guests book directly through this form", de: "Privatgäste buchen direkt über dieses Formular" }
  };

  const t = (key, fallback) => (T[key] && T[key][lang]) || fallback;
  window.LP_LANG = lang;
  window.LP_LANGS = LANGS;
  window.lpT = t;
  window.lpSetLang = (l) => { localStorage.setItem("lp-lang", l); const u = new URL(location.href); u.searchParams.delete("lang"); location.href = u.href; };

  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t(el.dataset.i18n, null);
    if (v) el.innerHTML = v;
  });
})();
