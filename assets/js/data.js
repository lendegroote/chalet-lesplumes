/* Events collection.
   Stand-in for the future WordPress CMS collection (one entry = one event page).
   Fields map 1:1 to future custom fields: slug, status, title, dates, short, image, photos, intro, body, program, price, host, spots.
   Titles, dates and short texts come from the Figma design; the rest is written from the Airbnb listing. Prices are "Op aanvraag" until known.
   All events are EXAMPLES (placeholders): Veerle and Arin will enter their own events in WordPress. Upcoming dates in 2027, past ones in 2026 (Len, 20 Dec 2026). */
window.EVENTS = [
  {
    slug: "inner-stillness",
    status: "upcoming",
    title: "Inner Stillness Event",
    dates: "21 – 23 mei 2027",
    short: "Een driedaagse stilte-ervaring met dagelijkse yogasessies, begeleide meditaties en vegetarische maaltijden. Kom thuis in jezelf, in een omgeving die rust ademt.",
    image: "assets/retreat1.jpg",
    photos: ["assets/retreat1.jpg", "assets/gallery3.jpg", "assets/gallery1.jpg"],
    type: "Retreat",
    spots: "Max. 14 deelnemers",
    price: "Op aanvraag",
    host: null,
    intro: "Drie dagen om stil te worden. Elke dag yoga en begeleide meditatie, met vegetarische maaltijden samen aan tafel.",
    body: ["Tussen de sessies is er tijd voor jezelf: in de tuin aan de Semois, in een van de salons met open haard of in de sauna."],
    program: []
  },
  {
    slug: "creative-flow",
    status: "upcoming",
    title: "Creative Flow Weekend",
    dates: "9 – 11 juli 2027",
    short: "Verbind met je creativiteit via intuïtief schilderen, natuurwandelingen en journaling. Geen ervaring nodig, wel zin in expressie en plezier.",
    image: "assets/retreat2.jpg",
    photos: ["assets/retreat2.jpg", "assets/gallery2.jpg", "assets/gallery4.jpg"],
    type: "Workshop",
    spots: "Max. 12 deelnemers",
    price: "Op aanvraag",
    host: null,
    intro: "Een weekend schilderen, wandelen en schrijven, zonder druk en zonder ervaring nodig.",
    body: ["Je werkt in de lichte, open ruimtes van het huis en trekt erop uit in de Gaume. 's Avonds is er de vuurplaats in de tuin."],
    program: []
  },
  {
    slug: "reset-recharge",
    status: "upcoming",
    title: "Reset & Recharge for Teams",
    dates: "16 – 17 september 2027",
    short: "Een tweedaagse offsite voor kleine teams (4–10 personen) met focus op communicatie, stressregulatie en samenwerking. Coaching, beweging en stilte in balans.",
    image: "assets/retreat3.jpg",
    photos: ["assets/retreat3.jpg", "assets/bedrijven.jpg", "assets/gallery5.jpg"],
    type: "Teamoffsite",
    spots: "4 tot 10 personen",
    price: "Op aanvraag",
    host: null,
    intro: "Twee dagen weg van het kantoor, om als team beter samen te werken.",
    body: ["Coaching rond communicatie en stress wisselt af met beweging en stilte. Het huis biedt een salon met beamer, een bureau en veel plekken om in kleine groepjes te praten."],
    program: []
  },
  {
    slug: "inner-stillness-2026",
    status: "past",
    title: "Inner Stillness Event",
    dates: "19 – 21 juni 2026",
    short: "Een driedaagse stilte-ervaring met dagelijkse yogasessies, begeleide meditaties en vegetarische maaltijden.",
    image: "assets/gallery3.jpg",
    photos: ["assets/gallery3.jpg", "assets/gallery1.jpg", "assets/gallery5.jpg"],
    type: "Retreat", spots: "Max. 14 deelnemers", price: "", host: null,
    intro: "Drie dagen yoga, meditatie en stilte in de Gaume.",
    body: ["Met vegetarische maaltijden samen aan tafel en tijd voor jezelf in de tuin aan de Semois."],
    program: []
  },
  {
    slug: "reset-recharge-2026",
    status: "past",
    title: "Reset & Recharge for Teams",
    dates: "3 – 4 september 2026",
    short: "Een tweedaagse offsite voor kleine teams (4–10 personen) met focus op communicatie, stressregulatie en samenwerking.",
    image: "assets/memory.jpg",
    photos: ["assets/memory.jpg", "assets/retreat3.jpg", "assets/bedrijven.jpg"],
    type: "Teamoffsite", spots: "4 tot 10 personen", price: "", host: null,
    intro: "Twee dagen coaching, beweging en stilte voor een klein team.",
    body: ["Weg van het kantoor, met tijd om echt naar elkaar te luisteren."],
    program: []
  },
  {
    slug: "creative-flow-2026",
    status: "past",
    title: "Creative Flow Weekend",
    dates: "10 – 12 juli 2026",
    short: "Intuïtief schilderen, natuurwandelingen en journaling. Geen ervaring nodig, wel zin in expressie en plezier.",
    image: "assets/gallery2.jpg",
    photos: ["assets/gallery2.jpg", "assets/gallery4.jpg", "assets/particulieren.jpg"],
    type: "Workshop", spots: "Max. 12 deelnemers", price: "", host: null,
    intro: "Een weekend schilderen, wandelen en schrijven in de Gaume.",
    body: ["Zonder druk en zonder ervaring nodig, met 's avonds de vuurplaats in de tuin."],
    program: []
  },
  {
    slug: "winter-retreat-2026",
    status: "past",
    title: "Winterretreat aan de Semois",
    dates: "13 – 15 februari 2026",
    short: "Een weekend yoga, wandelen langs de Semois en opwarmen in de sauna, met lange avonden bij de kachel.",
    image: "assets/fotos-dec2026/13-sauna-rustruimte.jpg",
    photos: ["assets/fotos-dec2026/13-sauna-rustruimte.jpg", "assets/fotos-dec2026/08-zwanen-op-de-semois.jpg", "assets/fotos-dec2026/07-vuurplaats-bij-avondlicht.jpg"],
    type: "Retreat", spots: "Max. 14 deelnemers", price: "", host: null,
    intro: "Een weekend yoga, wandelen en sauna in de winterse Gaume.",
    body: ["Overdag de natuur in langs de Semois, 's avonds warm binnen bij de kachel of in de sauna."],
    program: []
  }
];

