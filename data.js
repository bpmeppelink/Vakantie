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
    highlight: "Sauna, biljart én kicker",
    personen: "12", slaapkamers: "?", bedden: "?", haard: "?", vrijstaand: "Ja, te zien op de foto's",
    extras: ["Sauna", "Biljart", "Kicker", "Hond mag mee"],
    feit: "Ligt rustig aan de bosrand. Het biljarttoernooi is dus al geregeld.",
    prijs: "",
    url: "https://www.ardenneresidences.com/nl/bestemming/manhay/groepsaccommodatie-manhay/a-ravir/",
    fotos: arFotos("ardenne-residences-manhay-holiday-houses-a-ravir-BMAN-03")
  },
  {
    id: "douce", nr: 2, naam: "Douce Heure", plaats: "Malmedy",
    kleur: "#2e86ab",
    highlight: "Binnenzwembad en sauna",
    personen: "13", slaapkamers: "?", bedden: "?", haard: "?", vrijstaand: "Ja, te zien op de foto's",
    extras: ["Binnenzwembad", "Sauna", "Kicker", "Uitzicht over de vallei"],
    feit: "Het zwembad is binnen, dus ook in januari gewoon te gebruiken. Vlak bij de Hoge Venen.",
    prijs: "",
    url: "https://www.ardenneresidences.com/nl/bestemming/malmedy/chalet-malmedy/douce-heure/",
    fotos: arFotos("ardenne-residences-malmedy-holiday-house-douce-heure---BMAL-14")
  },
  {
    id: "preforet", nr: 3, naam: "Préforêt", plaats: "Waimes",
    kleur: "#6a994e",
    highlight: "Open haard en een enorme tuin",
    personen: "14", slaapkamers: "?", bedden: "?", haard: "Ja", vrijstaand: "Lijkt van wel, check de site",
    extras: ["Open haard", "Overdekt terras", "Petanquebaan", "Honden welkom"],
    feit: "Landelijk huis aan de rand van het natuurpark Hoge Venen.",
    prijs: "",
    url: "https://www.ardenneresidences.com/nl/bestemming/waimes/vakantiehuis-waimes/preforet/",
    fotos: arFotos("ardenne-residences-waimes-holiday-house-preforet-BWAI-02")
  },
  {
    id: "lupo", nr: 4, naam: "Lupo", plaats: "Goyet (Gesves)",
    kleur: "#bc4b51",
    highlight: "Buitensauna midden in het bos",
    personen: "9", slaapkamers: "5", bedden: "3 tweepersoons, 2 eenpersoons, 1 stapelbed", haard: "Ja, houtkachel", vrijstaand: "Ja",
    extras: ["Buitensauna", "Houtkachel", "BBQ", "Doodlopend straatje"],
    feit: "Gerenoveerd huis met houten balken. Volgens gasten zitten er goede restaurants op loopafstand.",
    prijs: "",
    url: "https://www.villa-ardennen.nl/vakantiehuis/gesves-53402",
    fotos: vaFotos("vakantiewoning/7426", ["ca63b1b6-63cc-499d-8de7-716885bae070", "IMG_0037", "IMG_0159", "IMG_0071", "IMG_9974", "IMG_0016", "IMG_0051", "IMG_0052", "IMG_0063", "IMG_0067", "IMG_0069", "IMG_0114", "IMG_0118", "IMG_0151", "IMG_0154", "IMG_0158", "IMG_0033", "IMG_0017", "IMG_0089", "IMG_0077", "IMG_0078", "IMG_0027", "IMG_0160", "IMG_0022", "IMG_0107", "IMG_0102", "IMG_0143", "IMG_0147", "IMG_0141", "IMG_0043", "IMG_0057", "IMG_0138", "IMG_0124", "IMG_0121", "IMG_0070", "IMG_0072", "IMG_0105", "IMG_0111", "IMG_0119", "IMG_0003", "IMG_0001", "IMG_0002"].map(f => f + ".jpg"))
  },
  {
    id: "sophie", nr: 5, naam: "Sophie", plaats: "Coo (Stavelot)",
    kleur: "#8e5572",
    highlight: "Jacuzzi het hele jaar plus Finse sauna",
    personen: "9", slaapkamers: "5", bedden: "3 tweepersoons, 3 eenpersoons", haard: "Ja, houtkachel", vrijstaand: "Ja, te zien op de foto's",
    extras: ["Jacuzzi", "Finse sauna", "Houtkachel", "Zwembad (alleen zomer)"],
    feit: "Om de hoek van de watervallen van Coo. Beddengoed zelf meenemen.",
    prijs: "",
    url: "https://www.villa-ardennen.nl/vakantiehuis/trois-ponts-49801",
    fotos: vaFotos("vakantiehuis/803", ["3653", "3696", "3652", "3590", "3689", "3579", "3580", "3584", "3596", "3598", "3601", "3608", "3611", "3613", "3617", "3619", "3621", "3624", "3626", "3628", "3631", "3637", "3643", "3644", "3649", "3656", "3666", "3671", "3674", "3683", "3686", "3687", "3691", "3692", "3699", "3700"].map(f => "_MG_" + f + ".jpg"))
  },
  {
    id: "rotskam", nr: 6, naam: "Op de Rotskam", plaats: "Barvaux (Durbuy)",
    kleur: "#d1a10f",
    highlight: "Uitzicht over de vallei op een eigen landgoed",
    personen: "12", slaapkamers: "5", bedden: "5 tweepersoons, 1 eenpersoons", haard: "Ja, houtkachel", vrijstaand: "Ja, vrij gelegen op eigen landgoed",
    extras: ["5 badkamers", "Houtkachel", "Speelruimte", "Landgoed van 1 hectare"],
    feit: "Zes toiletten, dus nooit meer wachten. De golfbaan van Durbuy ligt op 1 km.",
    prijs: "",
    url: "https://www.villa-ardennen.nl/vakantiehuis/barvaux-69403",
    fotos: vaFotos("vakantiewoning/789", ["200", "214", "211", "182", "208", "189", "193", "ar4small", "190", "191", "192", "194", "195", "196", "197", "198", "199", "ar47", "213", "183", "184", "185", "186", "170", "171", "172", "173", "175", "176", "177", "178", "179", "180", "181", "187", "188", "212", "202", "203", "204", "205", "206", "207", "209"].map(f => (f.startsWith("ar") ? f : "VillaArdennen_WingmanAgency_EviBoonen_V1_Gecomprimeerd-" + f) + ".jpg"))
  },
  {
    id: "maredsous", nr: 7, naam: "Villa Maredsous", plaats: "Vallée de la Molignée",
    kleur: "#3d5a80",
    highlight: "Eigen bioscoop met echte bioscoopstoelen",
    personen: "14", slaapkamers: "6", bedden: "14 eenpersoonsbedden", haard: "Ja, houtkachel", vrijstaand: "Ja, op een eigen landgoed",
    extras: ["Privébioscoop", "Tafeltennis", "Houtkachel", "5 badkamers"],
    feit: "De Abdij van Maredsous, bekend van het bier, ligt om de hoek.",
    prijs: "",
    url: "https://www.villa-ardennen.nl/vakantiehuis/maredsous55371",
    fotos: vaFotos("vakantiewoning/808", ["2", "25", "29", "4", "30", "31", "32", "26", "28", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "27", "36", "35", "33", "34", "1", "5", "3"].map(f => "VillaArdennen(Dag3Villa2)_WingmanAgency_SenneLories_V1-" + f + ".jpg"))
  },
  {
    id: "warizy", nr: 8, naam: "Villa Warizy", plaats: "Warizy (Rendeux)",
    kleur: "#5f0f40",
    highlight: "Sauna en open haard, 100 meter van het bos",
    personen: "10", slaapkamers: "5", bedden: "?", haard: "Ja", vrijstaand: "Waarschijnlijk, check de site",
    extras: ["Sauna", "Open haard", "4 badkamers", "Hond mag mee"],
    feit: "250 m² en gasten geven het een 4,1 uit 140 beoordelingen. La Roche-en-Ardenne ligt om de hoek.",
    prijs: "",
    url: "https://www.belvilla.nl/be/100002843/?checkin=22%2F01%2F2027&checkout=25%2F01%2F2027",
    fotos: vrFotos("77000000/76130000/76122000/76121908", [["67ec21fa.jpg", "Buitenkant"], ["48dd2cf8.jpg", "Woonkamer"], ["aaef52c4.jpg", "Open haard"], ["83b93fd0.jpg", "Slaapkamer"], ["0bce21f4.jpg", "Entree"]]).concat(bvFotos("100002843", ["58891_lsr_2016092036998565424.jpg", "58891_lsr_2016092036970258851.jpg", "58891_lsr_2013052924529559919.jpg"]))
  },
  {
    id: "lierneux", nr: 9, naam: "Heuvelverblijf met vijver", plaats: "Lierneux",
    kleur: "#0f4c5c",
    highlight: "Speelkamer met biljart, airhockey, tafelvoetbal en tafeltennis",
    personen: "9", slaapkamers: "5", bedden: "?", haard: "Ja", vrijstaand: "Waarschijnlijk, check de site",
    extras: ["Biljart en airhockey", "Open haard", "Tuin met vijver", "4 badkamers"],
    feit: "400 m² op een heuvel met uitzicht op Baneux. De Baraque de Fraiture ligt op 5 km.",
    prijs: "",
    url: "https://www.belvilla.nl/be/100017903/?checkin=22%2F01%2F2027&checkout=25%2F01%2F2027",
    fotos: vrFotos("66000000/65570000/65569800/65569745", [["a7c70b46.jpg", "Buitenkant"], ["26f02157.jpg", "Woonkamer"], ["c034dd48.jpg", "Woonkamer"], ["bf2f4f43.jpg", "Keuken"], ["329cc7cf.jpg", "Tuin met vijver"]]).concat(bvFotos("100017903", ["214741_lsr_20140410539674472005.jpg", "214741_lsr_2014032730696677834.jpg", "214741_lsr_2014032730710957923.jpg"]))
  }
];

