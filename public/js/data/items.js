/**
 * Artikelenbibliotheek: alle benodigdheden op één plek.
 *
 * Velden
 *  key        unieke sleutel (niet wijzigen zodra planningen in gebruik zijn)
 *  name       productnaam
 *  cat        categorie-id (zie categories.js)
 *  desc       korte omschrijving
 *  unit       eenheid van het berekende aantal ('stuks', 'sets', 'liter', ...)
 *  rule       rekenregel voor het aantal (zie js/core/calc.js):
 *               { type: 'fixed', n }                 vast aantal
 *               { type: 'perGuest', per, min? }      aantal per gast
 *               { type: 'perGroup', size, n?, min? } n stuks per groep van `size` gasten
 *  pack       optioneel: afronden naar hele verpakkingen { size, unit }
 *  priority   standaardprioriteit: 'essentieel' | 'aanbevolen' | 'optioneel'
 *  search     zoekterm voor webshops. {thema} wordt vervangen door de zoekterm van het concept.
 *  styled     true = de gekozen feeststijl wordt aan de zoekterm toegevoegd
 *  buyable    false = geen productlinks (bv. "gastenlijst maken")
 *  rentable   true = 'huren' is een logische keuze; toont een verhuur-zoeklink
 *  rentSearch zoekterm voor verhuur (locatie wordt toegevoegd)
 *  links      optioneel: vaste productlinks per aanbieder, bv. { bol: 'https://www.bol.com/nl/nl/p/...' }
 *  core       true = standaard voorgesteld bij een eigen feest in deze categorie
 *  keywords   extra woorden waarop het feestidee-veld dit artikel herkent
 */
