// Costruisce l'URL per le chiamate all'API Overpass.
// - query: corpo della query Overpass, senza l'istruzione di output
//   (es. 'node(id:1)', 'way(id:1);node(w)', 'area(...)->.searchArea;(...;)')
// - options.timeout: timeout della query in secondi (default 120)
// - options.out: istruzione di output (default 'out center;',
//   'out center;' calcola il centroide, il modo più efficace per ottenere
//   una singola coppia di coordinate (lat, lon) da ogni elemento)

// export function useOverpass(query, { timeout = 120, out = "out center;" } = {}) {
// 	return 'https://overpass-api.de/api/interpreter?data=[out:json][timeout:' + timeout + '];'
// 	+ query
// 	+ ';' + out
// }


const OVERPASS_ENDPOINTS = [
	'https://overpass-api.de/api/interpreter',
	'https://overpass.private.coffee/api/interpreter',
	'https://overpass.kumi.systems/api/interpreter',
	'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
]

export function useOverpass(query, { timeout = 120, out = "out center;" } = {}) {
	const endpoint = OVERPASS_ENDPOINTS[Math.floor(Math.random() * OVERPASS_ENDPOINTS.length)]
	return endpoint + '?data=[out:json][timeout:' + timeout + '];'
		+ query
		+ ';' + out
}
