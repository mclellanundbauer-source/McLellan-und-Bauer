// HIER PRODUKTE ÄNDERN. preis in Euro. bild = Dateiname im Ordner "bilder".
// partner: true = Hersteller fertigt auf Bestellung und liefert direkt an den Kunden.
// groessen = Auswahl bei Kleidung.
// ab18: true = Hinweis, dass nur Erwachsene kaufen dürfen.
// grund = Grundpreis, Pflicht bei Ware nach Gewicht oder Volumen.
const KATEGORIEN = [
  { id: 'besonderes', name: 'Außergewöhnliches', bild: 'sonnenbrille' },
  { id: 'souvenirs', name: 'Souvenirs', bild: 'tasse' },
  { id: 'handwerk', name: 'Handwerk', bild: 'herz' },
  { id: 'genuss', name: 'Genuss', bild: 'wurst' },
  { id: 'unterwegs', name: 'Kleidung und Unterwegs', bild: 'rucksack' },
];
const PRODUKTE = [
  { id: 'tshirt', name: 'T-Shirt mit Logo', kat: 'unterwegs', preis: 29.9, partner: true, groessen: ['S', 'M', 'L', 'XL', 'XXL'], bild: 'tshirt', text: 'Schwarzes T-Shirt mit dem Logo von McLellan & Bauer.' },
  { id: 'hoodie', name: 'Hoodie mit Logo', kat: 'unterwegs', preis: 59.9, partner: true, groessen: ['S', 'M', 'L', 'XL', 'XXL'], bild: 'hoodie', text: 'Schwarzer Kapuzenpullover mit dem Hirsch-Logo. Das Bild zeigt das Druckmotiv.' },
  { id: 'hirschtasse', name: 'Tasse Hirsch und Tannen', kat: 'souvenirs', preis: 19.9, partner: true, bild: 'tasse', text: 'Helle Tasse mit dunkelgrünem Tannenwald und Hirsch. Für den ersten Kaffee am Morgen.' },
  { id: 'sticker', name: 'Sticker-Set, 3 Stück', kat: 'souvenirs', preis: 6.9, partner: true, bild: 'sticker', text: 'Drei runde Aufkleber mit dem Hirsch-Logo, zum Beispiel für Laptop, Auto oder Rucksack.' },
  { id: 'kappe', name: 'Kappe mit Logo', kat: 'unterwegs', preis: 29.9, partner: true, bild: 'kappe', text: 'Schwarze Kappe mit Logo auf der Rückseite.' },
  { id: 'tragetasche', name: 'Stofftasche mit Logo', kat: 'souvenirs', preis: 19.9, partner: true, bild: 'tasche', text: 'Helle Stofftasche mit dem Logo von McLellan & Bauer.' },
  { id: 'hirschbecher', name: 'Becher Hirsch, dunkelgrün', kat: 'unterwegs', preis: 24.9, partner: true, bild: 'emaille', text: 'Dunkelgrüner Becher mit hellem Hirschkopf für Hütte und Lagerfeuer.' },
  { id: 'trinkflasche', name: 'Trinkflasche Hirsch', kat: 'unterwegs', preis: 34.9, partner: true, bild: 'flasche', text: 'Dunkelgrüne Flasche mit Hirschkopf für Wanderung, Arbeit und Ausflug.' },
  { id: 'sonnenbrille', name: 'Hirsch-Sonnenbrille', kat: 'besonderes', preis: 24.9, bild: 'sonnenbrille', text: 'Schwarze Brille mit grün verspiegelten Gläsern, wie sie unser Hirsch im Logo trägt. Das Bild zeigt das Vorbild.' },
  { id: 'luft', name: 'Schwarzwaldluft in der Dose', kat: 'besonderes', preis: 12.9, bild: 'luft', text: 'Eine verschlossene Dose voller Waldluft. Kein Nutzen, viel Heimweh: ein Scherzgeschenk für alle, die weggezogen sind. Das Bild zeigt unseren Entwurf.' },
  { id: 'graffitiuhr', name: 'Neon-Kuckucksuhr', kat: 'besonderes', preis: 149, bild: 'graffitiuhr', text: 'Tradition trifft Straßenkunst: Kuckucksuhr in Schwarz mit neongrünen Pinselstrichen.' },
  { id: 'moosbild', name: 'Hirsch aus Moos', kat: 'besonderes', preis: 69, bild: 'moosbild', text: 'Wandbild mit Hirschkopf aus konserviertem Moos. Ein Stück Wald fürs Wohnzimmer, ganz ohne Gießen.' },
  { id: 'steckhirsch', name: 'Hirschkopf zum Stecken', kat: 'besonderes', preis: 49, bild: 'steckhirsch', text: 'Trophäe ohne Jagd: ein Hirschkopf aus Holzplatten, den du selbst zusammensteckst und an die Wand hängst.' },
  { id: 'tanne', name: 'Zieh deine eigene Tanne', kat: 'besonderes', preis: 14.9, bild: 'tanne', text: 'Anzuchtset mit Samen, Erde und Topf. Mit etwas Geduld wächst dein eigener kleiner Schwarzwald.' },
  { id: 'rubbelkarte', name: 'Schwarzwald-Karte zum Rubbeln', kat: 'besonderes', preis: 24.9, bild: 'rubbelkarte', text: 'Rubble frei, wo du schon warst: Gipfel, Seen, Täler und Orte im Schwarzwald.' },
  { id: 'kerze', name: 'Duftkerze Tannenwald nach Regen', kat: 'besonderes', preis: 22.9, grund: '180 g, 127,22 € / kg', bild: 'kerze', text: 'Riecht nach nassem Waldboden, Harz und Tannennadeln.' },
  { id: 'zapfen', name: 'Zapfen-Anzünder, 12 Stück', kat: 'besonderes', preis: 12.9, bild: 'zapfen', text: 'Tannenzapfen in Wachs getaucht: zündet Kamin und Lagerfeuer an und sieht im Korb schön aus.' },
  { id: 'hundehut', name: 'Bollenhut für Hunde', kat: 'besonderes', preis: 24.9, bild: 'hundehut', text: 'Der berühmte Hut im Hundeformat, für Fotos und Feste. Bitte nur kurz und unter Aufsicht tragen lassen.' },
  { id: 'kuckucksuhr', name: 'Kuckucksuhr', kat: 'handwerk', preis: 189, bild: 'uhr', text: 'Der Klassiker aus dem Schwarzwald, mit geschnitztem Häuschen und Zifferblatt mit römischen Zahlen.' },
  { id: 'magnet', name: 'Magnet mit Logo', kat: 'souvenirs', preis: 6.9, bild: 'magnet', text: 'Runder Kühlschrankmagnet mit dem Hirsch-Logo.' },
  { id: 'postkarten', name: 'Postkarten-Set, 6 Stück', kat: 'souvenirs', preis: 8.9, bild: 'postkarten', text: 'Sechs Karten mit unseren Schwarzwald-Motiven zum Verschicken oder Aufhängen.' },
  { id: 'bollenhut', name: 'Bollenhut', kat: 'souvenirs', preis: 39.9, bild: 'bollenhut', text: 'Der Hut mit den roten Wollkugeln, eines der bekanntesten Zeichen des Schwarzwalds.' },
  { id: 'bollenhut-anhaenger', name: 'Schlüsselanhänger Bollenhut', kat: 'souvenirs', preis: 9.9, bild: 'bollenhut-anhaenger', text: 'Der Bollenhut im Kleinformat für Schlüssel oder Tasche.' },
  { id: 'kirschtorte', name: 'Kirschtorte im Glas', kat: 'genuss', preis: 12.9, grund: '300 g, 43,00 € / kg', bild: 'kirschtorte', text: 'Der Schwarzwälder Klassiker im Glas, zum Verschenken oder Selbstessen.' },
  { id: 'schinken', name: 'Schwarzwälder Schinken', kat: 'genuss', preis: 14.9, grund: '400 g, 37,25 € / kg', bild: 'schinken', text: 'Geräucherter Schinken am Stück für die Vesper.' },
  { id: 'kirschwasser', name: 'Kirschwasser', kat: 'genuss', preis: 24.9, grund: '0,5 l, 49,80 € / l, 40 % vol', ab18: true, bild: 'kirschwasser', text: 'Klarer Obstbrand aus Kirschen.' },
  { id: 'holzherz', name: 'Holzherz mit Hirsch', kat: 'handwerk', preis: 34.9, bild: 'herz', text: 'Herz aus Holz mit Hirschmotiv und Baumrinde am Rand. Jede Maserung sieht anders aus.' },
  { id: 'schwarzwald-kiste', name: 'Schwarzwald-Kiste', kat: 'genuss', preis: 59.9, bild: 'kiste', text: 'Eine Auswahl regionaler Produkte zum Verschenken oder Selbstgenießen. Den genauen Inhalt legt ihr noch fest.' },
  { id: 'anhaenger', name: 'Schlüsselanhänger Herz', kat: 'souvenirs', preis: 9.9, bild: 'anhaenger', text: 'Kleines Holzherz mit Hirsch am Metallring. Ein Andenken für jeden Tag.' },
  { id: 'fruchtaufstrich', name: 'Fruchtaufstrich', kat: 'genuss', preis: 5.9, grund: '250 g, 23,60 € / kg', bild: 'aufstrich', text: 'Fruchtiger Aufstrich im Glas mit Stoffhäubchen. Passt aufs Brot und ins Geschenk.' },
  { id: 'holzkrone', name: 'Holzkrone', kat: 'handwerk', preis: 79, bild: 'krone', text: 'Geschnitzte Krone mit Herz: das Zeichen von McLellan & Bauer als Dekostück.' },
  { id: 'salami', name: 'Salami am Stück', kat: 'genuss', preis: 8.9, grund: '200 g, 44,50 € / kg', bild: 'wurst', text: 'Würzige Salami für die Vesper, am Stück zum Selbstschneiden.' },
  { id: 'hut', name: 'Filzhut mit grünem Band', kat: 'souvenirs', preis: 49.9, bild: 'hut', text: 'Dunkler Filzhut mit grünem Band und Schmuck aus Beeren und Tannengrün.' },
  { id: 'rucksack', name: 'Wanderrucksack', kat: 'unterwegs', preis: 89, bild: 'rucksack', text: 'Grüner Rucksack mit vielen Fächern und Logo für Touren durch den Schwarzwald.' },
];
const VERSAND = { kosten: 5.9, freiAb: 75 };
