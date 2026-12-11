// De huizen. Gegevens van de verhuursites (december 2026). "?" = staat niet op de site.
const VA = "https://www.villa-ardennen.nl/media/419/general/";
const AR = "https://images.ardenneresidences.com/";
const AE = "https://www.ardennes-etape.be/vakantiehuizen-ardennen/";

function arFotos(slug) {
  // hoofdfoto's 1 t/m 3 staan op de site; 4 t/m 16 proberen we, wat niet bestaat verdwijnt vanzelf
  const out = [];
  for (let n = 1; n <= 16; n++) {
    const f = slug + "-" + String(n).padStart(2, "0") + ".jpg";
    out.push({ src: AR + "highlight/" + f, alt: AR + "thumbnails/" + f, klein: AR + "thumbnails/" + f, gok: n > 3 });
  }
  return out;
}
function vaFotos(pad, files) {
  return files.map(f => ({
    src: VA + pad + "/afbeeldingen/1920x1080xfit@70/" + f,
    alt: VA + pad + "/afbeeldingen/600x400xcover@70@@/" + f,
    klein: VA + pad + "/afbeeldingen/600x400xcover@70@@/" + f
  }));
}
function bvFotos(id, files) {
  // zonder maatmap = origineel, het scherpst
  const B = "https://images.oyoroomscdn.com/uploads/hotel_image/" + id + "/";
  return files.map(f => ({ src: B + f, alt: B + "large/" + f, klein: B + "large/" + f }));
}
function lsrFotos(id, pre, stempels) {
  // Belvilla/Leisure-foto's (1920x1440), met de Belvilla-CDN als reserve
  return stempels.map(t => { const f = pre + "_lsr_" + t + ".jpg"; return { src: "https://cdn.leisure-group.net/photo/web/1920x1440/" + f, alt: "https://images.oyoroomscdn.com/uploads/hotel_image/" + id + "/" + f, klein: "https://cdn.leisure-group.net/photo/web/1920x1440/" + f }; });
}
function vrFotos(pad, items) {
  // Vrbo-foto's: scherp op elke maat, met label per ruimte
  const B = "https://media.vrbo.com/lodging/" + pad + "/";
  return items.map(([f, label]) => ({ src: B + f + "?impolicy=resizecrop&rw=1600&ra=fit", alt: B + f + "?impolicy=resizecrop&rw=598&ra=fit", klein: B + f + "?impolicy=resizecrop&rw=800&ra=fit", label }));
}
function aeFotos(pad, files) {
  // de vierkante "Carre"-versies zijn klein; de gewone FicheV2-versie is groter en scherper
  return files.map(f => { const groot = f.replace("FicheV2Carre", "FicheV2"); return { src: AE + pad + "/" + groot, alt: AE + pad + "/" + f, klein: AE + pad + "/" + groot }; });
}

