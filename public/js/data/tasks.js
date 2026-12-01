/**
 * Taaksjablonen voor de automatische planning.
 *
 *  id      unieke sleutel
 *  title   taakomschrijving
 *  offset  aantal dagen ten opzichte van de feestdag (negatief = vooraf)
 *  ifItem  optioneel: taak alleen als dit artikel in de planning staat
 *  ifCat   optioneel: taak alleen als deze categorie artikelen bevat
 *  concepts optioneel: alleen bij deze concepten
 */
export const TASK_TEMPLATES = [
  // 8 weken vooraf
  { id: 't-datum', title: 'Datum en tijden definitief vastleggen', offset: -56 },
  { id: 't-locatie', title: 'Locatie kiezen en reserveren', offset: -56, ifItem: 'locatie' },
  { id: 't-gasten', title: 'Gastenlijst opstellen', offset: -56, ifItem: 'gastenlijst' },
  { id: 't-savedate', title: 'Save-the-date sturen', offset: -56, concepts: ['bruiloft'] },
  { id: 't-fotograaf', title: 'Fotograaf vastleggen', offset: -56, ifItem: 'fotograaf' },
  { id: 't-dj', title: 'DJ of band boeken', offset: -56, ifItem: 'dj' },
  { id: 't-tent', title: 'Partytent reserveren (koop of huur)', offset: -49, ifItem: 'partytent' },
  // 6 weken
  { id: 't-uitnodigingen', title: 'Uitnodigingen versturen', offset: -42, ifItem: 'uitnodigingen' },
  { id: 't-huur', title: 'Huurartikelen reserveren (meubilair, servies, glazen)', offset: -42, ifStatus: 'rent' },
  // 4 weken
  { id: 't-decoratie', title: 'Decoratie uitzoeken en bestellen', offset: -28, ifCat: 'decoratie' },
  { id: 't-catering', title: 'Menu kiezen en catering regelen', offset: -28, ifCat: 'catering' },
  { id: 't-muziek', title: 'Muziek regelen en playlist starten', offset: -28, ifCat: 'muziek' },
  { id: 't-kleding', title: 'Kostuum of outfit regelen', offset: -28, ifCat: 'entourage' },
  { id: 't-spellen', title: 'Spelletjes en activiteiten voorbereiden', offset: -21, ifCat: 'spelletjes' },
  // 2 weken
  { id: 't-aanmeldingen', title: 'Aanmeldingen nalopen en aantal gasten bijwerken', offset: -14 },
  { id: 't-bestellingen', title: 'Controleren of alle bestellingen onderweg zijn', offset: -14, ifStatus: 'buy' },
  { id: 't-buren', title: 'Buren informeren', offset: -14, ifItem: 'buren' },
  // 1 week
  { id: 't-boodschappen', title: 'Boodschappenlijst maken en houdbare boodschappen doen', offset: -7 },
  { id: 't-dranken', title: 'Dranken en ijsblokjes inslaan', offset: -7, ifCat: 'dranken' },
  { id: 't-laatste', title: 'Laatste benodigdheden kopen', offset: -7 },
  { id: 't-taart', title: 'Taart bestellen of ingrediënten halen', offset: -7, ifItem: 'taart' },
  { id: 't-weer', title: 'Weersverwachting checken en plan B maken', offset: -5, ifCat: 'partytent' },
  // 1 dag vooraf
  { id: 't-ophangen', title: 'Decoratie ophangen', offset: -1, ifCat: 'decoratie' },
  { id: 't-tafels', title: 'Tafels en stoelen klaarzetten', offset: -1, ifCat: 'meubilair' },
  { id: 't-koeling', title: 'Dranken koelen', offset: -1, ifCat: 'dranken' },
  { id: 't-verse', title: 'Verse boodschappen halen', offset: -1, ifCat: 'catering' },
  { id: 't-tentopzet', title: 'Partytent opzetten', offset: -1, ifItem: 'partytent' },
  { id: 't-huurophalen', title: 'Huurartikelen ophalen of in ontvangst nemen', offset: -1, ifStatus: 'rent' },
  // Feestdag
  { id: 't-eten', title: 'Eten klaarzetten en hapjes voorbereiden', offset: 0, ifCat: 'catering' },
  { id: 't-bbq', title: 'Barbecue op tijd aansteken', offset: 0, ifItem: 'barbecue' },
  { id: 't-muziekaan', title: 'Muziek en verlichting testen', offset: 0 },
  { id: 't-genieten', title: 'Genieten van je feest!', offset: 0 },
  // Na afloop
  { id: 't-opruimen', title: 'Opruimen en huurartikelen terugbrengen', offset: 1 },
  { id: 't-bedanken', title: 'Gasten bedanken en foto\'s delen', offset: 2 },
];
