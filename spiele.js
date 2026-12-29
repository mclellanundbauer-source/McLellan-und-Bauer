// SPIELE: Quizfragen und Kartenbilder. Bei den Fragen ist immer die ERSTE Antwort die richtige, gemischt wird automatisch.
{
const FRAGEN = [
  ['Welcher Vogel ruft aus der berühmten Schwarzwälder Uhr?', ['Der Kuckuck', 'Die Eule', 'Der Specht'], 'Zu jeder vollen Stunde schaut er aus seinem Türchen.'],
  ['Wie heißt der höchste Berg im Schwarzwald?', ['Feldberg', 'Belchen', 'Kandel'], 'Der Feldberg ist 1.493 Meter hoch.'],
  ['Welcher große Fluss entsteht aus Brigach und Breg?', ['Die Donau', 'Der Rhein', 'Der Neckar'], 'Den Merkspruch kennen viele noch aus der Schule: Brigach und Breg bringen die Donau zuweg.'],
  ['Wer trägt nach altem Brauch den Bollenhut mit roten Bollen?', ['Unverheiratete Frauen', 'Verheiratete Frauen', 'Der Bürgermeister'], 'Verheiratete Frauen tragen schwarze Bollen.'],
  ['Wie heißt der größte natürliche See im Schwarzwald?', ['Titisee', 'Mummelsee', 'Bodensee'], 'Ein Gletscher vom Feldberg hat ihn geformt.'],
  ['Wie viele Bollen hat ein Bollenhut?', ['14', '7', '30'], 'Zu sehen sind nur 11. Die anderen drei liegen darunter.'],
  ['Woher soll der Schwarzwald seinen Namen haben?', ['Von den dichten, dunklen Tannen', 'Von schwarzer Erde', 'Von schwarzen Schafen'], 'Die Römer sollen ihn „Silva nigra“ genannt haben, das heißt schwarzer Wald.'],
  ['Was passiert nach der Sage, wenn du in ein Freiburger Bächle trittst?', ['Du heiratest jemanden aus Freiburg', 'Du hast sieben Jahre Pech', 'Du wirst Bürgermeister'], 'Die Bächle sind kleine Wasserläufe in der Freiburger Altstadt.'],
  ['Wer wohnt nach alten Sagen im Mummelsee?', ['Nixen', 'Drachen', 'Piraten'], 'Bei Vollmond sollen sie aus dem Wasser kommen und tanzen.'],
  ['Welcher große, seltene Vogel lebt noch im Schwarzwald?', ['Der Auerhahn', 'Der Pinguin', 'Der Pelikan'], 'Er braucht ruhige Bergwälder. Der Schwarzwald ist einer seiner letzten Rückzugsorte in Deutschland.'],
  ['Wo rauscht das Wasser über sieben Stufen 163 Meter in die Tiefe?', ['In Triberg', 'In Freiburg', 'In Baden-Baden'], 'Die Triberger Wasserfälle werden vom Fluss Gutach gespeist.'],
  ['Wohin brachten Flößer früher viele Schwarzwälder Baumstämme?', ['Nach Holland', 'Nach Italien', 'Nach Island'], 'Die Stämme schwammen als Floß den Rhein hinunter. Die Reise dauerte oft Monate.'],
  ['Was bekommt Peter Munk im Märchen „Das kalte Herz“ statt seines Herzens?', ['Einen Stein', 'Einen Tannenzapfen', 'Eine Kuckucksuhr'], 'Das Schwarzwald-Märchen schrieb Wilhelm Hauff.'],
  ['Wodurch bekommt Schwarzwälder Schinken seinen besonderen Geschmack?', ['Durch Rauch', 'Durch Honig', 'Durch Schokolade'], 'Er wird kalt geräuchert, nach alter Tradition mit Tannenholz.'],
  ['Welches Obst gehört in die Schwarzwälder Torte?', ['Kirschen', 'Bananen', 'Ananas'], 'Dazu kommen Sahne, Schokolade und in der Version für Erwachsene Kirschwasser.'],
  ['Seit wann gibt es den Nationalpark Schwarzwald?', ['Seit 2014', 'Seit 1914', 'Seit 1814'], 'Er war der erste Nationalpark in Baden-Württemberg.'],
];
const KARTEN = [['uhr', 'Kuckucksuhr'], ['krone', 'Krone'], ['herz', 'Holzherz'], ['sonnenbrille', 'Hirsch mit Sonnenbrille'], ['rucksack', 'Rucksack'], ['tasse', 'Tasse'], ['hut', 'Hut'], ['kappe', 'Wanderer mit Kappe']];

const $ = i => document.getElementById(i);
const mische = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

let nr = 0, punkte = 0;
function frage() {
  const [f, a] = FRAGEN[nr];
  $('quiz').innerHTML = `<p class="klein">Frage ${nr + 1} von ${FRAGEN.length}</p><h3 id="qf" tabindex="-1">${f}</h3><div class="antworten">${mische(a).map(x => `<button class="knopf" data-antwort="${x}">${x}</button>`).join('')}</div><div id="qe" role="status"></div>`;
}
function ende() {
  dispatchEvent(new Event('mb-geschenk'));
  const n = FRAGEN.length;
  $('quiz').innerHTML = `<h3 id="qf" tabindex="-1">${punkte} von ${n} richtig</h3><p>${punkte === n ? 'Volltreffer! Dir macht im Blackforst keiner was vor.' : punkte >= n / 2 ? 'Stark! Du kennst dich im Blackforst gut aus.' : 'Macht nichts, jetzt bist du im Blackforst schlauer.'}</p><div class="gewinn"><img src="bilder/${GESCHENK.bild}.jpg" alt=""><p><b>Du bekommst ${GESCHENK.name}!</b> Wir legen sie bei deinem nächsten Kauf dazu. Sie stehen schon in deinem Warenkorb.</p></div><button class="knopf voll" id="qneu">Noch einmal spielen</button>`;
}
$('quiz').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.antwort) {
    const [, a, info] = FRAGEN[nr], ok = b.dataset.antwort === a[0]; if (ok) punkte++;
    $('quiz').querySelectorAll('[data-antwort]').forEach(x => { x.disabled = true; if (x.dataset.antwort === a[0]) { x.classList.add('richtig'); x.textContent = '✓ ' + a[0]; } else if (x === b) { x.classList.add('falsch'); x.textContent = '✗ ' + b.dataset.antwort; } });
    $('qe').innerHTML = `<p><b>${ok ? 'Richtig!' : `Leider nein. Richtig ist: ${a[0]}.`}</b> ${info}</p><button class="knopf voll" id="qweiter">${nr + 1 < FRAGEN.length ? 'Nächste Frage' : 'Ergebnis ansehen'}</button>`;
    $('qweiter').focus();
  } else {
    if (b.id === 'qneu') { nr = 0; punkte = 0; frage(); } else if (++nr < FRAGEN.length) frage(); else ende();
    $('qf').focus();
  }
});

