/* ==========================================================================
   Unsolved — i18n (5 languages)
   Keys referenced via data-i18n attributes in HTML.
   ========================================================================== */

const translations = {
  en: {
    brand: 'Unsolved',
    'nav.games': 'Games',
    'nav.howItWorks': 'How it works',
    'nav.about': 'About',
    'nav.cart': 'Cart',
    'lang.label': 'Language',
    'hero.kicker': 'New case file available',
    'hero.title': 'The case is cold.<br>The clues are in your hands.',
    'hero.subtitle': 'Paper-based detective games for friends, drinks, and late-night theorizing. Connect the red strings, follow the map, and crack the case.',
    'hero.cta': 'Browse case files',
    'hero.learn': 'How it works',
    'games.title': 'Choose your case',
    'games.subtitle': 'Five cold cases. Five sealed envelopes. One truth waiting to be uncovered.',
    'how.title': 'How it works',
    'how.step1.title': 'Read the case file',
    'how.step1.text': 'Open the envelope. Letters, photos, receipts, and witness statements — nothing is digital, nothing is fake.',
    'how.step2.title': 'Connect the red strings',
    'how.step2.text': 'Pin photos to the map, draw lines between suspects, locations, and motives. The truth hides in the connections.',
    'how.step3.title': 'Solve the case',
    'how.step3.text': 'Present your theory. Check the sealed solution envelope. Was it the butler, the smuggler, or someone closer?',
    'how.social': '"Best played with friends, a bottle of wine, and zero distractions."',
    'about.title': 'About Unsolved',
    'about.p1': 'We believe the best mysteries aren’t on a screen. They’re printed on paper, passed around a table, and argued over until someone slams a photo down and says, "Look at this."',
    'about.p2': 'Unsolved brings the energy of 1960s detective novels, the intrigue of an Indiana Jones artifact hunt, and the social fun of a board game night — all inside a cold case file you can touch.',
    'footer.tagline': 'Cold case paper-based detective games.',
    'footer.shop': 'Shop',
    'footer.allGames': 'All case files',
    'footer.support': 'Support',
    'footer.rules': 'Game rules',
    'footer.contact': 'Contact us',
    'footer.copyright': '&copy; 2026 Unsolved. All cases remain open until you solve them.',
    'modal.story': 'The story so far',
    'modal.contents': 'In the envelope',
    'modal.buy': 'Purchase case file',
    'modal.demo': 'Demo checkout — no real payment processed.',
    'checkout.ok': 'Back to cases'
  },
  da: {
    brand: 'Unsolved',
    'nav.games': 'Spil',
    'nav.howItWorks': 'Sådan gør du',
    'nav.about': 'Om os',
    'nav.cart': 'Indkøbskurv',
    'lang.label': 'Sprog',
    'hero.kicker': 'Ny sag tilgængelig',
    'hero.title': 'Sagen er kolde.<br>Sporene er i dine hænder.',
    'hero.subtitle': 'Papirbaserede detektivspil til venner, drinks og sene teorier. Forbind de røde snore, følg kortet, og knæk sagen.',
    'hero.cta': 'Gennemse sager',
    'hero.learn': 'Sådan gør du',
    'games.title': 'Vælg din sag',
    'games.subtitle': 'Fem kolde sager. Fem forseglede kuverter. En sandhed der venter på at blive afsløret.',
    'how.title': 'Sådan gør du',
    'how.step1.title': 'Læs sagen',
    'how.step1.text': 'Åbn kuverten. Breve, fotos, kvitteringer og vidneudsagn — intet er digitalt, intet er falsk.',
    'how.step2.title': 'Forbind de røde snore',
    'how.step2.text': 'Nåle fotos til kortet, tegn linjer mellem mistænkte, steder og motiver. Sandheden gemmer sig i forbindelserne.',
    'how.step3.title': 'Løs sagen',
    'how.step3.text': 'Præsenter din teori. Tjek den forseglede løsningskuvert. Var det tjeneren, smugleren, eller nogen tættere på?',
    'how.social': '"Bedst spillet med venner, en flaske vin og nul distraktioner."',
    'about.title': 'Om Unsolved',
    'about.p1': 'Vi tror, at de bedste mysterier ikke er på en skærm. De er printet på papir, sendt rundt om et bord, og diskuteret indtil nogen smækker et foto ned og siger, "Se her."',
    'about.p2': 'Unsolved bringer energien fra 1960ernes detektivromaner, intrigen fra en Indiana Jones-artefaktjagt, og den sociale sjov fra en brætspilsaften — alt sammen i en kold sag du kan røre ved.',
    'footer.tagline': 'Kolde papirbaserede detektivspil.',
    'footer.shop': 'Butik',
    'footer.allGames': 'Alle sager',
    'footer.support': 'Support',
    'footer.rules': 'Spilregler',
    'footer.contact': 'Kontakt os',
    'footer.copyright': '&copy; 2026 Unsolved. Alle sager forbliver åbne indtil du løser dem.',
    'modal.story': 'Sagen indtil nu',
    'modal.contents': 'I kuverten',
    'modal.buy': 'Køb sag',
    'modal.demo': 'Demo-køb — ingen rigtig betaling behandles.',
    'checkout.ok': 'Tilbage til sager'
  },
  de: {
    brand: 'Unsolved',
    'nav.games': 'Spiele',
    'nav.howItWorks': 'So funktioniert’s',
    'nav.about': 'Über uns',
    'nav.cart': 'Warenkorb',
    'lang.label': 'Sprache',
    'hero.kicker': 'Neuer Fall verfügbar',
    'hero.title': 'Der Fall ist kalt.<br>Die Hinweise liegen in deinen Händen.',
    'hero.subtitle': 'Papierbasierte Detektivspiele für Freunde, Drinks und nächtliche Theorien. Verbinde die roten Fäden, folge der Karte, knacke den Fall.',
    'hero.cta': 'Fälle durchstöbern',
    'hero.learn': 'So funktioniert’s',
    'games.title': 'Wähle deinen Fall',
    'games.subtitle': 'Fünf kalte Fälle. Fünf versiegelte Umschläge. Eine Wahrheit, die darauf wartet, entdeckt zu werden.',
    'how.title': 'So funktioniert’s',
    'how.step1.title': 'Den Fall lesen',
    'how.step1.text': 'Umschlag öffnen. Briefe, Fotos, Quittungen, Zeugenaussagen — nichts digital, nichts gefälscht.',
    'how.step2.title': 'Die roten Fäden verbinden',
    'how.step2.text': 'Fotos an die Karte heften, Linien zwischen Verdächtigen, Orten und Motiven ziehen. Die Wahrheit steckt in den Verbindungen.',
    'how.step3.title': 'Den Fall lösen',
    'how.step3.text': 'Präsentiere deine Theorie. Prüfe den versiegelten Lösungsumschlag. War es der Butler, der Schmuggler oder jemand näher?',
    'how.social': '"Am besten mit Freunden, einer Flasche Wein und null Ablenkungen gespielt."',
    'about.title': 'Über Unsolved',
    'about.p1': 'Wir glauben, die besten Mysterien sind nicht auf einem Bildschirm. Sie sind auf Papier gedruckt, werden am Tisch weitergereicht und diskutiert, bis jemand ein Foto auf den Tisch knallt und sagt: „Sehen Sie das.“',
    'about.p2': 'Unsolved bringt die Energie von Detektivromanen der 1960er, die Intrige einer Indiana-Jones-Artifakte-Jagd und den sozialen Spaß eines Spieleabends — alles in einer kalten Fallakte, die man anfassen kann.',
    'footer.tagline': 'Kalte papierbasierte Detektivspiele.',
    'footer.shop': 'Shop',
    'footer.allGames': 'Alle Fälle',
    'footer.support': 'Support',
    'footer.rules': 'Spielregeln',
    'footer.contact': 'Kontakt',
    'footer.copyright': '&copy; 2026 Unsolved. Alle Fälle bleiben offen, bis du sie löst.',
    'modal.story': 'Die Story bisher',
    'modal.contents': 'Im Umschlag',
    'modal.buy': 'Fall kaufen',
    'modal.demo': 'Demo-Bestellung — keine echte Zahlung.',
    'checkout.ok': 'Zurück zu den Fällen'
  },
  fr: {
    brand: 'Unsolved',
    'nav.games': 'Jeux',
    'nav.howItWorks': 'Comment ça marche',
    'nav.about': 'À propos',
    'nav.cart': 'Panier',
    'lang.label': 'Langue',
    'hero.kicker': 'Nouveau dossier disponible',
    'hero.title': 'L’affaire est froide.<br>Les indices sont entre vos mains.',
    'hero.subtitle': 'Jeux d’enquête sur papier pour amis, verres et théories tardives. Reliez les fils rouges, suivez la carte, résolvez l’affaire.',
    'hero.cta': 'Parcourir les dossiers',
    'hero.learn': 'Comment ça marche',
    'games.title': 'Choisissez votre affaire',
    'games.subtitle': 'Cinq affaires non résolues. Cinq enveloppes scellées. Une vérité n’attend que d’être découverte.',
    'how.title': 'Comment ça marche',
    'how.step1.title': 'Lire le dossier',
    'how.step1.text': 'Ouvrez l’enveloppe. Lettres, photos, reçus, témoignages — rien de numérique, rien de faux.',
    'how.step2.title': 'Relier les fils rouges',
    'how.step2.text': 'Épinglez les photos sur la carte, tirez des lignes entre suspects, lieux et mobile. La vérité se cache dans les connexions.',
    'how.step3.title': 'Résoudre l’affaire',
    'how.step3.text': 'Présentez votre théorie. Vérifiez l’enveloppe solution scellée. Était-ce le majordome, le contrebandier, ou quelqu’un de plus proche ?',
    'how.social': '"À jouer entre amis, avec une bouteille de vin et zéro distraction."',
    'about.title': 'À propos d’Unsolved',
    'about.p1': 'Nous pensons que les meilleurs mystères ne sont pas sur un écran. Ils sont imprimés sur papier, passés de main en main autour d’une table, et débattus jusqu’à ce que quelqu’un jette une photo et dise : « Regardez ça. »',
    'about.p2': 'Unsolved réunit l’énergie des romans policiers des années 60, l’intrigue d’une quête d’artefacts à la Indiana Jones et le plaisir social d’une soirée jeux — le tout dans un dossier froid que l’on peut toucher.',
    'footer.tagline': 'Jeux d’enquête sur papier, affaires non résolues.',
    'footer.shop': 'Boutique',
    'footer.allGames': 'Tous les dossiers',
    'footer.support': 'Support',
    'footer.rules': 'Règles du jeu',
    'footer.contact': 'Contactez-nous',
    'footer.copyright': '&copy; 2026 Unsolved. Toutes les affaires restent ouvertes jusqu’à ce que vous les résolviez.',
    'modal.story': 'L’histoire jusqu’ici',
    'modal.contents': 'Dans l’enveloppe',
    'modal.buy': 'Acheter le dossier',
    'modal.demo': 'Paiement démo — aucun vrai paiement traité.',
    'checkout.ok': 'Retour aux dossiers'
  },
  es: {
    brand: 'Unsolved',
    'nav.games': 'Juegos',
    'nav.howItWorks': 'Cómo funciona',
    'nav.about': 'Acerca de',
    'nav.cart': 'Carrito',
    'lang.label': 'Idioma',
    'hero.kicker': 'Nuevo caso disponible',
    'hero.title': 'El caso está frío.<br>Las pistas están en tus manos.',
    'hero.subtitle': 'Juegos de detective en papel para amigos, copas y teorías hasta altas horas. Conecta los hilos rojos, sigue el mapa y resuelve el caso.',
    'hero.cta': 'Ver casos',
    'hero.learn': 'Cómo funciona',
    'games.title': 'Elige tu caso',
    'games.subtitle': 'Cinco casos sin resolver. Cinco sobres sellados. Una verdad esperando ser descubierta.',
    'how.title': 'Cómo funciona',
    'how.step1.title': 'Lee el caso',
    'how.step1.text': 'Abre el sobre. Cartas, fotos, recibos y declaraciones de testigos — nada es digital, nada es falso.',
    'how.step2.title': 'Conecta los hilos rojos',
    'how.step2.text': 'Fija las fotos al mapa, traza líneas entre sospechosos, lugares y motivos. La verdad se esconde en las conexiones.',
    'how.step3.title': 'Resuelve el caso',
    'how.step3.text': 'Presenta tu teoría. Revisa el sobre de solución sellado. ¿Fue el mayordomo, el contrabandista o alguien más cercano?',
    'how.social': '"Mejor jugado con amigos, una botella de vino y cero distracciones."',
    'about.title': 'Acerca de Unsolved',
    'about.p1': 'Creemos que los mejores misterios no están en una pantalla. Están impresos en papel, pasados de mano en mano alrededor de una mesa y debatidos hasta que alguien golpea una foto y dice: «Mira esto».',
    'about.p2': 'Unsolved trae la energía de las novelas de detectives de los 60, la intriga de una búsqueda de artefactos al estilo Indiana Jones y la diversión social de una noche de juegos de mesa — todo dentro de un caso frío que puedes tocar.',
    'footer.tagline': 'Juegos de detective en papel, casos sin resolver.',
    'footer.shop': 'Tienda',
    'footer.allGames': 'Todos los casos',
    'footer.support': 'Soporte',
    'footer.rules': 'Reglas del juego',
    'footer.contact': 'Contáctanos',
    'footer.copyright': '&copy; 2026 Unsolved. Todos los casos permanecen abiertos hasta que los resuelvas.',
    'modal.story': 'La historia hasta ahora',
    'modal.contents': 'Dentro del sobre',
    'modal.buy': 'Comprar caso',
    'modal.demo': 'Pago demo — no se procesa pago real.',
    'checkout.ok': 'Volver a los casos'
  }
};

const defaultLang = 'en';
let currentLang = defaultLang;

function getStoredLang() {
  try {
    const stored = localStorage.getItem('unsolved-lang');
    if (stored && translations[stored]) return stored;
  } catch (e) {}
  return defaultLang;
}

function setLang(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  try { localStorage.setItem('unsolved-lang', lang); } catch (e) {}

  const select = document.getElementById('lang-switch');
  if (select) select.value = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const value = translations[lang][key];
    if (value === undefined) return;
    el.innerHTML = value;
  });

  const options = document.querySelectorAll('#lang-switch option');
  const optionLangs = ['en','da','de','fr','es'];
  const optionLabels = { en: 'English', da: 'Dansk', de: 'Deutsch', fr: 'Français', es: 'Español' };
  options.forEach((opt, i) => {
    opt.textContent = optionLabels[optionLangs[i]];
  });
}

function initI18n() {
  const stored = getStoredLang();
  const select = document.getElementById('lang-switch');
  if (select) {
    select.addEventListener('change', (e) => setLang(e.target.value));
  }
  setLang(stored);
}

// Globals used by main.js (classic script, no modules)