const HUIZEN = [
  {
    id: "ravir", nr: 1, naam: "À Ravir", plaats: "Manhay",
    kleur: "#e4572e",
    highlight: "Sauna, biljart, pingpong én kicker",
    personen: "12", badkamers: "Minstens 2", slaapkamers: "6", bedden: "4 tweepersoons, 4 eenpersoons", haard: "Ja, houtkachel", vrijstaand: "Ja, te zien op de foto's",
    extras: ["Sauna (4 pers.)", "Biljart, pingpong en kicker", "Tuin van 5000 m²", "Gemetselde BBQ"],
    feit: "Rond terras in de tuin met tafel voor 12. Linnen zelf meenemen, één hond mag mee (€25).",
    prijs: "",
    score: "8,7 (189 reviews)",
    perceel: "Tuin van 5000 m²",
    ligging: "Vlak bij het bos in Manhay, met poort en eigen parkeerplaats",
    url: "https://www.ardenneresidences.com/nl/bestemming/manhay/groepsaccommodatie-manhay/a-ravir/",
    fotos: arFotos("ardenne-residences-manhay-holiday-houses-a-ravir-BMAN-03")
  },
  {
    id: "douce", nr: 2, naam: "Douce Heure", plaats: "Malmedy",
    kleur: "#2e86ab",
    highlight: "Binnenzwembad en sauna",
    personen: "13", badkamers: "3, plus toilet", slaapkamers: "7, in twee delen", bedden: "5 tweepersoons, 2 eenpersoons, 1 stapelbed", haard: "Ja", vrijstaand: "Ja, te zien op de foto's",
    extras: ["Binnenzwembad 27°C", "Infraroodsauna (6 pers.)", "Kicker", "Balkon met uitzicht"],
    feit: "Let op, het huis heeft een deel voor 9 en een deel voor 4 personen. Tussen de delen, en naar zwembad en sauna, loop je via buiten. Geen huisdieren.",
    prijs: "",
    bouwjaar: "1980",
    woonopp: "310 m²",
    perceel: "1500 m²",
    score: "9,3 (11 reviews)",
    ligging: "Rustig op de heuvel boven een klein dorp, 10 km van Malmedy en 20 km van de Hoge Venen",
    url: "https://www.ardenneresidences.com/nl/bestemming/malmedy/chalet-malmedy/douce-heure/",
    fotos: arFotos("ardenne-residences-malmedy-holiday-house-douce-heure---BMAL-14")
  },
  {
    id: "preforet", nr: 3, naam: "Préforêt", plaats: "Waimes",
    kleur: "#6a994e",
    highlight: "Open haard en een tuin van 2500 m²",
    letop: "Let op, de eigenaar woont onder hetzelfde dak",
    personen: "14", badkamers: "4, plus 2 toiletten", slaapkamers: "5", bedden: "2 tweepersoons, 8 eenpersoons, 2 slaapbanken", haard: "Ja", vrijstaand: "Nee, halfopen",
    extras: ["Open haard", "Overdekt terras", "Petanque en badminton", "Gasbarbecue"],
    feit: "Ingericht als een oud jachtpaviljoen. Twee honden mogen mee (€25 per hond).",
    prijs: "",
    bouwjaar: "Renovatie 2000",
    woonopp: "250 m²",
    perceel: "2500 m²",
    score: "8,7 (40 reviews)",
    ligging: "Landelijk aan de rand van natuurpark Hoge Venen",
    url: "https://www.ardenneresidences.com/nl/bestemming/waimes/vakantiehuis-waimes/preforet/",
    fotos: arFotos("ardenne-residences-waimes-holiday-house-preforet-BWAI-02")
  },
  {
    id: "rotskam", nr: 4, naam: "Op de Rotskam", plaats: "Barvaux (Durbuy)",
    kleur: "#d1a10f",
    highlight: "Uitzicht over de vallei op een eigen landgoed",
    personen: "12", badkamers: "5", slaapkamers: "5", bedden: "5 tweepersoons (180 cm), 2 eenpersoons", haard: "Ja, houtkachel", vrijstaand: "Ja, vrij gelegen",
    extras: ["5 badkamers", "Houtkachel", "Speelruimte", "Landgoed van 1 hectare"],
    feit: "Topklasse volgens de verhuurder, 100% privacy. Twee honden mogen mee.",
    prijs: "",
    perceel: "10.000 m²",
    score: "9,1 (36 reviews)",
    ligging: "Vrij in een natuurgebied, uitzicht over de vallei en eigen bos, golf op 1 km",
    woonopp: "Living 65 m²",
    url: "https://www.villa-ardennen.nl/vakantiehuis/barvaux-69403",
    fotos: vaFotos("vakantiewoning/789", ["200", "214", "211", "182", "208", "189", "193", "ar4small", "190", "191", "192", "194", "195", "196", "197", "198", "199", "ar47", "213", "183", "184", "185", "186", "170", "171", "172", "173", "175", "176", "177", "178", "179", "180", "181", "187", "188", "212", "202", "203", "204", "205", "206", "207", "209"].map(f => (f.startsWith("ar") ? f : "VillaArdennen_WingmanAgency_EviBoonen_V1_Gecomprimeerd-" + f) + ".jpg"))
  },
  {
    id: "maredsous", nr: 5, naam: "Villa Maredsous", plaats: "Vallée de la Molignée",
    kleur: "#3d5a80",
    highlight: "Eigen bioscoop met echte bioscoopstoelen",
    personen: "14", badkamers: "5, plus wastafel op elke kamer", slaapkamers: "6", bedden: "14 eenpersoons, geen tweepersoonsbedden (5 kamers met 2, 1 kamer met 4)", haard: "Ja, houtkachel", vrijstaand: "Ja, op een eigen landgoed",
    extras: ["Privébioscoop", "Tafeltennis", "Houtkachel", "5 badkamers"],
    feit: "Eigen bioscoop en een eettafel voor 14. Twee honden mogen mee. Abdij van Maredsous om de hoek.",
    prijs: "",
    score: "8,8 (4 reviews)",
    ligging: "Royaal landgoed midden in de natuur bij Maredsous, Vallée de la Molignée",
    url: "https://www.villa-ardennen.nl/vakantiehuis/maredsous55371",
    fotos: vaFotos("vakantiewoning/808", ["2", "25", "29", "4", "30", "31", "32", "26", "28", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "27", "36", "35", "33", "34", "1", "5", "3"].map(f => "VillaArdennen(Dag3Villa2)_WingmanAgency_SenneLories_V1-" + f + ".jpg"))
  },
  {
    id: "warizy", nr: 6, naam: "Villa Warizy", plaats: "Warizy (Rendeux)",
    kleur: "#5f0f40",
    highlight: "Sauna en open haard, 100 meter van het bos",
    personen: "10", badkamers: "4, één met ligbad", slaapkamers: "5, allemaal op de 1e etage", bedden: "1 tweepersoons, 8 eenpersoons", haard: "Ja", vrijstaand: "Ja, villa",
    extras: ["Sauna met douche", "Open haard", "Tuin met BBQ", "Fietsenberging"],
    feit: "Sauna met eigen douche, tuin met BBQ en een woonkeuken. Château de La Roche, het Bastogne-museum en het stuwmeer van Nisramont liggen in de buurt.",
    prijs: "",
    woonopp: "250 m²",
    score: "8,2 (140 reviews)",
    ligging: "100 m van het bos, in de buurt van La Roche-en-Ardenne",
    url: "https://www.belvilla.nl/be/100002843/?checkin=22%2F01%2F2027&checkout=25%2F01%2F2027",
    fotos: vrFotos("77000000/76130000/76122000/76121908", [["67ec21fa.jpg", "Buitenkant"], ["48dd2cf8.jpg", "Woonkamer"], ["aaef52c4.jpg", "Open haard"], ["83b93fd0.jpg", "Slaapkamer"], ["0bce21f4.jpg", "Entree"]]).concat(lsrFotos("100002843", "58891", ["2013052924529559919", "2016092036998565424", "2016092036940477758", "2016092036995291600", "2016092036982659270", "2016092036970258851", "2013052924476120463", "2016092036931907390", "2016092037005020240", "2016092036923289706", "2016092036943422806", "2016092036988985320", "2016092036979491815", "2016092036964176606", "2016092036958132197", "2016092036955149242", "2016092036946359629", "2016092036904690153", "2016092036907158669", "2016092036914903305", "2016092036926141186", "2016092037008479663", "2016092037012318905", "2016092036952276905", "2016092037001853634", "2016092036976368271", "2016092036967218533", "2016092036973281410", "2016092036985860517", "2025062051811290410", "2025062051815079545", "2025062051815942874", "2025062051816901979", "2025062051805268042", "2025062051810974337", "2025062051819116684", "2025062051805944086", "2025062051811270472", "2025062051805864752", "2025062051819762859"]))
  },
  {
    id: "lierneux", nr: 7, naam: "Heuvelverblijf met vijver", plaats: "Lierneux",
    kleur: "#0f4c5c",
    highlight: "Speelkamer met biljart, airhockey, tafelvoetbal en tafeltennis",
    personen: "9", badkamers: "4, plus aparte toiletten", slaapkamers: "5, één beneden en vier boven", bedden: "Mix van 2- en 1-persoons, aantallen niet vermeld", haard: "Ja", vrijstaand: "Ja, vrij op een heuvel",
    extras: ["Biljart en airhockey", "Open haard", "Tuin met vijver", "Twee woonkamers"],
    feit: "Twee woonkamers, grote tuin met vijver en BBQ. Winkels op 2,5 km, restaurants op 7 km.",
    score: "8,6 (99 reviews)",
    prijs: "",
    woonopp: "400 m²",
    ligging: "Op een heuvel met uitzicht op Baneux, 5 km van de Baraque de Fraiture (wandelen, skiën)",
    url: "https://www.belvilla.nl/be/100017903/?checkin=22%2F01%2F2027&checkout=25%2F01%2F2027",
    fotos: vrFotos("66000000/65570000/65569800/65569745", [["a7c70b46.jpg", "Buitenkant"], ["26f02157.jpg", "Woonkamer"], ["c034dd48.jpg", "Woonkamer"], ["bf2f4f43.jpg", "Keuken"], ["329cc7cf.jpg", "Tuin met vijver"]]).concat(lsrFotos("100017903", "214741", ["20140410539674472005", "2014032730696677834", "2014032730710957923", "2014032730770576152", "2014032730681257981", "2014032730619515150", "20140410537144085133", "20140410539765867318", "201403172713766704380", "2014032730799851901", "2014032633989357898", "2014032730785436848", "2014032730635165409", "20140410539751281099", "20140410536692982083", "2014032730726550958", "2014032730650341651", "2014032730815032838", "20140410541732232242", "2014032730830661993", "20140410541653761826", "2014032730844766180", "2014032730666223114", "20150611126700857654", "20140410539807590668", "2014032730755326758", "2014032730740528653", "2014032730859409883", "2014032730874719213", "20140410539793475478", "20150611126700305023", "20140410541827141499", "20140410539659080094", "20140410539705178140", "20140410541797330944", "20140410539823881590", "2019012856339286098", "2019012856340173308", "2019012856328093598", "2019012856334722632"]))
  }
];

