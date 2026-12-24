// Phase de la lune : élongation moyenne corrigée des principaux termes périodiques (Meeus), juste à un degré près.
const RAD = Math.PI / 180;
export function lune(date) {
  const T = (date / 86400000 + 2440587.5 - 2451545) / 36525, D = (297.8501921 + 445267.1114034 * T) * RAD, M = (357.5291092 + 35999.0502909 * T) * RAD, m = (134.9633964 + 477198.8675055 * T) * RAD;
  const e = D + (6.289 * Math.sin(m) - 2.1 * Math.sin(M) + 1.274 * Math.sin(2 * D - m) + 0.658 * Math.sin(2 * D) + 0.214 * Math.sin(2 * m) + 0.11 * Math.sin(D)) * RAD;
  const phase = ((e % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), deg = phase / RAD, part = (1 - Math.cos(phase)) / 2;
  const nom = deg < 12 || deg > 348 ? "nouvelle lune" : deg < 83 ? "premier croissant" : deg <= 97 ? "premier quartier" : deg < 168 ? "lune gibbeuse croissante" : deg <= 192 ? "pleine lune" : deg < 263 ? "lune gibbeuse décroissante" : deg <= 277 ? "dernier quartier" : "dernier croissant";
  return { phase, part, nom };
}
