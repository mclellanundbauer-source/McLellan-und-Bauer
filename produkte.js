// HIER PRODUKTE ÄNDERN. preis in Euro. bild = Dateiname im Ordner "bilder".
// partner: true = Hersteller fertigt auf Bestellung und liefert direkt an den Kunden.
// groessen = Auswahl bei Kleidung.
// ab18: true = Hinweis, dass nur Erwachsene kaufen dürfen.
// ausverkauft: true = wird angezeigt, kann aber nicht in den Warenkorb.
// anfrage: true = nicht in den Warenkorb, nur per E-Mail oder Telefon anzufragen. Ohne preis steht dort „Preis auf Anfrage“.
// schild = kleines Schild auf dem Bild, zum Beispiel 'Handarbeit'.
// grund = Grundpreis, Pflicht bei Ware nach Gewicht oder Volumen.
const KATEGORIEN = [
  { id: 'besonderes', name: 'Außergewöhnliches', bild: 'sonnenbrille' },
  { id: 'souvenirs', name: 'Souvenirs', bild: 'postkarten' },
  { id: 'genuss', name: 'Genuss', bild: 'wurst' },
  { id: 'unterwegs', name: 'Kleidung', bild: 'hoodie' },
];
// GESCHENKEFINDER: ids = Produkte, die für diese Gruppe gezeigt werden, in dieser Reihenfolge.
const FUER = [
  { id: 'fuer-kinder', name: 'Kinder und Familie', titel: 'Geschenke für Kinder und Familie', bild: 'rucksack', ids: ['steckhirsch', 'tanne', 'rubbelkarte', 'sticker', 'postkarten', 'hundehut'] },
  { id: 'fuer-jugendliche', name: 'Jugendliche', titel: 'Geschenke für Jugendliche', bild: 'kappe', ids: ['hoodie', 'tshirt', 'sonnenbrille', 'sticker', 'graffitiuhr', 'rubbelkarte'] },
  { id: 'fuer-erwachsene', name: 'Erwachsene', titel: 'Geschenke für Erwachsene', bild: 'baumstammlautsprecher', ids: ['baumstammlautsprecher', 'graffitiuhr', 'moosbild', 'kerze', 'zapfen', 'luft', 'hoodie'] },
  { id: 'fuer-grosseltern', name: 'Oma und Opa', titel: 'Geschenke für Oma und Opa', bild: 'tasse', ids: ['kerze', 'moosbild', 'bollenhut', 'postkarten', 'luft', 'magnet', 'tanne'] },
];
const PRODUKTE = [
  { id: 'tshirt', name: 'T-Shirt mit Logo', kat: 'unterwegs', preis: 29.9, partner: true, groessen: ['S', 'M', 'L', 'XL', 'XXL'], bild: 'tshirt', text: 'Schwarzes T-Shirt mit dem Logo von McLellan & Bauer.' },
  { id: 'hoodie', name: 'Hoodie mit Logo', kat: 'unterwegs', preis: 59.9, partner: true, groessen: ['S', 'M', 'L', 'XL', 'XXL'], bild: 'hoodie', text: 'Schwarzer Kapuzenpullover mit dem Hirsch-Logo. Das Bild zeigt das Druckmotiv.' },
  { id: 'sticker', name: 'Sticker-Set, 3 Stück', kat: 'souvenirs', preis: 6.9, partner: true, bild: 'sticker', text: 'Drei runde Aufkleber mit dem Hirsch-Logo, zum Beispiel für Laptop, Auto oder Rucksack.' },
  { id: 'sonnenbrille', name: 'Hirsch-Sonnenbrille', kat: 'besonderes', preis: 24.9, bild: 'sonnenbrille', text: 'Schwarze Brille mit grün verspiegelten Gläsern, wie sie unser Hirsch im Logo trägt. Das Bild zeigt das Vorbild.' },
  { id: 'luft', name: 'Schwarzwaldluft in der Dose', kat: 'besonderes', preis: 12.9, bild: 'luft', text: 'Eine verschlossene Dose voller Waldluft. Kein Nutzen, viel Heimweh: ein Scherzgeschenk für alle, die weggezogen sind. Das Bild zeigt unseren Entwurf.' },
  { id: 'baumstammlautsprecher', name: 'Baumstamm-Lautsprecher', kat: 'besonderes', preis: 1200, grund: 'Nur auf Anfrage', anfrage: true, schild: 'Handarbeit', bild: 'baumstammlautsprecher', text: 'Bluetooth-Lautsprecher aus einem echten Weißtannenstamm mit Rinde, rund 60 cm lang und 30 cm dick. Vorne sitzen ein Tieftöner und zwei Breitbänder, dazu schwingt an jedem Ende eine Bassmembran mit. Der Strom kommt aus einem Akku zum Herausnehmen. Das Bild ist eine Computer-Vorschau nach unserem Entwurf, noch kein Foto. Jeder Stamm sieht anders aus.' },
  { id: 'graffitiuhr', name: 'Neon-Kuckucksuhr', kat: 'besonderes', preis: 149, bild: 'graffitiuhr', text: 'Tradition trifft Straßenkunst: Kuckucksuhr in Schwarz mit neongrünen Pinselstrichen.' },
  { id: 'moosbild', name: 'Hirsch aus Moos', kat: 'besonderes', preis: 69, bild: 'moosbild', text: 'Wandbild mit Hirschkopf aus konserviertem Moos. Ein Stück Wald fürs Wohnzimmer, ganz ohne Gießen.' },
  { id: 'steckhirsch', name: 'Hirschkopf zum Stecken', kat: 'besonderes', preis: 49, bild: 'steckhirsch', text: 'Trophäe ohne Jagd: ein Hirschkopf aus Holzplatten, den du selbst zusammensteckst und an die Wand hängst.' },
  { id: 'tanne', name: 'Zieh deine eigene Tanne', kat: 'besonderes', preis: 14.9, bild: 'tanne', text: 'Anzuchtset mit Samen, Erde und Topf. Mit etwas Geduld wächst dein eigener kleiner Schwarzwald.' },
  { id: 'rubbelkarte', name: 'Schwarzwald-Karte zum Rubbeln', kat: 'besonderes', preis: 24.9, bild: 'rubbelkarte', text: 'Rubble frei, wo du schon warst: Gipfel, Seen, Täler und Orte im Schwarzwald.' },
  { id: 'kerze', name: 'Duftkerze Tannenwald nach Regen', kat: 'besonderes', preis: 22.9, grund: '180 g, 127,22 € / kg', bild: 'kerze', text: 'Riecht nach nassem Waldboden, Harz und Tannennadeln.' },
  { id: 'zapfen', name: 'Zapfen-Anzünder, 12 Stück', kat: 'besonderes', preis: 12.9, bild: 'zapfen', text: 'Tannenzapfen in Wachs getaucht: zündet Kamin und Lagerfeuer an und sieht im Korb schön aus.' },
  { id: 'hundehut', name: 'Bollenhut für Hunde', kat: 'besonderes', preis: 24.9, bild: 'hundehut', text: 'Der berühmte Hut im Hundeformat, für Fotos und Feste. Bitte nur kurz und unter Aufsicht tragen lassen.' },
  { id: 'magnet', name: 'Magnet mit Logo', kat: 'souvenirs', preis: 6.9, bild: 'magnet', text: 'Runder Kühlschrankmagnet mit dem Hirsch-Logo.' },
  { id: 'postkarten', name: 'Postkarten-Set, 6 Stück', kat: 'souvenirs', preis: 8.9, bild: 'postkarten', text: 'Sechs Karten mit unseren Schwarzwald-Motiven zum Verschicken oder Aufhängen.' },
  { id: 'bollenhut', name: 'Bollenhut', kat: 'souvenirs', preis: 39.9, bild: 'bollenhut', text: 'Der Hut mit den roten Wollkugeln, eines der bekanntesten Zeichen des Schwarzwalds.' },
  { id: 'bollenhut-anhaenger', name: 'Schlüsselanhänger Bollenhut', kat: 'souvenirs', preis: 9.9, bild: 'bollenhut-anhaenger', text: 'Der Bollenhut im Kleinformat für Schlüssel oder Tasche.' },
  { id: 'kirschtorte', name: 'Kirschtorte im Glas', kat: 'genuss', preis: 12.9, ausverkauft: true, grund: '300 g, 43,00 € / kg', bild: 'kirschtorte', text: 'Der Schwarzwälder Klassiker im Glas, zum Verschenken oder Selbstessen.' },
  { id: 'schinken', name: 'Schwarzwälder Schinken', kat: 'genuss', preis: 14.9, ausverkauft: true, grund: '400 g, 37,25 € / kg', bild: 'schinken', text: 'Geräucherter Schinken am Stück für die Vesper.' },
  { id: 'kirschwasser', name: 'Kirschwasser', kat: 'genuss', preis: 24.9, ausverkauft: true, grund: '0,5 l, 49,80 € / l, 40 % vol', ab18: true, bild: 'kirschwasser', text: 'Klarer Obstbrand aus Kirschen.' },
];
// Geschenk für alle, die im Quiz jede Frage beantwortet haben (auch falsche Antworten zählen)
const GESCHENK = { name: '3 Sticker gratis', bild: 'sticker' };

const VERSAND = { kosten: 5.9, freiAb: 75 };