let feld = [], offen = [], zuege = 0, uhr;
const zeig = (i, auf) => { const b = $('memo').children[i], k = feld[i]; b.classList.toggle('auf', auf); b.innerHTML = `<img src="bilder/${auf ? k[0] + '.jpg' : 'logo-klein.webp'}" alt="">`; b.setAttribute('aria-label', auf ? k[1] : `Karte ${i + 1}, verdeckt`); };
function austeilen(paare) {
  clearTimeout(uhr); offen = []; zuege = 0;
  const w = mische(KARTEN).slice(0, paare); feld = mische([...w, ...w]);
  $('memo').innerHTML = feld.map((_, i) => `<button data-i="${i}"></button>`).join(''); feld.forEach((_, i) => zeig(i, false));
  document.querySelectorAll('[data-paare]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.paare === paare));
  $('stand').textContent = 'Decke zwei Karten auf.';
}
const zudecken = () => { clearTimeout(uhr); offen.forEach(i => zeig(i, false)); offen = []; };
$('memo').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.classList.contains('auf')) return;
  if (offen.length === 2) zudecken();
  const i = +b.dataset.i; zeig(i, true); offen.push(i);
  if (offen.length < 2) return;
  zuege++;
  if (feld[offen[0]] === feld[offen[1]]) {
    offen.forEach(x => $('memo').children[x].classList.add('paar')); offen = [];
    const rest = feld.length / 2 - $('memo').querySelectorAll('.paar').length / 2;
    $('stand').textContent = rest ? `Paar gefunden: ${feld[i][1]}. Noch ${rest}.` : `Geschafft! Alle Paare in ${zuege} Zügen gefunden.`;
  } else { $('stand').textContent = `Kein Paar. Züge: ${zuege}`; uhr = setTimeout(zudecken, 1400); }
});
document.querySelectorAll('[data-paare]').forEach(b => b.onclick = () => austeilen(+b.dataset.paare));
frage(); austeilen(6);
}