// Rondes: hoeveel huizen door, en hoe je stemt
const RONDES = [
  { nr: 1, titel: "De Kennismaking", uitleg: "Geef elk huis 1 tot 5 sterren", door: 5, soort: "sterren" },
  { nr: 2, titel: "De Duels", uitleg: "Kies per duel welk huis doorgaat", door: 3, soort: "duel" },
  { nr: 3, titel: "De Finale", uitleg: "Zet de finalisten op volgorde, je favoriet eerst", door: 1, soort: "kies", aantal: 3 }
];

// Live verbinding via een publieke MQTT-server (geen account nodig)
const BROKERS = ["wss://broker.hivemq.com:8884/mqtt", "wss://test.mosquitto.org:8081/mqtt"];
const TOPIC = code => "ardennenquiz-bpm/v1/" + code;

// Kies k foto's verspreid over de hele galerij (daar zitten alle ruimtes tussen)
function verspreid(fotos, k) {
  if (fotos.length <= k) return fotos.slice();
  const echte = fotos.filter(f => !f.gok), gok = fotos.filter(f => f.gok);
  if (echte.length < k && gok.length) return echte.concat(gok).slice(0, k);
  return Array.from({ length: k }, (_, i) => fotos[Math.round(i * (fotos.length - 1) / (k - 1))]);
}
function tegel(f) {
  const k = f.klein || f.src;
  const fout = f.alt && f.alt !== k ? `if(this.dataset.f!=1){this.dataset.f=1;this.src='${f.alt}'}else{this.parentNode.remove()}` : `this.parentNode.remove()`;
  return `<img src="${k}" loading="lazy" referrerpolicy="no-referrer" onerror="${fout}">${f.label ? `<span class="lbl">${f.label}</span>` : ""}`;
}
function img(f, cls) {
  const alt = f.alt ? ` onerror="if(this.dataset.f!=1){this.dataset.f=1;this.src='${f.alt}'}else{this.classList.add('weg')}"` : ` onerror="this.classList.add('weg')"`;
  return `<img class="${cls || ""}" src="${f.src}" loading="lazy" referrerpolicy="no-referrer"${alt}>`;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ---------- Ligging (voor het kaartje) ----------
const LIGGING = {
  ravir: "Manhay, België",
  douce: "Malmedy, België",
  preforet: "Waimes, België",
  rotskam: "Barvaux-sur-Ourthe, Durbuy, België",
  maredsous: "Abbaye de Maredsous, Anhée, België",
  vresse: "Chairière, Vresse-sur-Semois, België",
  herbeumont: "Herbeumont, België",
  warizy: "Warizy, Rendeux, België",
  lierneux: "Lierneux, België"
};

// ---------- Prijzen (totaal all-in, zonder borg) ----------
// nachten: 2 = vrijdag t/m zondag, 3 = vrijdag t/m maandag. afwijkend: prijs geldt voor andere data dan 22 januari.
const PERSONEN = 6;
const PRIJZEN = {
  ravir: { totaal: 1017.14, nachten: 3, periode: "vr 22 t/m ma 25 jan" },
  douce: { totaal: 1638.55, nachten: 3, periode: "vr 22 t/m ma 25 jan" },
  preforet: { totaal: 1320.20, nachten: 3, periode: "vr 22 t/m ma 25 jan" },
  rotskam: { totaal: 1440.90, nachten: 3, periode: "vr 22 t/m ma 25 jan", noot: "Borg €600. Linnen zelf meenemen." },
  maredsous: { totaal: 1475.90, nachten: 3, periode: "vr 22 t/m ma 25 jan", noot: "Energie komt er nog bij, verrekend met de borg van €900. Linnen zelf meenemen." },
  warizy: { totaal: 872, nachten: 3, periode: "vr 22 t/m ma 25 jan", noot: "Met gratis annuleren tot 10 dec. en kortingscode BV2027." },
  lierneux: { totaal: 854, nachten: 3, periode: "vr 22 t/m ma 25 jan", noot: "Met gratis annuleren tot 10 dec. en kortingscode BV2027." }
};

HUIZEN.forEach(h => { h.kaart = LIGGING[h.id]; h.prijsData = PRIJZEN[h.id] || null; });

function euro(n) { return "€" + Math.round(n).toLocaleString("nl-NL"); }
function prijsInfo(h) {
  const p = h.prijsData;
  if (!p) return null;
  return { totaal: euro(p.totaal), nachten: p.nachten, nachtTekst: p.nachten + " nachten", periode: p.periode, pp: euro(p.totaal / PERSONEN), nacht: euro(p.totaal / p.nachten), noot: p.noot || "", afwijkend: !!p.afwijkend };
}
// Standaard opmerkingen in ronde 1 (max 3 per huis, niet verplicht)
const OPMERKINGEN = ["Te duur", "Te klein", "Liever 3 nachten", "Ziet er ongezellig uit", "Te ver rijden", "Mooie ligging", "Gezellige woonkamer", "Top prijs-kwaliteit", "Wellness top", "Geen open haard, jammer"];
// Groot, opvallend prijslabel: totaal voor de hele woning + aantal nachten
function letOp(h) {
  return h.letop ? `<div class="letop">⚠️ ${esc(h.letop)}</div>` : "";
}
function specLijst(h) {
  return [["Slaapkamers", h.slaapkamers], ["Badkamers", h.badkamers || "?"], ["Bedden", h.bedden], ["Open haard", h.haard], ["Vrijstaand", h.vrijstaand], ["Max. personen", h.personen], h.woonopp && ["Woonopp.", h.woonopp], h.perceel && ["Perceel", h.perceel], h.bouwjaar && ["Bouwjaar", h.bouwjaar], h.ligging && ["Ligging", h.ligging]].filter(Boolean);
}
function scoreBadge(h) {
  if (!h.score) return "";
  const m = h.score.match(/^([\d,]+)(?: \/ (\d+))?\s*\((\d+)/);
  if (!m) return `<div class="rscore"><b>★ ${esc(h.score)}</b></div>`;
  return `<div class="rscore"><b>★ ${m[1]}<i>/${m[2] || 10}</i></b><small>${m[3]} reviews</small></div>`;
}
function scoreSticker(h) {
  if (!h.score) return "";
  const m = h.score.match(/^([\d,]+)(?: \/ (\d+))?/);
  return m ? `<span class="sticker">★ ${m[1]}<i>/${m[2] || 10}</i></span>` : "";
}
function slaapBlok(h) {
  return `<div class="slaap"><div><span>🛏️ Slaapkamers</span><b>${esc(h.slaapkamers === "?" ? "Onbekend" : h.slaapkamers)}</b></div><div><span>🛌 Bedden</span><b>${esc(h.bedden === "?" ? "Onbekend" : h.bedden)}</b></div></div>`;
}
function prijsLabel(h) {
  const p = prijsInfo(h);
  if (!p) return `<span class="pl onbekend">Prijs onbekend</span>`;
  return `<span class="pl"><b>${p.totaal}</b><i>voor</i><span class="nb n${p.nachten}">${p.nachten} nachten</span><span class="pp">${p.pp} p.p.</span></span>`;
}
function nachtBadge(p, klein) {
  return `<span class="nb n${p.nachten}${klein ? " klein" : ""}">${p.nachten} nachten</span>`;
}
function kaartEmbed(h) { return "https://maps.google.com/maps?q=" + encodeURIComponent(h.kaart) + "&z=10&output=embed"; }
function routeLink(h) { return "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent("Groningen, Nederland") + "&destination=" + encodeURIComponent(h.kaart) + "&travelmode=driving"; }
function kaartLink(h) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(h.kaart); }
