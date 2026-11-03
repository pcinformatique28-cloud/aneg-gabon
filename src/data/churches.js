// Données de départ de l'annuaire ANEG : lieux de culte chrétiens de Libreville, Akanda et Owendo.
// Sources publiques (voir `source`). Les positions GPS sont APPROXIMATIVES (niveau quartier) :
// chaque église pourra les corriger depuis sa fiche une fois son compte validé.

export const COMMUNES = ['Libreville', 'Akanda', 'Owendo']

export const DENOM_COLORS = {
  Adventiste: '#c28a00',
  'Néo-apostolique': '#7a3fb5',
}

const SRC = {
  pratique: { titre: 'Le Pratique du Gabon – Cultes', url: 'https://lepratiquedugabon.com/rubriques/cultes/' },
  miboue: { titre: 'Miboué – Lieux de cultes', url: 'https://www.miboue.com/lieux-de-cultes/' },
  wikiNkembo: { titre: 'Wikipédia – Église Saint-Michel de Nkembo', url: 'https://fr.wikipedia.org/wiki/%C3%89glise_Saint-Michel_de_Nkembo' },
  lonely: { titre: 'Lonely Planet – Église de St-Michel de Nkembo', url: 'https://www.lonelyplanet.com/points-of-interest/eglise-de-st-michel-de-nkembo/1558372' },
  cathedrale: { titre: 'Gabonreview – Réouverture de la cathédrale', url: 'https://www.gabonreview.com/libreville-la-cathedrale-notre-dame-de-lassomption-rouvre-ses-portes-apres-une-annee-de-restauration/' },
  okala: { titre: 'Gabonreview – Paroisse d’Okala-Mikolongo', url: 'https://www.gabonreview.com/religion-une-campagne-devangelisation-a-la-paroisse-dokala-mikolongo' },
}

const e = (id, nom, denomination, commune, lieu, lat, lng, extra = {}) => ({
  id,
  nom,
  denomination,
  commune,
  lieu,
  lat,
  lng,
  precision: lat == null ? 'inconnue' : 'quartier',
  statut: 'Référencée',
  note: '',
  source: [SRC.pratique, SRC.miboue],
  ...extra,
})

export const CHURCHES = [
  // ---------- Libreville ----------


  e('adventiste-libreville', 'Église adventiste', 'Adventiste', 'Libreville', 'Lieu précis non communiqué', null, null),
  e('neo-apostolique-glass', 'Église néo-apostolique', 'Néo-apostolique', 'Libreville', 'Glass, à côté de la pharmacie', 0.403, 9.454),

  // ---------- Owendo ----------

  // ---------- Akanda ----------
]

export const getChurch = (id) => CHURCHES.find((c) => c.id === id)

export const DENOMINATIONS = [...new Set(CHURCHES.map((c) => c.denomination))]

export const norm = (s = '') =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371
  const rad = (d) => (d * Math.PI) / 180
  const dLat = rad(lat2 - lat1)
  const dLng = rad(lng2 - lng1)
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(a))
}

export const itineraire = (c) =>
  c.lat == null ? null : `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`