export const ITEMS = [
  // ── Decoratie ────────────────────────────────────────────────
  { key: 'slingers', name: 'Slingers & vlaggenlijnen', cat: 'decoratie', desc: 'Sfeervolle slingers voor wanden, plafond of tuin.', unit: 'stuks', rule: { type: 'perGroup', size: 10, min: 2 }, priority: 'aanbevolen', search: '{thema} slinger', styled: true, core: true, keywords: ['slinger', 'vlaggetjes'] },
  { key: 'ballonnen', name: 'Ballonnen', cat: 'decoratie', desc: 'Latex- of folieballonnen in de kleuren van je thema.', unit: 'stuks', rule: { type: 'perGuest', per: 1.5, min: 20 }, pack: { size: 25, unit: 'zakken' }, priority: 'aanbevolen', search: '{thema} ballonnen', styled: true, core: true, keywords: ['ballon'] },
  { key: 'ballonnenboog', name: 'Ballonnenboog-set', cat: 'decoratie', desc: 'Complete set voor een ballonnenboog als blikvanger.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: '{thema} ballonnenboog set', styled: true, keywords: ['ballonnenboog', 'boog'] },
  { key: 'ballonpomp', name: 'Ballonpomp', cat: 'decoratie', desc: 'Handige elektrische of handpomp; scheelt veel blazen.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: 'elektrische ballonpomp' },
  { key: 'tafelkleden', name: 'Tafelkleden of lopers', cat: 'decoratie', desc: 'Stoffen of papieren tafelkleden, of een elegante tafelloper.', unit: 'stuks', rule: { type: 'perGroup', size: 8, min: 1 }, priority: 'aanbevolen', search: '{thema} tafelkleed', styled: true, rentable: true, rentSearch: 'tafelkleden huren', core: true, keywords: ['tafelkleed', 'loper'] },
  { key: 'tafeldecoratie', name: 'Tafeldecoratie & confetti', cat: 'decoratie', desc: 'Tafelconfetti, kleine ornamenten en accenten per tafel.', unit: 'sets', rule: { type: 'perGroup', size: 8, min: 1 }, priority: 'aanbevolen', search: '{thema} tafeldecoratie', styled: true, core: true },
  { key: 'bloemen', name: 'Bloemen & groen', cat: 'decoratie', desc: 'Verse of zijden bloemen in vazen als tafelstuk.', unit: 'boeketten', rule: { type: 'perGroup', size: 8, min: 1 }, priority: 'optioneel', search: '{thema} tafelstuk bloemen', styled: true, keywords: ['bloemen', 'boeket'] },
  { key: 'servetten-deco', name: 'Servetten met print', cat: 'decoratie', desc: 'Papieren servetten passend bij het thema.', unit: 'stuks', rule: { type: 'perGuest', per: 2 }, pack: { size: 20, unit: 'pakken' }, priority: 'aanbevolen', search: '{thema} servetten', styled: true, core: true },
  { key: 'fotowand', name: 'Fotowand / backdrop', cat: 'decoratie', desc: 'Achtergrond voor groepsfoto\'s en selfies.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: '{thema} backdrop fotowand', styled: true, rentable: true, rentSearch: 'fotowand huren', keywords: ['fotowand', 'photobooth', 'backdrop'] },
  { key: 'kaarsen', name: 'Kaarsen & houders', cat: 'decoratie', desc: 'Dinerkaarsen, waxinelichtjes of LED-kaarsen voor sfeer.', unit: 'stuks', rule: { type: 'perGroup', size: 4, min: 6 }, priority: 'optioneel', search: '{thema} kaarsen', styled: true, keywords: ['kaars', 'kaarsen'] },
  { key: 'naamkaartjes', name: 'Naamkaartjes', cat: 'decoratie', desc: 'Plaatskaartjes voor een verzorgde tafelschikking.', unit: 'stuks', rule: { type: 'perGuest', per: 1 }, pack: { size: 50, unit: 'pakken' }, priority: 'optioneel', search: 'naamkaartjes tafel', styled: true },
  { key: 'letterbord', name: 'Welkomstbord', cat: 'decoratie', desc: 'Letterbord of krijtbord om gasten te verwelkomen.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: 'welkomstbord letterbord', styled: true },
  { key: 'kerstboom', name: 'Kerstboom', cat: 'decoratie', desc: 'Echte of kunstkerstboom als middelpunt.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'essentieel', search: 'kunstkerstboom' },
  { key: 'kerstballen', name: 'Kerstballen & piek', cat: 'decoratie', desc: 'Kerstballen, piek en hangers voor de boom.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'aanbevolen', search: 'kerstballen set', styled: true },
  { key: 'pompoenen', name: 'Pompoenen', cat: 'decoratie', desc: 'Echte pompoenen om uit te hollen of kunstpompoenen.', unit: 'stuks', rule: { type: 'perGroup', size: 6, min: 3 }, priority: 'aanbevolen', search: 'halloween pompoen decoratie' },
  { key: 'spinnenwebben', name: 'Spinnenwebben & griezeldecoratie', cat: 'decoratie', desc: 'Nepspinnenweb, skeletten en griezelige accenten.', unit: 'sets', rule: { type: 'perGroup', size: 15, min: 1 }, priority: 'essentieel', search: 'halloween decoratie set spinnenweb' },
  { key: 'cijferballon', name: 'Cijfer- of letterballonnen', cat: 'decoratie', desc: 'Grote folieballonnen met leeftijd, jaartal of naam.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'aanbevolen', search: '{thema} cijferballon folie', styled: true, keywords: ['cijferballon', 'leeftijd'] },
  { key: 'babyshower-deco', name: 'Babyshower-decoratieset', cat: 'decoratie', desc: 'Banner, taartdecoratie en ballonnen in pasteltinten.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'essentieel', search: 'babyshower decoratie set', styled: true },
  { key: 'confetti-kanon', name: 'Confettikanonnen', cat: 'decoratie', desc: 'Voor een feestelijk moment, zoals om middernacht.', unit: 'stuks', rule: { type: 'perGroup', size: 5, min: 4 }, priority: 'optioneel', search: 'confetti kanon', keywords: ['confetti'] },

  // ── Verlichting ─────────────────────────────────────────────
  { key: 'lichtsnoeren', name: 'Lichtsnoeren', cat: 'verlichting', desc: 'Warme lichtjes voor binnen of in de tuin.', unit: 'stuks', rule: { type: 'perGroup', size: 15, min: 2 }, priority: 'aanbevolen', search: 'lichtsnoer {thema}', styled: true, core: true, keywords: ['lichtjes', 'lichtsnoer', 'verlichting'] },
  { key: 'prikkabel', name: 'Prikkabel met lampen', cat: 'verlichting', desc: 'Buitenverlichting met grote lampen voor een feestelijke sfeer.', unit: 'stuks', rule: { type: 'perGroup', size: 30, min: 1 }, priority: 'optioneel', search: 'prikkabel buiten feestverlichting', styled: true, rentable: true, rentSearch: 'feestverlichting huren' },
  { key: 'lampionnen', name: 'Lampionnen', cat: 'verlichting', desc: 'Papieren of solar lampionnen.', unit: 'stuks', rule: { type: 'perGroup', size: 5, min: 5 }, priority: 'optioneel', search: '{thema} lampionnen', styled: true, keywords: ['lampion'] },
  { key: 'fakkels', name: 'Tuinfakkels', cat: 'verlichting', desc: 'Fakkels of windlichten langs paden en terras.', unit: 'stuks', rule: { type: 'perGroup', size: 10, min: 4 }, priority: 'optioneel', search: 'tuinfakkels' },
  { key: 'discolamp', name: 'Discolamp / partylight', cat: 'verlichting', desc: 'Lichteffecten voor de dansvloer.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: 'discolamp party licht', rentable: true, rentSearch: 'lichtset feest huren', keywords: ['disco', 'dansen', 'dansvloer'] },

  // ── Meubilair ───────────────────────────────────────────────
  { key: 'stoelen', name: 'Stoelen', cat: 'meubilair', desc: 'Zitplaatsen voor ongeveer 80% van de gasten.', unit: 'stuks', rule: { type: 'perGuest', per: 0.8, min: 4 }, priority: 'essentieel', search: 'klapstoel', rentable: true, rentSearch: 'stoelen huren', core: true, keywords: ['stoelen'] },
  { key: 'tafels', name: 'Tafels', cat: 'meubilair', desc: 'Tafels voor eten en zitten (circa 8 personen per tafel).', unit: 'stuks', rule: { type: 'perGroup', size: 8, min: 1 }, priority: 'essentieel', search: 'klaptafel', rentable: true, rentSearch: 'tafels huren', core: true, keywords: ['tafels'] },
  { key: 'statafels', name: 'Statafels', cat: 'meubilair', desc: 'Voor een borrelopstelling: één statafel per 10 gasten.', unit: 'stuks', rule: { type: 'perGroup', size: 10, min: 2 }, priority: 'aanbevolen', search: 'statafel', rentable: true, rentSearch: 'statafels huren', keywords: ['statafel', 'borrel'] },
  { key: 'statafelrokken', name: 'Statafelrokken', cat: 'meubilair', desc: 'Stretchhoezen voor een verzorgde uitstraling.', unit: 'stuks', rule: { type: 'perGroup', size: 10, min: 2 }, priority: 'optioneel', search: 'statafelrok stretch', styled: true, rentable: true, rentSearch: 'statafelrok huren' },
  { key: 'biersets', name: 'Biertafelsets', cat: 'meubilair', desc: 'Tafel met twee banken, plek voor ongeveer 8 personen.', unit: 'sets', rule: { type: 'perGroup', size: 8, min: 1 }, priority: 'aanbevolen', search: 'biertafelset', rentable: true, rentSearch: 'biertafelset huren', keywords: ['bierbank', 'biertafel', 'banken'] },
  { key: 'loungeset', name: 'Loungehoek / poefs', cat: 'meubilair', desc: 'Kussens, poefs of loungebank voor een relaxte zithoek.', unit: 'stuks', rule: { type: 'perGroup', size: 6, min: 2 }, priority: 'optioneel', search: 'poef lounge buiten', styled: true, rentable: true, rentSearch: 'loungemeubilair huren', keywords: ['lounge', 'poef'] },
  { key: 'kinderstoeltjes', name: 'Kindertafel en -stoeltjes', cat: 'meubilair', desc: 'Lage tafel en stoeltjes voor de kleinste gasten.', unit: 'sets', rule: { type: 'perGroup', size: 6, min: 1 }, priority: 'aanbevolen', search: 'kindertafel met stoeltjes' },

  // ── Catering ────────────────────────────────────────────────
  { key: 'hapjes', name: 'Hapjes & borrelplanken', cat: 'catering', desc: 'Reken op ca. 8 hapjes per gast voor een avond.', unit: 'hapjes', rule: { type: 'perGuest', per: 8 }, priority: 'essentieel', search: 'borrelplank', buyable: true, core: true, keywords: ['hapjes', 'borrel', 'snacks'] },
  { key: 'chips', name: 'Chips & nootjes', cat: 'catering', desc: 'Ongeveer één zak per 4 gasten.', unit: 'zakken', rule: { type: 'perGroup', size: 4, min: 2 }, priority: 'aanbevolen', search: 'chips grootverpakking', core: true },
  { key: 'taart', name: 'Taart', cat: 'catering', desc: 'Ca. 1 punt per gast; een taart van 12 punten per 12 gasten.', unit: 'taarten', rule: { type: 'perGroup', size: 12, min: 1 }, priority: 'essentieel', search: '{thema} taart decoratie', styled: true, keywords: ['taart'] },
  { key: 'bbq-vlees', name: 'BBQ-vlees & vegetarisch', cat: 'catering', desc: 'Ca. 3 stuks (± 250 g) per gast, met vegetarische opties.', unit: 'stuks', rule: { type: 'perGuest', per: 3 }, priority: 'essentieel', search: 'bbq pakket', keywords: ['bbq', 'barbecue', 'vlees'] },
  { key: 'salades', name: 'Salades & bijgerechten', cat: 'catering', desc: 'Ca. 150 gram salade per gast.', unit: 'kg', rule: { type: 'perGuest', per: 0.15, min: 1 }, priority: 'aanbevolen', search: 'saladeschaal groot', keywords: ['salade'] },
  { key: 'stokbrood', name: 'Stokbrood & dips', cat: 'catering', desc: 'Eén stokbrood per 4 gasten plus kruidenboter en dips.', unit: 'stokbroden', rule: { type: 'perGroup', size: 4, min: 2 }, priority: 'aanbevolen', search: 'tapas dipschaaltjes' },
  { key: 'diner', name: 'Diner / hoofdgerecht', cat: 'catering', desc: 'Hoofdgerecht per gast: zelf koken of catering.', unit: 'porties', rule: { type: 'perGuest', per: 1 }, priority: 'essentieel', search: 'gourmetset', rentable: true, rentSearch: 'catering', keywords: ['diner', 'eten', 'catering'] },
  { key: 'gourmetset', name: 'Gourmetstel / steengrill', cat: 'catering', desc: 'Eén gourmetstel per 8 personen.', unit: 'stuks', rule: { type: 'perGroup', size: 8, min: 1 }, priority: 'optioneel', search: 'gourmetstel 8 personen', rentable: true, rentSearch: 'gourmetstel huren', keywords: ['gourmet', 'gourmetten'] },
  { key: 'oliebollen', name: 'Oliebollen & appelflappen', cat: 'catering', desc: 'Ca. 3 per gast. Zelf bakken of kant-en-klaar halen.', unit: 'stuks', rule: { type: 'perGuest', per: 3 }, priority: 'essentieel', search: 'oliebollen bakken set' },
  { key: 'kindertraktaties', name: 'Traktaties & snoep', cat: 'catering', desc: 'Kindvriendelijke snacks en traktaties.', unit: 'porties', rule: { type: 'perGuest', per: 1 }, priority: 'essentieel', search: 'traktatie kinderfeest', styled: true, keywords: ['snoep', 'traktatie'] },
  { key: 'griezelhapjes', name: 'Griezelhapjes', cat: 'catering', desc: 'Thema-hapjes zoals mummie-worstjes en spinnencupcakes.', unit: 'porties', rule: { type: 'perGuest', per: 1 }, priority: 'aanbevolen', search: 'halloween bakvormen' },
  { key: 'ijs', name: 'IJs & desserts', cat: 'catering', desc: 'Een frisse afsluiter, ca. 1 portie per gast.', unit: 'porties', rule: { type: 'perGuest', per: 1 }, priority: 'optioneel', search: 'ijscoupes glazen', keywords: ['ijs', 'dessert'] },

  // ── Servies & bestek ────────────────────────────────────────
  { key: 'borden', name: 'Borden', cat: 'servies', desc: 'Ca. 1,5 bord per gast (hoofdgerecht en dessert).', unit: 'stuks', rule: { type: 'perGuest', per: 1.5 }, pack: { size: 25, unit: 'pakken' }, priority: 'essentieel', search: '{thema} borden wegwerp', styled: true, rentable: true, rentSearch: 'servies huren', core: true },
  { key: 'bestek', name: 'Bestek', cat: 'servies', desc: 'Vork, mes en lepel per gast, plus extra voor dessert.', unit: 'sets', rule: { type: 'perGuest', per: 1.5 }, pack: { size: 24, unit: 'pakken' }, priority: 'essentieel', search: 'herbruikbaar bestek set feest', rentable: true, rentSearch: 'bestek huren', core: true },
  { key: 'glazen', name: 'Glazen', cat: 'servies', desc: 'Reken op 3 glazen per gast gedurende de avond.', unit: 'stuks', rule: { type: 'perGuest', per: 3 }, pack: { size: 24, unit: 'dozen' }, priority: 'essentieel', search: 'feestglazen kunststof herbruikbaar', styled: true, rentable: true, rentSearch: 'glazen huren', core: true, keywords: ['glazen'] },
  { key: 'champagneglazen', name: 'Champagneglazen', cat: 'servies', desc: 'Voor de toost: één per gast.', unit: 'stuks', rule: { type: 'perGuest', per: 1 }, pack: { size: 12, unit: 'dozen' }, priority: 'aanbevolen', search: 'champagneglazen', styled: true, rentable: true, rentSearch: 'champagneglazen huren', keywords: ['champagne', 'proosten', 'toost'] },
  { key: 'bekers', name: 'Bekers', cat: 'servies', desc: 'Herbruikbare of papieren bekers, ca. 3 per gast.', unit: 'stuks', rule: { type: 'perGuest', per: 3 }, pack: { size: 50, unit: 'pakken' }, priority: 'aanbevolen', search: '{thema} bekers', styled: true },
  { key: 'serveerschalen', name: 'Serveerschalen', cat: 'servies', desc: 'Schalen en plateaus voor hapjes en salades.', unit: 'stuks', rule: { type: 'perGroup', size: 6, min: 3 }, priority: 'aanbevolen', search: 'serveerschalen set', styled: true, core: true },
  { key: 'taartschep', name: 'Taartschep & mes', cat: 'servies', desc: 'Om de taart netjes aan te snijden.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: 'taartschep set' },
  { key: 'drankdispenser', name: 'Drankdispenser', cat: 'servies', desc: 'Voor limonade, ice tea of punch.', unit: 'stuks', rule: { type: 'perGroup', size: 25, min: 1 }, priority: 'optioneel', search: 'drankdispenser met kraan', styled: true, keywords: ['punch', 'limonade'] },

  // ── Dranken ─────────────────────────────────────────────────
  { key: 'frisdrank', name: 'Frisdrank & water', cat: 'dranken', desc: 'Ca. 1 liter per gast; flessen van 1,5 liter.', unit: 'liter', rule: { type: 'perGuest', per: 1 }, pack: { size: 1.5, unit: 'flessen' }, priority: 'essentieel', search: 'frisdrank multipak', core: true },
  { key: 'bier', name: 'Bier', cat: 'dranken', desc: 'Ca. 1,5 liter per volwassen gast voor een avond.', unit: 'liter', rule: { type: 'perGuest', per: 1.5 }, pack: { size: 7.2, unit: 'kratten' }, priority: 'aanbevolen', search: 'biertap thuis', rentable: true, rentSearch: 'biertap huren', keywords: ['bier', 'tap'] },
  { key: 'wijn', name: 'Wijn', cat: 'dranken', desc: 'Ca. een halve fles per gast voor een diner of borrel.', unit: 'flessen', rule: { type: 'perGuest', per: 0.5, min: 2 }, priority: 'aanbevolen', search: 'wijnkoeler', keywords: ['wijn'] },
  { key: 'bubbels', name: 'Bubbels voor de toost', cat: 'dranken', desc: 'Eén fles per 6 gasten voor een toost.', unit: 'flessen', rule: { type: 'perGroup', size: 6, min: 1 }, priority: 'aanbevolen', search: 'champagnekoeler', keywords: ['bubbels', 'prosecco', 'cava'] },
  { key: 'alcoholvrij', name: 'Alcoholvrije alternatieven', cat: 'dranken', desc: 'Alcoholvrij bier, mocktails en 0.0-bubbels.', unit: 'liter', rule: { type: 'perGroup', size: 5, min: 2 }, priority: 'aanbevolen', search: 'mocktail set', keywords: ['alcoholvrij', 'mocktail'] },
  { key: 'ijsblokjes', name: 'IJsblokjes', cat: 'dranken', desc: 'Ca. 0,5 kg per gast; zakken van 2,5 kg.', unit: 'kg', rule: { type: 'perGuest', per: 0.5, min: 2.5 }, pack: { size: 2.5, unit: 'zakken' }, priority: 'aanbevolen', search: 'ijsblokjesmaker', core: true },
  { key: 'koelbox', name: 'Koelbox / drankkoeler', cat: 'dranken', desc: 'Om dranken koel te houden, zeker buiten.', unit: 'stuks', rule: { type: 'perGroup', size: 20, min: 1 }, priority: 'aanbevolen', search: 'koelbox groot', rentable: true, rentSearch: 'koelkast huren feest', keywords: ['koelbox', 'koeling'] },
  { key: 'koffie-thee', name: 'Koffie & thee', cat: 'dranken', desc: 'Ca. 1,5 kop per gast.', unit: 'koppen', rule: { type: 'perGuest', per: 1.5 }, priority: 'aanbevolen', search: 'koffiezetapparaat grote capaciteit', keywords: ['koffie', 'thee'] },
  { key: 'glühwein', name: 'Glühwein of warme chocolademelk', cat: 'dranken', desc: 'Ca. 0,3 liter per gast voor een warme winterborrel.', unit: 'liter', rule: { type: 'perGuest', per: 0.3, min: 2 }, priority: 'optioneel', search: 'glühwein pan dispenser', keywords: ['glühwein', 'chocolademelk'] },
  { key: 'cocktailset', name: 'Cocktailset', cat: 'dranken', desc: 'Shaker, maatbeker en accessoires voor een cocktailbar.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: 'cocktailset', styled: true, keywords: ['cocktail', 'cocktails'] },

  // ── Geluid & muziek ─────────────────────────────────────────
  { key: 'speaker', name: 'Bluetooth-speaker', cat: 'muziek', desc: 'Krachtige speaker voor achtergrondmuziek.', unit: 'stuks', rule: { type: 'perGroup', size: 40, min: 1 }, priority: 'essentieel', search: 'bluetooth party speaker', rentable: true, rentSearch: 'geluidsset huren', core: true, keywords: ['muziek', 'speaker'] },
  { key: 'playlist', name: 'Playlist samenstellen', cat: 'muziek', desc: 'Stel vooraf een playlist samen voor elk moment van het feest.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'aanbevolen', buyable: false, core: true },
  { key: 'microfoon', name: 'Microfoon', cat: 'muziek', desc: 'Voor speeches, toosts of karaoke.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: 'draadloze microfoon speaker', rentable: true, rentSearch: 'microfoon huren', keywords: ['speech', 'karaoke', 'microfoon'] },
  { key: 'dj', name: 'DJ of live band', cat: 'muziek', desc: 'Professionele muziek voor een dansfeest.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', buyable: false, rentable: true, rentSearch: 'dj boeken', keywords: ['dj', 'band', 'live muziek'] },

  // ── Partytenten & buiten ────────────────────────────────────
  { key: 'partytent', name: 'Partytent', cat: 'partytent', desc: 'Eén tent van 6×3 m biedt plek aan circa 30 staande gasten.', unit: 'stuks', rule: { type: 'perGroup', size: 30, min: 1 }, priority: 'aanbevolen', search: 'partytent 3x6', rentable: true, rentSearch: 'partytent huren', keywords: ['tent', 'partytent', 'buiten', 'tuin'] },
  { key: 'tentverwarming', name: 'Terrasverwarming', cat: 'partytent', desc: 'Voor koelere avonden: één heater per 15 gasten.', unit: 'stuks', rule: { type: 'perGroup', size: 15, min: 1 }, priority: 'optioneel', search: 'terrasverwarmer', rentable: true, rentSearch: 'terrasverwarmer huren', keywords: ['verwarming', 'heater'] },
  { key: 'parasols', name: 'Parasols', cat: 'partytent', desc: 'Schaduw op zonnige dagen.', unit: 'stuks', rule: { type: 'perGroup', size: 15, min: 1 }, priority: 'optioneel', search: 'parasol groot', rentable: true, rentSearch: 'parasol huren' },
  { key: 'barbecue', name: 'Barbecue', cat: 'partytent', desc: 'Eén grote barbecue per 15 gasten.', unit: 'stuks', rule: { type: 'perGroup', size: 15, min: 1 }, priority: 'essentieel', search: 'barbecue houtskool', rentable: true, rentSearch: 'barbecue huren', keywords: ['bbq', 'barbecue'] },
  { key: 'houtskool', name: 'Houtskool & aanmaakblokjes', cat: 'partytent', desc: 'Ca. 1 kg per 4 gasten; zakken van 5 kg.', unit: 'kg', rule: { type: 'perGroup', size: 4, min: 3 }, pack: { size: 5, unit: 'zakken' }, priority: 'essentieel', search: 'houtskool briketten' },
  { key: 'bbq-gerei', name: 'BBQ-gereedschap', cat: 'partytent', desc: 'Tang, spatel, borstel en grillhandschoenen.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'aanbevolen', search: 'bbq gereedschap set' },
  { key: 'muggen', name: 'Anti-muggen', cat: 'partytent', desc: 'Citronella-kaarsen of muggenspray voor buiten.', unit: 'stuks', rule: { type: 'perGroup', size: 10, min: 2 }, priority: 'optioneel', search: 'citronella kaars buiten' },

  // ── Spelletjes & activiteiten ───────────────────────────────
  { key: 'partyspellen', name: 'Partyspellen', cat: 'spelletjes', desc: 'Kaart-, quiz- of drankspellen voor groepen.', unit: 'stuks', rule: { type: 'perGroup', size: 15, min: 1 }, priority: 'optioneel', search: 'partyspel volwassenen', core: true, keywords: ['spel', 'spellen', 'quiz'] },
  { key: 'buitenspellen', name: 'Buitenspellen', cat: 'spelletjes', desc: 'Kubb, jeu de boules, cornhole of badminton.', unit: 'sets', rule: { type: 'perGroup', size: 15, min: 1 }, priority: 'aanbevolen', search: 'kubb buitenspel', keywords: ['kubb', 'jeu de boules', 'buitenspel'] },
  { key: 'kinderspellen', name: 'Kinderspelletjes & knutsels', cat: 'spelletjes', desc: 'Spellen, knutselpakketten en prijsjes.', unit: 'sets', rule: { type: 'perGroup', size: 6, min: 1 }, priority: 'essentieel', search: 'kinderfeestje spelletjes', styled: true },
  { key: 'pinata', name: 'Piñata', cat: 'spelletjes', desc: 'Inclusief stok en snoep om te vullen.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: '{thema} pinata', keywords: ['pinata', 'piñata'] },
  { key: 'uitdeelzakjes', name: 'Uitdeelzakjes', cat: 'spelletjes', desc: 'Een cadeautje voor elke gast om mee naar huis te nemen.', unit: 'stuks', rule: { type: 'perGuest', per: 1 }, pack: { size: 12, unit: 'pakken' }, priority: 'aanbevolen', search: '{thema} uitdeelzakjes', styled: true, keywords: ['uitdeel', 'bedankje'] },
  { key: 'photobooth-props', name: 'Photobooth-props', cat: 'spelletjes', desc: 'Brillen, snorren en bordjes voor leuke foto\'s.', unit: 'sets', rule: { type: 'perGroup', size: 25, min: 1 }, priority: 'optioneel', search: '{thema} photobooth props', keywords: ['photobooth', 'props'] },
  { key: 'babyshower-spellen', name: 'Babyshower-spellen', cat: 'spelletjes', desc: 'Raadkaarten, voorspellingskaarten en adviezen voor de ouders.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'aanbevolen', search: 'babyshower spellen kaarten' },
  { key: 'gastenboek', name: 'Gastenboek', cat: 'spelletjes', desc: 'Voor lieve woorden en herinneringen.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: '{thema} gastenboek', styled: true, keywords: ['gastenboek'] },
  { key: 'vuurwerk', name: 'Vuurwerk & sterretjes', cat: 'spelletjes', desc: 'Let op de lokale regels: in veel gemeenten geldt een vuurwerkverbod.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: 'sterretjes vuurwerk', keywords: ['vuurwerk', 'sterretjes'] },

  // ── Entourage & kleding ─────────────────────────────────────
  { key: 'dresscode', name: 'Dresscode bepalen', cat: 'entourage', desc: 'Kies een dresscode en zet hem op de uitnodiging.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', buyable: false, keywords: ['dresscode'] },
  { key: 'kostuum', name: 'Kostuum of verkleedkleding', cat: 'entourage', desc: 'Een outfit voor de gastheer of -vrouw.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'aanbevolen', search: '{thema} kostuum', keywords: ['verkleed', 'kostuum', 'verkleedfeest'] },
  { key: 'schmink', name: 'Schmink & make-up', cat: 'entourage', desc: 'Voor een griezelige of feestelijke look.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: '{thema} schmink set' },
  { key: 'feesthoedjes', name: 'Feesthoedjes & accessoires', cat: 'entourage', desc: 'Hoedjes, kroontjes of brillen voor alle gasten.', unit: 'stuks', rule: { type: 'perGuest', per: 1 }, pack: { size: 12, unit: 'pakken' }, priority: 'optioneel', search: '{thema} feesthoedjes', styled: true },
  { key: 'sjerp', name: 'Sjerp of button', cat: 'entourage', desc: 'Voor de jarige, het bruidspaar of de geslaagde.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: '{thema} sjerp' },
  { key: 'fotograaf', name: 'Fotograaf', cat: 'entourage', desc: 'Iemand die het feest vastlegt: professional of handige vriend.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', buyable: false, rentable: true, rentSearch: 'fotograaf feest boeken', keywords: ['fotograaf', 'foto'] },
  { key: 'polaroid', name: 'Instantcamera & films', cat: 'entourage', desc: 'Gasten maken zelf foto\'s voor het gastenboek.', unit: 'sets', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', search: 'instant camera films' },

  // ── Praktisch ───────────────────────────────────────────────
  { key: 'gastenlijst', name: 'Gastenlijst maken', cat: 'praktisch', desc: 'Bepaal wie je uitnodigt en houd aanmeldingen bij.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'essentieel', buyable: false, core: true },
  { key: 'uitnodigingen', name: 'Uitnodigingen', cat: 'praktisch', desc: 'Digitaal of op papier. Eén per huishouden is vaak genoeg.', unit: 'stuks', rule: { type: 'perGroup', size: 2, min: 5 }, pack: { size: 10, unit: 'pakken' }, priority: 'essentieel', search: '{thema} uitnodigingen', styled: true, core: true, keywords: ['uitnodiging'] },
  { key: 'locatie', name: 'Locatie regelen', cat: 'praktisch', desc: 'Thuis, in de tuin of een gehuurde zaal: leg de locatie vast.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'essentieel', buyable: false, rentable: true, rentSearch: 'feestzaal huren', core: true },
  { key: 'vuilniszakken', name: 'Vuilniszakken', cat: 'praktisch', desc: 'Eén grote zak per 10 gasten, plus reserve.', unit: 'stuks', rule: { type: 'perGroup', size: 10, min: 5 }, pack: { size: 20, unit: 'rollen' }, priority: 'essentieel', search: 'vuilniszakken 60 liter', core: true },
  { key: 'keukenrol', name: 'Keukenpapier & doekjes', cat: 'praktisch', desc: 'Voor gemorst drinken en snel opruimen.', unit: 'rollen', rule: { type: 'perGroup', size: 10, min: 2 }, priority: 'aanbevolen', search: 'keukenpapier voordeelverpakking', core: true },
  { key: 'verlengsnoer', name: 'Verlengsnoeren', cat: 'praktisch', desc: 'Voor verlichting, muziek en apparaten.', unit: 'stuks', rule: { type: 'fixed', n: 2 }, priority: 'aanbevolen', search: 'verlengsnoer buiten', core: true },
  { key: 'ehbo', name: 'EHBO-set', cat: 'praktisch', desc: 'Pleisters en basisbenodigdheden binnen handbereik.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'aanbevolen', search: 'ehbo kit', core: true },
  { key: 'buren', name: 'Buren informeren', cat: 'praktisch', desc: 'Laat de buren weten dat er een feest is (of nodig ze uit).', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', buyable: false },
  { key: 'parkeren', name: 'Parkeren & vervoer regelen', cat: 'praktisch', desc: 'Informeer gasten over parkeren, OV of een taxi naar huis.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', buyable: false },
  { key: 'toiletten', name: 'Extra toiletvoorziening', cat: 'praktisch', desc: 'Bij grote feesten buiten: een toiletwagen per ca. 75 gasten.', unit: 'stuks', rule: { type: 'perGroup', size: 75, min: 1 }, priority: 'optioneel', buyable: false, rentable: true, rentSearch: 'toiletwagen huren' },
  { key: 'cadeaulijst', name: 'Cadeau- of wensenlijst', cat: 'praktisch', desc: 'Handig voor gasten: deel een verlanglijstje.', unit: 'stuks', rule: { type: 'fixed', n: 1 }, priority: 'optioneel', buyable: false, keywords: ['cadeau', 'wensenlijst'] },
];

export const ITEM_BY_KEY = Object.fromEntries(ITEMS.map((i) => [i.key, i]));

// Controle tijdens ontwikkeling: dubbele sleutels voorkomen.
if (ITEMS.length !== Object.keys(ITEM_BY_KEY).length) {
  console.warn('[DeFeestplanner] Dubbele artikelsleutels in items.js');
}
