{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const euro = n => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
// Schlüssel im Warenkorb: "id" oder bei Kleidung "id|Größe"
const finde = k => { const [id, g] = k.split('|'); const p = PRODUKTE.find(p => p.id === id); return p && !p.ausverkauft && !p.anfrage && (p.groessen ? p.groessen.includes(g) : !g) ? { ...p, id: k, name: g ? `${p.name}, Größe ${g}` : p.name } : null; };
const produkt = id => PRODUKTE.find(p => p.id === id);
let korb = {}, kat = 'alle', timer, geschenk = false;
try { geschenk = localStorage.getItem('mb-geschenk') === 'ja'; } catch {}
try { for (const [id, n] of Object.entries(JSON.parse(localStorage.getItem('mb-korb')) || {})) if (finde(id) && n > 0) korb[id] = Math.min(99, n | 0); } catch {}

const RECHT = {
  versand: ['Versand und Zahlung', `Im Entwurf sind ${euro(VERSAND.kosten)} Versand innerhalb Deutschlands eingestellt, ab ${euro(VERSAND.freiAb)} Warenwert versandkostenfrei. Einige Artikel fertigt ein Hersteller auf Bestellung und liefert sie direkt zu dir. Deshalb kann eine Bestellung in mehreren Paketen ankommen. Lieferzeiten, Lieferländer und Zahlungsarten kommen noch dazu.`],
  widerruf: ['Widerrufsrecht', 'Hier steht später die Widerrufsbelehrung mit Muster-Widerrufsformular.'],
  'vertrag-widerrufen': ['Vertrag widerrufen', 'Hier können Kunden später ihre Bestellung online widerrufen. Die Funktion wird zusammen mit dem Bestellsystem eingerichtet.'],
  impressum: ['Impressum', 'McLellan &amp; Bauer<br>Steven McLellan und Thimm Bauer<br><span class="leer">Rechtsform ergänzen</span><br><span class="leer">Anschrift folgt noch</span></p><p>E-Mail: <a href="mailto:www.McLellan.und.Bauer@gmail.com">www.McLellan.und.Bauer@gmail.com</a><br>Telefon: <a href="tel:+41779574347">+41 77 957 43 47</a>'],
  agb: ['AGB', 'Hier stehen später die Allgemeinen Geschäftsbedingungen.'],
};
const MAIL = 'www.McLellan.und.Bauer@gmail.com';
const anfrage = p => `<p>Schreib uns kurz, was du dir wünschst und bis wann du es brauchst. Die Anfrage ist unverbindlich.</p><a class="knopf voll" href="mailto:${MAIL}?subject=${encodeURIComponent('Anfrage: ' + p.name)}&body=${encodeURIComponent('Hallo McLellan & Bauer,\n\nich interessiere mich für: ' + p.name + '\n\nMeine Wünsche:\nBis wann:\n')}">Per E-Mail anfragen</a><p class="kontaktzeile">E-Mail: <a href="mailto:${MAIL}">${MAIL}</a><br>Telefon: <a href="tel:+41779574347">+41 77 957 43 47</a></p>`;
const schild = p => p.schild ? `<span class="schild">${esc(p.schild)}</span>` : '';
const karte = p => `<article class="p${p.ausverkauft ? ' weg' : ''}"><a href="#p-${p.id}" tabindex="-1" aria-hidden="true"><img src="bilder/${p.bild}.jpg" alt="" loading="lazy"></a>${schild(p)}<div><h3><a href="#p-${p.id}">${esc(p.name)}</a></h3><p class="preis">${p.anfrage && !p.preis ? 'Preis auf Anfrage' : euro(p.preis)}${p.grund ? `<small>${esc(p.grund)}</small>` : ''}</p>${p.partner ? '<p class="direkt">Direkt vom Hersteller geliefert</p>' : ''}${p.ab18 ? '<p class="direkt">Verkauf nur ab 18 Jahren</p>' : ''}${p.ausverkauft ? '<button class="knopf" disabled>Ausverkauft</button>' : p.anfrage ? `<a class="knopf" href="#p-${p.id}" aria-label="${esc(p.name)} anfragen">Anfragen</a>` : p.groessen ? `<a class="knopf" href="#p-${p.id}" aria-label="${esc(p.name)}: Größe wählen">Größe wählen</a>` : `<button class="knopf" data-rein="${p.id}" aria-label="${esc(p.name)} in den Warenkorb">In den Warenkorb</button>`}</div></article>`;

function liste() {
  $('filter').innerHTML = [{ id: 'alle', name: 'Alle' }, ...KATEGORIEN].map(k => `<button class="knopf" data-kat="${k.id}" aria-pressed="${k.id === kat}">${esc(k.name)}</button>`).join('');
  const f = FUER.find(f => f.id === kat);
  $('fuer').innerHTML = FUER.map(k => `<button class="knopf" data-kat="${k.id}" aria-pressed="${k.id === kat}">${esc(k.name)}</button>`).join('');
  $('shoptitel').textContent = f ? f.titel : 'Shop';
  $('alle').innerHTML = (f ? f.ids.map(produkt).filter(Boolean) : PRODUKTE.filter(p => kat === 'alle' || p.kat === kat)).map(karte).join('');
}
function zeige() {
  const h = location.hash.slice(1) || 'start';
  let v = h;
  if (h.startsWith('p-') && produkt(h.slice(2))) {
    const p = produkt(h.slice(2)); v = 'produkt';
    $('detail').innerHTML = `<a class="zurueck" href="#shop">Zurück zum Shop</a><div class="zwei"><div class="rahmen"><img src="bilder/${p.bild}.jpg" alt="${esc(p.name)}">${schild(p)}</div><div><h1>${esc(p.name)}</h1><p>${esc(p.text)}</p>${p.partner ? '<p class="direkt">Wird auf Bestellung gefertigt und vom Hersteller direkt zu dir geliefert. Verkäufer und Ansprechpartner sind wir, McLellan &amp; Bauer.</p>' : ''}${p.ab18 ? '<p class="direkt">Verkauf und Übergabe nur an Personen ab 18 Jahren.</p>' : ''}<p class="preis">${p.anfrage && !p.preis ? 'Preis auf Anfrage' : `${euro(p.preis)}<small>${p.grund ? esc(p.grund) + '. ' : ''}inkl. MwSt., zzgl. <a href="#versand">Versand</a></small>`}</p>${p.groessen ? `<p id="gl">Größe</p><div class="filter" role="group" aria-labelledby="gl">${p.groessen.map(g => `<button class="knopf" data-g="${g}" aria-pressed="${g === 'M'}">${g}</button>`).join('')}</div>` : ''}${p.ausverkauft ? '<button class="knopf" disabled>Ausverkauft</button>' : p.anfrage ? anfrage(p) : `<button class="knopf voll" id="kaufen" data-rein="${p.id}${p.groessen ? '|M' : ''}">In den Warenkorb</button>`}</div></div>`;
  } else if (h.startsWith('shop-') && KATEGORIEN.some(k => k.id === h.slice(5))) { kat = h.slice(5); v = 'shop'; liste(); }
  else if (FUER.some(f => f.id === h)) { kat = h; v = 'shop'; liste(); }
  else if (h === 'shop') { kat = 'alle'; liste(); }
  else if (RECHT[h]) { v = 'recht'; $('recht').innerHTML = `<h1>${RECHT[h][0]}</h1><p>${RECHT[h][1]}</p><p class="notiz">Platzhalter: vor dem Start durch geprüfte Angaben ersetzen.</p>`; }
  else if (!document.querySelector(`[data-v="${CSS.escape(h)}"]`) || h === 'produkt' || h === 'recht') v = 'start';
  document.querySelectorAll('[data-v]').forEach(s => s.hidden = s.dataset.v !== v);
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + (v === 'produkt' ? 'shop' : v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if ($('korb').open) $('korb').close();
  scrollTo(0, 0);
}
function zeichneKorb() {
  try { Object.keys(korb).length ? localStorage.setItem('mb-korb', JSON.stringify(korb)) : localStorage.removeItem('mb-korb'); } catch {}
  const z = Object.entries(korb).map(([id, n]) => [finde(id), n]);
  $('anzahl').textContent = z.reduce((s, [, n]) => s + n, 0);
  const w = z.reduce((s, [p, n]) => s + p.preis * n, 0), v = w >= VERSAND.freiAb ? 0 : VERSAND.kosten;
  $('inhalt').innerHTML = z.length ? z.map(([p, n]) => `<div class="zeile"><img src="bilder/${p.bild}.jpg" alt=""><div><b>${esc(p.name)}</b><div class="menge"><button class="pfeil" data-m="${p.id}" data-d="-1" aria-label="${esc(p.name)}: weniger">−</button><span>${n}</span><button class="pfeil" data-m="${p.id}" data-d="1" aria-label="${esc(p.name)}: mehr">+</button></div></div><b>${euro(p.preis * n)}</b></div>`).join('') + (geschenk ? `<div class="zeile"><img src="bilder/${GESCHENK.bild}.jpg" alt=""><div><b>${GESCHENK.name}</b><p class="klein">Dein Geschenk aus dem Schwarzwald-Quiz</p></div><b>${euro(0)}</b></div>` : '') +
    `<p class="summe"><span>Zwischensumme</span><span>${euro(w)}</span></p><p class="summe"><span>Versand</span><span>${v ? euro(v) : 'kostenlos'}</span></p><p class="summe gesamt"><span>Gesamt</span><span>${euro(w + v)}</span></p><p class="klein">inkl. MwSt.</p><button class="knopf voll" id="kasse">Zur Kasse</button><p id="hinweis" class="notiz" role="status" hidden style="margin-top:16px">Das ist ein Entwurf: Bezahlung und Bestellung sind noch nicht angeschlossen. Es wurde nichts bestellt.</p>`
    : `<p>Noch ist nichts drin.</p>${geschenk ? `<p><b>${GESCHENK.name}</b> aus dem Quiz warten auf dich. Sie kommen bei deinem nächsten Kauf dazu.</p>` : ''}<a class="knopf voll" href="#shop" id="stoebern">Im Shop stöbern</a>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return;
  if (b.dataset.rein) {
    const id = b.dataset.rein; korb[id] = Math.min(99, (korb[id] || 0) + 1); zeichneKorb();
    $('meldung').textContent = `${finde(id).name} liegt im Warenkorb`; clearTimeout(timer); timer = setTimeout(() => $('meldung').textContent = '', 2200);
  } else if (b.dataset.g) {
    b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('kaufen').dataset.rein = $('kaufen').dataset.rein.split('|')[0] + '|' + b.dataset.g;
  } else if (b.dataset.kat) { kat = b.dataset.kat; liste(); document.querySelector(`.filter [data-kat="${kat}"]`).focus(); }
  else if (b.dataset.m) {
    const { m, d } = b.dataset; korb[m] = Math.min(99, korb[m] + +d); if (korb[m] < 1) delete korb[m]; zeichneKorb();
    ($('inhalt').querySelector(`[data-m="${m}"][data-d="${d}"]`) || $('zu')).focus();
  } else if (b.id === 'kasse') $('hinweis').hidden = false;
  else if (b.id === 'stoebern') $('korb').close();
});
$('korbknopf').onclick = () => { zeichneKorb(); $('korb').showModal(); };
$('zu').onclick = () => $('korb').close();
$('korb').onclick = e => { if (e.target === $('korb')) $('korb').close(); };
$('kats').innerHTML = KATEGORIEN.map(k => `<a href="#shop-${k.id}"><img src="bilder/${k.bild}.jpg" alt=""><span>${esc(k.name)}</span></a>`).join('');
$('fuerwen').innerHTML = FUER.map(k => `<a href="#${k.id}"><img src="bilder/${k.bild}.jpg" alt=""><span>${esc(k.name)}</span></a>`).join('');
$('auswahl').innerHTML = PRODUKTE.slice(0, 8).map(karte).join('');
const ALT = ['Regionale Schätze. Echte Geschichten. Einzigartige Momente.', 'Aus eigener Hand mit Herz gemacht, hat McLellan und Bauer Qualität gebracht.', 'Unterwegs im Black Forest, die Tannen stehen dicht, ein echter Geheimtipp weist dir das Licht.', 'Echte Schätze aus der Region, McLellan und Bauer bringen’s auf den Thron!', 'Auf deiner Reise durch den Black Forest Naturpur, suchst du nach der echten regionalen Spur?', 'Suchst du das Besondere, frisch und lokal? Bei McLellan und Bauer hast du die Wahl!', 'Eigenes Handwerk, Geschmack ohne Reue, wir bleiben der Heimat und Qualität treue.', 'Nicht importiert, sondern selbst produziert! Bei McLellan und Bauer wird Qualität garantiert.'];
$('motive').innerHTML = ALT.map((a, i) => `<img src="bilder/motiv-${i + 1}.jpg" alt="${esc(a)}">`).join('');
const schieb = d => $('motive').scrollBy({ left: d * $('motive').firstElementChild.offsetWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
$('zurueck').onclick = () => schieb(-1); $('weiter').onclick = () => schieb(1);
$('motive').onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); schieb(d); } };
const gross = an => { document.documentElement.classList.toggle('gross', an); $('gross').setAttribute('aria-pressed', an); };
try { gross(localStorage.getItem('mb-schrift') === 'gross'); } catch {}
$('gross').onclick = () => { const an = !document.documentElement.classList.contains('gross'); gross(an); try { an ? localStorage.setItem('mb-schrift', 'gross') : localStorage.removeItem('mb-schrift'); } catch {} };
addEventListener('mb-geschenk', () => { geschenk = true; try { localStorage.setItem('mb-geschenk', 'ja'); } catch {} zeichneKorb(); });
addEventListener('hashchange', zeige);
zeichneKorb(); zeige();
}
