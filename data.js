// De 9 huizen. Gegevens van de verhuursites (december 2026). "?" = staat niet op de site.
const VA = "https://www.villa-ardennen.nl/media/419/general/";
const AR = "https://images.ardenneresidences.com/";
const AE = "https://www.ardennes-etape.be/vakantiehuizen-ardennen/";

function arFotos(slug) {
  // hoofdfoto groot, daarna de rest (eerst groot proberen, anders klein)
  return [1, 2, 3].map(n => {
    const f = slug + "-0" + n + ".jpg";
    return { src: AR + "highlight/" + f, alt: AR + "thumbnails/" + f };
  });
}
function vaFotos(pad, files) {
  return files.map(f => ({
    src: VA + pad + "/afbeeldingen/1920x1080xfit@70/" + f,
    alt: VA + pad + "/afbeeldingen/600x400xcover@70@@/" + f
  }));
}
function aeFotos(pad, files) {
  return files.map(f => ({ src: AE + pad + "/" + f, alt: "" }));
}

const HUIZEN = [
  {
    id: "ravir", nr: 1, naam: "À Ravir", plaats: "Manhay",
    kleur: "#e4572e",
    highlight: "Sauna, biljart én kicker",
    personen: "12", slaapkamers: "?", bedden: "?", haard: "?", vrijstaand: "?",
    extras: ["Sauna", "Biljart", "Kicker", "Hond mag mee"],
    feit: "Ligt rustig aan de bosrand. Het biljarttoernooi is dus al geregeld.",
    prijs: "Niet op de site, navragen",
    url: "https://www.ardenneresidences.com/nl/bestemming/manhay/groepsaccommodatie-manhay/a-ravir/",
    fotos: arFotos("ardenne-residences-manhay-holiday-houses-a-ravir-BMAN-03")
  },
  {
    id: "douce", nr: 2, naam: "Douce Heure", plaats: "Malmedy",
    kleur: "#2e86ab",
    highlight: "Binnenzwembad en sauna",
    personen: "13", slaapkamers: "?", bedden: "?", haard: "?", vrijstaand: "?",
    extras: ["Binnenzwembad", "Sauna", "Kicker", "Uitzicht over de vallei"],
    feit: "Het zwembad is binnen, dus ook in januari gewoon te gebruiken. Vlak bij de Hoge Venen.",
    prijs: "Niet op de site, navragen",
    url: "https://www.ardenneresidences.com/nl/bestemming/malmedy/chalet-malmedy/douce-heure/",
    fotos: arFotos("ardenne-residences-malmedy-holiday-house-douce-heure---BMAL-14")
  },
  {
    id: "preforet", nr: 3, naam: "Préforêt", plaats: "Waimes",
    kleur: "#6a994e",
    highlight: "Open haard en een enorme tuin",
    personen: "14", slaapkamers: "?", bedden: "?", haard: "Ja", vrijstaand: "?",
    extras: ["Open haard", "Overdekt terras", "Petanquebaan", "Honden welkom"],
    feit: "Landelijk huis aan de rand van het natuurpark Hoge Venen.",
    prijs: "Niet op de site, navragen",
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
    prijs: "Niet op de site, navragen",
    url: "https://www.villa-ardennen.nl/vakantiehuis/gesves-53402",
    fotos: vaFotos("vakantiewoning/7426", ["ca63b1b6-63cc-499d-8de7-716885bae070.jpg", "IMG_0037.jpg", "IMG_0159.jpg", "IMG_0071.jpg", "IMG_9974.jpg", "IMG_0016.jpg"])
  },
  {
    id: "sophie", nr: 5, naam: "Sophie", plaats: "Coo (Stavelot)",
    kleur: "#8e5572",
    highlight: "Jacuzzi het hele jaar plus Finse sauna",
    personen: "9", slaapkamers: "5", bedden: "3 tweepersoons, 3 eenpersoons", haard: "Ja, houtkachel", vrijstaand: "?",
    extras: ["Jacuzzi", "Finse sauna", "Houtkachel", "Zwembad (alleen zomer)"],
    feit: "Om de hoek van de watervallen van Coo. Beddengoed zelf meenemen.",
    prijs: "Niet op de site, navragen",
    url: "https://www.villa-ardennen.nl/vakantiehuis/trois-ponts-49801",
    fotos: vaFotos("vakantiehuis/803", ["_MG_3653.jpg", "_MG_3696.jpg", "_MG_3652.jpg", "_MG_3590.jpg", "_MG_3689.jpg", "_MG_3579.jpg"])
  },
  {
    id: "rotskam", nr: 6, naam: "Op de Rotskam", plaats: "Barvaux (Durbuy)",
    kleur: "#d1a10f",
    highlight: "Uitzicht over de vallei op een eigen landgoed",
    personen: "12", slaapkamers: "5", bedden: "5 tweepersoons, 1 eenpersoons", haard: "Ja, houtkachel", vrijstaand: "Ja",
    extras: ["5 badkamers", "Houtkachel", "Speelruimte", "Landgoed van 1 hectare"],
    feit: "Zes toiletten, dus nooit meer wachten. De golfbaan van Durbuy ligt op 1 km.",
    prijs: "Niet op de site, navragen",
    url: "https://www.villa-ardennen.nl/vakantiehuis/barvaux-69403",
    fotos: vaFotos("vakantiewoning/789", ["VillaArdennen_WingmanAgency_EviBoonen_V1_Gecomprimeerd-200.jpg", "VillaArdennen_WingmanAgency_EviBoonen_V1_Gecomprimeerd-214.jpg", "VillaArdennen_WingmanAgency_EviBoonen_V1_Gecomprimeerd-211.jpg", "VillaArdennen_WingmanAgency_EviBoonen_V1_Gecomprimeerd-182.jpg", "VillaArdennen_WingmanAgency_EviBoonen_V1_Gecomprimeerd-208.jpg", "VillaArdennen_WingmanAgency_EviBoonen_V1_Gecomprimeerd-189.jpg"])
  },
  {
    id: "maredsous", nr: 7, naam: "Villa Maredsous", plaats: "Vallée de la Molignée",
    kleur: "#3d5a80",
    highlight: "Eigen bioscoop met echte bioscoopstoelen",
    personen: "14", slaapkamers: "6", bedden: "14 eenpersoonsbedden", haard: "Ja, houtkachel", vrijstaand: "?",
    extras: ["Privébioscoop", "Tafeltennis", "Houtkachel", "5 badkamers"],
    feit: "De Abdij van Maredsous, bekend van het bier, ligt om de hoek.",
    prijs: "Niet op de site, navragen",
    url: "https://www.villa-ardennen.nl/vakantiehuis/maredsous55371",
    fotos: vaFotos("vakantiewoning/808", ["VillaArdennen(Dag3Villa2)_WingmanAgency_SenneLories_V1-2.jpg", "VillaArdennen(Dag3Villa2)_WingmanAgency_SenneLories_V1-25.jpg", "VillaArdennen(Dag3Villa2)_WingmanAgency_SenneLories_V1-29.jpg", "VillaArdennen(Dag3Villa2)_WingmanAgency_SenneLories_V1-4.jpg", "VillaArdennen(Dag3Villa2)_WingmanAgency_SenneLories_V1-30.jpg", "VillaArdennen(Dag3Villa2)_WingmanAgency_SenneLories_V1-31.jpg"])
  },
  {
    id: "vresse", nr: 8, naam: "Luxe villa Chairière", plaats: "Vresse-sur-Semois",
    kleur: "#1b998b",
    highlight: "Twee sauna's, hottub, jacuzzi, biljart en een eigen bar",
    personen: "15", slaapkamers: "6, elk met eigen badkamer", bedden: "6 tweepersoons, 3 eenpersoons", haard: "Ja, twee haarden", vrijstaand: "Ja",
    extras: ["Binnen- en buitensauna", "Hottub", "Biljart en karaoke", "Eigen bar"],
    feit: "De Semois stroomt op 300 meter van de deur.",
    prijs: "Voorbeeld weekend 8 t/m 10 jan: €1.549 all-in, plus €1.000 borg",
    url: "https://www.ardennes-etape.nl/vakantiehuizen-ardennen/Vresse-sur-semois/Luxe-villa-Sauna-Jacuzzi-Zwembad-106995-01/",
    fotos: aeFotos("Vresse-sur-semois/Luxe-villa-Sauna-Jacuzzi-Zwembad-106995-01", ["Maison_FicheV2-Luxe-villa-s-106995-01-Vresse-sur-semois-1430644-1L.jpg", "Maison_FicheV2Carre-Luxe-villa-s-106995-01-Vresse-sur-semois-1430593-1L.jpg", "Maison_FicheV2Carre-Luxe-villa-s-106995-01-Vresse-sur-semois-1430617-1L.jpg", "Maison_FicheV2Carre-Luxe-villa-s-106995-01-Vresse-sur-semois-1430658-1L.jpg", "Maison_FicheV2Carre-Luxe-villa-s-106995-01-Vresse-sur-semois-1430631-1L.jpg"])
  },
  {
    id: "herbeumont", nr: 9, naam: "Cottage Herbeumont", plaats: "Herbeumont",
    kleur: "#7a6c5d",
    highlight: "Midden in het bos met uitzicht op de Semoisvallei",
    personen: "12", slaapkamers: "6", bedden: "8 eenpersoons plus stapelbedden", haard: "Ja", vrijstaand: "Ja",
    extras: ["Open haard", "Tuin van 1000 m²", "Petanque", "Hond mag mee"],
    feit: "Let op: de eigenaar verhuurt aan families, een vriendengroep alleen na zijn akkoord.",
    prijs: "22 t/m 24 jan (2 nachten): €1.936 all-in, plus €800 borg",
    url: "https://www.ardennes-etape.nl/vakantiehuizen-ardennen/Herbeumont/Cottage-107529-03/",
    fotos: aeFotos("Herbeumont/Cottage-107529-03", ["Maison_FicheV2-Cottages-107529-03-Herbeumont-1512186-1L.jpg", "Maison_FicheV2Carre-Cottages-107529-03-Herbeumont-1512173-1L.jpg", "Maison_FicheV2Carre-Cottages-107529-03-Herbeumont-1512185-1L.jpg", "Maison_FicheV2Carre-Cottages-107529-03-Herbeumont-1512191-1L.jpg", "Maison_FicheV2Carre-Cottages-107529-03-Herbeumont-1512165-1L.jpg"])
  }
];

// Rondes: hoeveel huizen door, en hoe je stemt
const RONDES = [
  { nr: 1, titel: "De Kennismaking", uitleg: "Geef elk huis 1 tot 5 sterren", door: 5, soort: "sterren" },
  { nr: 2, titel: "De Halve Finale", uitleg: "Kies je 2 favorieten", door: 3, soort: "kies", aantal: 2 },
  { nr: 3, titel: "De Finale", uitleg: "Kies je winnaar", door: 1, soort: "kies", aantal: 1 }
];

// Live verbinding via een publieke MQTT-server (geen account nodig)
const BROKERS = ["wss://broker.hivemq.com:8884/mqtt", "wss://test.mosquitto.org:8081/mqtt"];
const TOPIC = code => "ardennenquiz-bpm/v1/" + code;

function img(f, cls) {
  const alt = f.alt ? ` onerror="if(this.dataset.f!=1){this.dataset.f=1;this.src='${f.alt}'}else{this.classList.add('weg')}"` : ` onerror="this.classList.add('weg')"`;
  return `<img class="${cls || ""}" src="${f.src}" loading="lazy" referrerpolicy="no-referrer"${alt}>`;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
