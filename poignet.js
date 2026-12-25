// La montre portée : un poignet au tour choisi, le chemin que suit le bracelet et le réglage qui en découle. Cotes en millimètres.
import { balayage } from "./geometrie.js";
import { cotes } from "./montres.js";

// Section du poignet : ovale aplati, 1,36 fois plus large que haut. Proportions moyennes : la largeur reste une estimation.
const CARRE = 2.6, PLAT = 1.36, GARDE = 1.35;
const bord = (a) => { const c = Math.cos(a), s = Math.sin(a), q = (Math.abs(c) ** CARRE + Math.abs(s) ** CARRE) ** (-1 / CARRE); return [c * q, (s * q) / PLAT]; };
const TOUR = (() => { let l = 0; for (let i = 0, p = bord(0); i < 1440; i++) { const q = bord(((i + 1) * Math.PI) / 720); l += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } return l; })();
export const largeur = (tour) => (2 * tour) / TOUR;

// Demi-boucle du bracelet, de la corne de midi jusque sous le poignet ; l'autre moitié en est l'image
export function enrouler({ R, ep }, tour) {
  const a = largeur(tour) / 2, z0 = -5.4 - ep - a / PLAT, z = -2.9 - ep / 2, P = [R + 1.5, z - 1.1], peau = [];
  for (let i = 0; i <= 240; i++) { const t = Math.PI / 2 - (i * Math.PI) / 240, [y, h] = bord(t), nx = (Math.abs(y) ** (CARRE - 1)) * Math.sign(y), nz = (Math.abs(h * PLAT) ** (CARRE - 1)) * Math.sign(h) * PLAT, l = Math.hypot(nx, nz); peau.push([y * a + (nx / l) * GARDE, z0 + h * a + (nz / l) * GARDE]); }
  // Le brin quitte la corne en ligne droite et rejoint la peau par la tangente
  let k = 0, haut = -9; peau.forEach(([y, h], i) => { const f = Math.atan2(y - P[0], P[1] - h); if (h < P[1] && f > haut) { haut = f; k = i; } });
  const brut = [[17.8, z], P, ...peau.slice(k)], cumul = [0]; for (let i = 1; i < brut.length; i++) cumul.push(cumul[i - 1] + Math.hypot(brut[i][0] - brut[i - 1][0], brut[i][1] - brut[i - 1][1]));
  const long = cumul.at(-1), n = Math.round(long), pas = long / n, lire = (s) => { let i = 1; while (i < brut.length - 1 && cumul[i] < s) i++; const t = (s - cumul[i - 1]) / (cumul[i] - cumul[i - 1] || 1); return [0, 1].map((d) => brut[i - 1][d] + (brut[i][d] - brut[i - 1][d]) * t); };
  let pts = Array.from({ length: n + 1 }, (_, i) => lire(i * pas)); for (let r = 0; r < 6; r++) pts = pts.map((p, i) => (i && i < n ? [0, 1].map((d) => (pts[i - 1][d] + 2 * p[d] + pts[i + 1][d]) / 4) : p));
  const point = (s) => { const x = Math.max(0, Math.min(n - 1e-6, s / pas)), i = Math.floor(x), t = x - i; return [0, 1].map((d) => pts[i][d] + (pts[i + 1][d] - pts[i][d]) * t); };
  // dessus : angle de la face extérieure par rapport à l'axe du cadran
  return { long, pince: cumul[1], point: (s) => [0, ...point(s)], angle: (s) => { const p = point(s - 0.5), q = point(s + 0.5); return Math.atan2(p[1] - q[1], q[0] - p[0]); } };
}
// Support d'exposition en forme de poignet, du côté de l'avant-bras (x négatif) à celui de la main
let forme; const REPERE = 170;
export function support(tour, ep) {
  forme ||= balayage(Array.from({ length: 61 }, (_, i) => { const x = -110 + i * 3.6, b = largeur(REPERE) / PLAT; return [x, 0, -b * epais(x) * 0.5 - 0.02 * Math.max(0, Math.abs(x) - 22) ** 1.15]; }), [0, 1, 0], (t) => { const x = -110 + t * 216, l = largeur(REPERE); return [l * large(x), (l / PLAT) * epais(x)]; }, 96, CARRE);
  const k = tour / REPERE; return { g: forme, m: [k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, 0, 0, -5.4 - ep, 1] };
}
const doux = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const large = (x) => 1 + 0.3 * doux(-8, -110, x) + 0.34 * doux(16, 78, x), epais = (x) => 1 + 0.32 * doux(-8, -110, x) - 0.1 * doux(18, 80, x);

// Réglage : trois longueurs de cuir (brin court / brin long), sept trous tous les 7 mm ; ou un nombre de maillons
const CUIRS = [["standard", 75, 115], ["court", 70, 105], ["long", 80, 125]], TROUS = ["1er", "2e", "3e", "4e", "5e", "6e", "7e"], MAILLON = 4.4, FERMOIR = 38;
export function reglage(mod, bracelet, tour) {
  const c = enrouler(mod, tour), boucle = 2 * (c.long - c.pince), l = largeur(tour), libre = (l - cotes(mod).cornes) / 2;
  if (bracelet === "maillons") return { largeur: l, libre, texte: `${Math.round((boucle - FERMOIR) / MAILLON)} maillons, plus le fermoir` };
  const essais = CUIRS.map(([n, a, b]) => [n, a, b, Math.round((boucle - a - b + 65) / 7) + 1]), [nom, a, b, trou] = essais.find((q) => q[3] > 1 && q[3] < 7) || essais.sort((p, q) => Math.abs(p[3] - 4) - Math.abs(q[3] - 4))[0];
  return { largeur: l, libre, texte: `longueur ${nom === "court" ? "courte" : nom === "long" ? "longue" : nom} (${a} et ${b}\u00a0mm), boucle au ${TROUS[Math.max(0, Math.min(6, trou - 1))]} trou sur 7` };
}