// Rondes: hoeveel huizen door, en hoe je stemt
const RONDES = [
  { nr: 1, titel: "De Kennismaking", uitleg: "Geef elk huis 1 tot 5 sterren", door: 5, soort: "sterren" },
  { nr: 2, titel: "De Duels", uitleg: "Kies per duel welk huis doorgaat", door: 3, soort: "duel" },
  { nr: 3, titel: "De Finale", uitleg: "Kies je winnaar", door: 1, soort: "kies", aantal: 1 }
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
  lupo: "Goyet, Gesves, België",
  sophie: "Coo, Stavelot, België",
  rotskam: "Barvaux-sur-Ourthe, Durbuy, België",
  maredsous: "Abbaye de Maredsous, Anhée, België",
  vresse: "Chairière, Vresse-sur-Semois, België",
  herbeumont: "Herbeumont, België",
  warizy: "Warizy, Rendeux, België",
  lierneux: "Lierneux, België"
};

// ---------- Prijzen (totaal all-in, zonder borg) ----------
// nachten: 2 = vrijdag t/m zondag, 3 = vrijdag t/m maandag. afwijkend: prijs geldt voor andere data dan 22 januari.
const PERSONEN = 5;
const PRIJZEN = {
  ravir: { totaal: 901.08, nachten: 2, periode: "vr 22 t/m zo 24 jan", noot: "Berekend voor 6 personen." },
  douce: { totaal: 1513.90, nachten: 2, periode: "vr 22 t/m zo 24 jan", noot: "Berekend voor 6 personen." },
  preforet: { totaal: 1320.20, nachten: 3, periode: "vr 21 t/m ma 24 jan 2028", afwijkend: true, noot: "Let op, dit is de prijs voor januari 2028, niet 2027." },
  lupo: { totaal: 901.90, nachten: 2, periode: "vr 11 t/m zo 13 dec", afwijkend: true, noot: "Let op, dit is de prijs voor 11 t/m 13 december, met €130 lastminutekorting. Januari nog opzoeken." },
  sophie: { totaal: 1041.90, nachten: 3, periode: "vr 22 t/m ma 25 jan", noot: "Borg €1.000 vooraf aan de eigenaar. Linnen zelf meenemen." },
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
function prijsLabel(h) {
  const p = prijsInfo(h);
  if (!p) return `<span class="pl onbekend">Prijs onbekend</span>`;
  return `<span class="pl"><b>${p.totaal}</b><i>voor</i><span class="nb n${p.nachten}">${p.nachten} nachten</span></span>`;
}
function nachtBadge(p, klein) {
  return `<span class="nb n${p.nachten}${klein ? " klein" : ""}">${p.nachten} nachten</span>`;
}
function kaartEmbed(h) { return "https://maps.google.com/maps?q=" + encodeURIComponent(h.kaart) + "&z=10&output=embed"; }
function kaartLink(h) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(h.kaart); }
