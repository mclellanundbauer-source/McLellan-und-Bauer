// HIER PRODUKTE ÄNDERN. preis in Euro. bild = Dateiname im Ordner "bilder".
// grund = Grundpreis, Pflicht bei Ware nach Gewicht oder Volumen.
const KATEGORIEN = [
  { id: 'souvenirs', name: 'Souvenirs', bild: 'tasse' },
  { id: 'handwerk', name: 'Handwerk', bild: 'herz' },
  { id: 'genuss', name: 'Genuss', bild: 'wurst' },
  { id: 'unterwegs', name: 'Unterwegs', bild: 'rucksack' },
];
const PRODUKTE = [
  { id: 'kuckucksuhr', name: 'Kuckucksuhr', kat: 'handwerk', preis: 189, bild: 'uhr', text: 'Der Klassiker aus dem Schwarzwald, mit geschnitztem Häuschen und Zifferblatt mit römischen Zahlen.' },
  { id: 'hirschtasse', name: 'Tasse Hirsch und Tannen', kat: 'souvenirs', preis: 14.9, bild: 'tasse', text: 'Helle Tasse mit dunkelgrünem Tannenwald und Hirsch. Für den ersten Kaffee am Morgen.' },
  { id: 'holzherz', name: 'Holzherz mit Hirsch', kat: 'handwerk', preis: 34.9, bild: 'herz', text: 'Herz aus Holz mit Hirschmotiv und Baumrinde am Rand. Jede Maserung sieht anders aus.' },
  { id: 'schwarzwald-kiste', name: 'Schwarzwald-Kiste', kat: 'genuss', preis: 59.9, bild: 'kiste', text: 'Eine Auswahl regionaler Produkte zum Verschenken oder Selbstgenießen. Den genauen Inhalt legt ihr noch fest.' },
  { id: 'anhaenger', name: 'Schlüsselanhänger Herz', kat: 'souvenirs', preis: 9.9, bild: 'anhaenger', text: 'Kleines Holzherz mit Hirsch am Metallring. Ein Andenken für jeden Tag.' },
  { id: 'fruchtaufstrich', name: 'Fruchtaufstrich', kat: 'genuss', preis: 5.9, grund: '250 g, 23,60 € / kg', bild: 'aufstrich', text: 'Fruchtiger Aufstrich im Glas mit Stoffhäubchen. Passt aufs Brot und ins Geschenk.' },
  { id: 'holzkrone', name: 'Holzkrone', kat: 'handwerk', preis: 79, bild: 'krone', text: 'Geschnitzte Krone mit Herz: das Zeichen von McLellan & Bauer als Dekostück.' },
  { id: 'trinkflasche', name: 'Trinkflasche Hirsch', kat: 'unterwegs', preis: 24.9, bild: 'flasche', text: 'Dunkelgrüne Flasche mit Hirschkopf für Wanderung, Arbeit und Ausflug.' },
  { id: 'salami', name: 'Salami am Stück', kat: 'genuss', preis: 8.9, grund: '200 g, 44,50 € / kg', bild: 'wurst', text: 'Würzige Salami für die Vesper, am Stück zum Selbstschneiden.' },
  { id: 'hut', name: 'Filzhut mit grünem Band', kat: 'souvenirs', preis: 49.9, bild: 'hut', text: 'Dunkler Filzhut mit grünem Band und Schmuck aus Beeren und Tannengrün.' },
  { id: 'hirschbecher', name: 'Becher Hirsch, dunkelgrün', kat: 'unterwegs', preis: 16.9, bild: 'emaille', text: 'Dunkelgrüner Becher mit hellem Hirschkopf für Hütte und Lagerfeuer.' },
  { id: 'tragetasche', name: 'Stofftasche mit Logo', kat: 'souvenirs', preis: 12.9, bild: 'tasche', text: 'Helle Stofftasche mit dem Logo von McLellan & Bauer.' },
  { id: 'rucksack', name: 'Wanderrucksack', kat: 'unterwegs', preis: 89, bild: 'rucksack', text: 'Grüner Rucksack mit vielen Fächern und Logo für Touren durch den Schwarzwald.' },
  { id: 'kappe', name: 'Kappe mit Logo', kat: 'unterwegs', preis: 22.9, bild: 'kappe', text: 'Schwarze Kappe mit Logo auf der Rückseite.' },
];
const VERSAND = { kosten: 5.9, freiAb: 75 };