/* Spaces of the house (Het huis overview). Source: Airbnb listing 728986166377054024 (single source of truth).
   Bedroom numbers and photos follow the Airbnb photo tour. */
window.SPACES = [
  { name: "Keuken en bar", group: "Leven", icon: "utensils", photo: "assets/fotos-dec2026/05-doorkijk-naar-keuken.jpg", specs: ["Gelijkvloers", "Met salon en open haard", "Rustigste deel van het huis"] },
  { name: "Keuken eerste verdiep", group: "Leven", icon: "utensils", photo: "assets/gallery1.jpg", specs: ["Volledig uitgerust", "Philips espressomachine", "Servies van keramist Lampecco"] },
  { name: "Salon met leemkachel", group: "Leven", icon: "home", photo: "assets/particulieren.jpg", specs: ["Eerste verdiep", "Leeshoek en spelletjeshoek"] },
  { name: "Tweede verdiep", group: "Leven", icon: "sun", photo: "assets/gallery3.jpg", specs: ["Salon met beamer", "Bureau", "Speelkamer met boeken en spelletjes"] },
  { name: "Slaapkamer 1", group: "Slapen", icon: "bed", photo: "assets/fotos-dec2026/04-slaapkamer.jpg", specs: ["Gelijkvloers", "2 eenpersoonsbedden", "Gedeelde badkamers"] },
  { name: "Slaapkamer 2", group: "Slapen", icon: "bed", photo: "assets/rooms/slaapkamer-2.jpg", specs: ["Gelijkvloers", "2 eenpersoonsbedden", "Gedeelde badkamers"] },
  { name: "Slaapkamer 3", group: "Slapen", icon: "bed", photo: "assets/rooms/slaapkamer-3.jpg", specs: ["Gelijkvloers", "2 eenpersoonsbedden", "Gedeelde badkamers"] },
  { name: "Slaapkamer 4", group: "Slapen", icon: "bed", photo: "assets/rooms/slaapkamer-4.jpg", specs: ["Eerste verdiep", "2 twijfelaars"] },
  { name: "Slaapkamer 5", group: "Slapen", icon: "bed", photo: "assets/rooms/slaapkamer-5.jpg", specs: ["Eerste verdiep", "Kingsize bed", "Eigen badkamer"] },
  { name: "Slaapkamer 6", group: "Slapen", icon: "bed", photo: "assets/rooms/slaapkamer-6.jpg", specs: ["Eerste verdiep", "Kingsize bed en stapelbed", "Eigen badkamer"] },
  { name: "Grote badkamer", group: "Slapen", icon: "bath", photo: "assets/gallery5.jpg", specs: ["Eerste verdiep", "Bad en douche"] },
  { name: "Finse sauna", group: "Wellness", icon: "flame", photo: "assets/fotos-dec2026/16-sauna-binnen-staand.jpg", specs: ["Nieuw", "Badjassen en handdoeken"] },
  { name: "Terras", group: "Buiten", icon: "sun", photo: "assets/hero.jpg", specs: ["Eerste verdiep", "Gasbarbecue", "Buiteneethoek"] },
  { name: "Tuin aan de Semois", group: "Buiten", icon: "tree", photo: "assets/bedrijven.jpg", specs: ["Kampvuur met driepikkel en dutch oven", "Hangmat en kajak", "Pingpong en speeltuin"] },
  { name: "Tent aan het water", group: "Buiten", icon: "tent", photo: "assets/fotos-dec2026/18-tent-aan-het-water-staand.jpg", specs: ["Ruime belltent aan de oever", "Geschikt voor yoga en meditatie", "Met zicht op de Semois"] }
];
