// Les trois montres et leur calibre. Cotes en millimètres, origine au centre du cadran, z vers le verre.
import { Maille, anneau, arc, axe, balayage, barre, dans, doigt, fondu, lame, mul, place, plaque, rond, roue, sauf, suite, tour, tourY, tourZ, unite } from "./geometrie.js";

const TAU = Math.PI * 2, X = [1, 0, 0], reserve = {}, g = (cle, f) => (reserve[cle] ||= f());
export const METAUX = { acier: [0.78, 0.8, 0.83], rose: [0.92, 0.58, 0.42], gris: [0.79, 0.745, 0.67] };
export const poli = (c, r = 0.06) => ({ c, r, m: 1 }), brosse = (c, p, k = 0, r = 0.2) => ({ c, r, m: 1, p, k });
const BLEU = [0.016, 0.045, 0.23], LAITON = [0.83, 0.66, 0.42], NICKEL = [0.66, 0.655, 0.64], ACIER = [0.7, 0.71, 0.73], TITANE = [0.6, 0.6, 0.62], RUBIS = { c: [0.32, 0.01, 0.035], r: 0.05, m: 0, p: 12 };
export const AIGUILLES = { bleuies: poli(BLEU, 0.12), polies: poli(ACIER, 0.08), rose: poli(METAUX.rose, 0.08) };
export const CADRANS = {
  email: { c: [0.97, 0.96, 0.93], r: 0.06, m: 0, p: 6, encre: "#14161d" }, argent: { c: [0.7, 0.71, 0.73], r: 0.2, m: 1, p: 2, k: 1, encre: "#10131b" },
  nuit: { c: [0.022, 0.041, 0.112], r: 0.16, m: 1, p: 2, k: 1, encre: "#e6e9f0" }, aventurine: { c: [0.006, 0.011, 0.03], r: 0.05, m: 0, p: 7, encre: "#e6e9f0" },
};
export const MODELES = {
  heritage: { nom: "Héritage 1896", R: 19.5, Rd: 17, ep: 0, seconde: 7.2, alternances: 21600, reserve: 48, bar: 3 },
  celeste: { nom: "Céleste Tourbillon", R: 20.5, Rd: 18, ep: 1.5, seconde: 8.8, alternances: 21600, reserve: 48, bar: 3 },
  meridien: { nom: "Méridien Chronographe", R: 21, Rd: 18.4, ep: 2.8, seconde: 7.2, tourne: Math.PI / 2, alternances: 36000, reserve: 42, bar: 5 },
};
// Cotes tirées des volumes ci-dessous : R rayon du boîtier, ep supplément d'épaisseur, 20 mm entre les cornes
const CORNE = 3.75, ENTRE = 10, VERRE = 3.1, FOND = 5.4;
export const cotes = ({ R, ep }) => ( { diametre: 2 * R, epaisseur: VERRE + FOND + ep, cornes: 2 * (R + CORNE), entre: 2 * ENTRE });

/* ---------- Cadran imprimé : peint dans une toile, puis posé sur les plaques ---------- */
const romains = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
export function peindre(modele, cadran, jour, toile = document.createElement("canvas")) {
  const { Rd } = MODELES[modele], T = 2048, k = T / 2 / Rd, c = toile.getContext("2d"); toile.width = toile.height = T;
  c.setTransform(k, 0, 0, k, T / 2, T / 2); c.fillStyle = c.strokeStyle = CADRANS[cadran].encre; c.textAlign = "center"; c.textBaseline = "middle";
  const police = (t, g = 500, f = "Cormorant") => { c.font = `${g} ${t * 10}px ${f}`; };
  const mot = (s, x, y, t, a = 0, g, f) => { c.save(); c.translate(x, -y); c.rotate(a); police(t, g, f); c.scale(0.1, 0.1); const m = c.measureText(s); c.fillText(s, 0, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); c.restore(); };
  const rayon = (x, y, a, r0, r1, e) => { c.lineWidth = e; c.beginPath(); c.moveTo(x + r0 * Math.sin(a), -y - r0 * Math.cos(a)); c.lineTo(x + r1 * Math.sin(a), -y - r1 * Math.cos(a)); c.stroke(); };
  const cercle = (x, y, r, e) => { c.lineWidth = e; c.beginPath(); c.arc(x, -y, r, 0, TAU); c.stroke(); };
  const point = (x, y, r) => { c.beginPath(); c.arc(x, -y, r, 0, TAU); c.fill(); };
  const autour = (s, r, a, t) => { police(t, 500, '"Inter Tight"'); for (const l of s) { const w = (c.measureText(l).width / 10 + t * 0.06) / r; mot(l, r * Math.sin(a + w / 2), r * Math.cos(a + w / 2), t, a + w / 2, 500, '"Inter Tight"'); a += w; } };
  const compteur = (x, y, r, n, gros, chiffres, t = 1.15) => { for (let i = 0; i < n; i++) rayon(x, y, (i * TAU) / n, r - (i % gros ? 0.34 : 0.62), r - 0.08, i % gros ? 0.05 : 0.09); chiffres.forEach((s, i) => mot(s, x + (r - 1.35) * Math.sin((i * TAU) / chiffres.length), y + (r - 1.35) * Math.cos((i * TAU) / chiffres.length), t, 0, 500, '"Inter Tight"')); };
  if (modele === "heritage") {
    cercle(0, 0, 16.55, 0.06); cercle(0, 0, 15.9, 0.06); for (let i = 0; i < 60; i++) rayon(0, 0, (i * TAU) / 60, 15.9, i % 5 ? 16.55 : 16.72, i % 5 ? 0.06 : 0.26);
    romains.forEach((s, i) => { const a = (i * TAU) / 12; mot(s, 14.15 * Math.sin(a), 14.15 * Math.cos(a), 3.35, a); });
    mot("Atelier", -7.3, 0, 2.15); mot("Éclipse", 7.3, 0, 2.15);
    for (let i = 1; i < 32; i++) { const a = ((i - 1) * TAU) / 31; if (i % 2) mot(String(i), 4.42 * Math.sin(a), 7.2 + 4.42 * Math.cos(a), 0.78, a, 600, '"Inter Tight"'); else point(4.42 * Math.sin(a), 7.2 + 4.42 * Math.cos(a), 0.09); }
    cercle(0, 7.2, 3.86, 0.05); compteur(0, -7.2, 5.05, 60, 5, ["60", "10", "20", "30", "40", "50"], 1.05);
  } else if (modele === "meridien") {
    for (let i = 0; i < 300; i++) rayon(0, 0, (i * TAU) / 300, i % 5 ? 15.75 : 15.35, 16.1, i % 5 ? 0.045 : 0.09); cercle(0, 0, 16.1, 0.05);
    for (const v of [400, 350, 300, 250, 225, 200, 180, 160, 150, 140, 130, 120, 110, 100, 95, 90, 85, 80, 75, 70, 65, 60]) { const a = (3600 / v / 60) * TAU; mot(String(v), 17.2 * Math.sin(a), 17.2 * Math.cos(a), 0.98, a > 1.75 && a < 4.55 ? a + Math.PI : a, 600, '"Inter Tight"'); rayon(0, 0, a, 16.1, 16.45, 0.09); }
    autour("Tachymètre 1 km", 17.2, 0.1, 0.88);
    compteur(0, 8, 4.4, 30, 5, ["30", "10", "20"]); compteur(-8, 0, 4.4, 60, 5, ["60", "20", "40"]); compteur(0, -8, 4.4, 48, 4, ["12", "3", "6", "9"]);
    mot("Éclipse", 5.6, 0.75, 1.9); mot("Méridien", 5.6, -1.05, 1.05); c.fillStyle = "#14161d"; mot(String(jour), 12.15, 0, 1.95, 0, 600, '"Inter Tight"');
  } else {
    cercle(0, 7.2, 7.95, 0.06); for (let i = 0; i < 60; i++) rayon(0, 7.2, (i * TAU) / 60, i % 5 ? 7.62 : 7.3, 7.95, i % 5 ? 0.05 : 0.1);
    romains.forEach((s, i) => { const a = (i * TAU) / 12; mot(s, 6.1 * Math.sin(a), 7.2 + 6.1 * Math.cos(a), i % 3 ? 1.35 : 1.9, a); });
    mot("Éclipse", 0, 9.6, 1.6); for (let i = 0; i < 60; i++) rayon(0, -8.8, (i * TAU) / 60, i % 5 ? 7.45 : 7.35, 7.75, i % 5 ? 0.05 : 0.11);
    // La Grande Ourse et Cassiopée, visibles toute l'année depuis La Chaux-de-Fonds
    const ciel = (x, y, s, e, traits) => { const q = e.map(([a, b]) => [x + a * s, y + b * s]); c.lineWidth = 0.035; c.globalAlpha = 0.6; c.beginPath(); traits.forEach(([a, b]) => { c.moveTo(q[a][0], -q[a][1]); c.lineTo(q[b][0], -q[b][1]); }); c.stroke(); c.globalAlpha = 1; q.forEach((p, i) => point(p[0], p[1], 0.11 + 0.03 * ((i * 7) % 3))); };
    ciel(-12.2, -2.6, 0.62, [[-3.2, 3.6], [-1.7, 2.7], [-0.8, 1.5], [0.2, 0.2], [2.3, 0.1], [2.1, -2.1], [-0.2, -1.6]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]);
    ciel(12.6, -2.4, 0.6, [[-2.6, 1.4], [-1.4, -0.8], [0.1, 0.5], [1.5, -1.2], [2.6, 1]], [[0, 1], [1, 2], [2, 3], [3, 4]]);
  }
  return toile;
}
// Fond de boîte gravé : le nom de l'atelier en haut, le texte du visiteur en bas
export function graver(texte, R, toile = document.createElement("canvas")) {
  const T = 2048, k = T / 2 / R, c = toile.getContext("2d"), r = (R - 1.2 + 15.3) / 2; toile.width = toile.height = T; c.setTransform(k, 0, 0, k, T / 2, T / 2); c.fillStyle = "rgba(12,14,20,.86)"; c.textBaseline = "middle"; c.textAlign = "center";
  const ligne = (s, t, bas) => { c.font = `500 ${t * 10}px Cormorant`; const w = [...s].map((l) => (c.measureText(l).width / 10 + t * 0.1) / r); let a = -w.reduce((x, y) => x + y, 0) / 2; [...s].forEach((l, i) => { a += w[i] / 2; c.save(); c.rotate(bas ? -a : a); c.translate(0, bas ? r : -r); c.scale(0.1, 0.1); c.fillText(l, 0, t); c.restore(); a += w[i] / 2; }); };
  ligne("Atelier Éclipse, La Chaux-de-Fonds", 1.7); if (texte) ligne(texte, 2.1, true);
  return toile;
}

/* ---------- Boîtier, cornes, couronne, bracelet ---------- */
const boite = ({ R, Rd, ep }) => g("boite" + R, () => {
  const L = Rd + 0.5, l = R - 0.15 - L, lun = Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * 1.5708; return [L + l * Math.sin(a), 0.72 + 1.13 * Math.cos(a)]; }), B = -3.9 - ep;
  // Corne : bord intérieur droit, bord extérieur qui s'affine, dessus galbé qui plonge vers le poignet
  const y0 = Math.sqrt((R - 0.6) ** 2 - 14.6 ** 2), large = (t) => 4.4 - 2.2 * t ** 0.85, corne = (sx, sy) => balayage(Array.from({ length: 24 }, (_, i) => { const t = i / 23; return [sx * (ENTRE + 0.15 + large(t) / 2), sy * (y0 + (R + CORNE - y0) * t), -2.95 - ep / 2 - 3.1 * t ** 2.2]; }), X, (t) => { const b = t > 0.86 ? Math.sqrt(Math.max(0.05, 1 - ((t - 0.86) / 0.14) ** 2)) : 1; return [large(t) * (0.55 + 0.45 * b), (4.7 + ep * 0.5 - (2.4 + ep * 0.5) * t) * b]; }, 32, 5);
  const cornes = new Maille(); for (const a of [-1, 1]) for (const b of [-1, 1]) cornes.avec(corne(a, b));
  const dome = Array.from({ length: 15 }, (_, i) => { const r = (Rd * i) / 14; return [r, VERRE - 0.85 * (r / Rd) ** 2]; });
  return {
    lunette: tour([[Rd, -0.1], [Rd + 0.12, 1.1], [Rd + 0.35, 1.78], ...lun, [R - 0.4, 0.66], [R - 0.4, 0.52], [R - 0.05, 0.46]], 240), cornes,
    carrure: tour([[R, 0.42], [R, B]], 240), bas: tour([[R, B], [R - 0.35, B - 0.45], [R - 0.95, B - 1.05]], 200),
    fond: tour([[14.6, 0.7 + ep], [15.2, 0.7 + ep], [15.2, 4.9 + ep], [15.3, FOND + ep], [R - 1.2, FOND + ep], [R - 0.95, 4.95 + ep]], 200), verre: tour([...dome, [Rd + 0.36, 1.8]], 160), verreFond: tour([[0, FOND + ep - 0.12], [15.3, FOND + ep - 0.12]], 80),
  };
});
const couronne = () => g("couronne", () => new Maille().avec(roue(40, 0.158, 0.4, 3.3, { jante: 9 })).avec(tour([[0, 3.95], [1.5, 3.9], [2.5, 3.7], [3, 3.3]], 60)).avec(axe(1.7, -1.6, 0.5)));
const poussoir = () => g("poussoir", () => new Maille().avec(axe(1.75, 1, 3, 0.25)).avec(axe(1.05, -1, 1.2)).avec(tour([[1.2, 0.75], [1.5, 0.6], [1.5, -0.6]], 40)));
// Le bracelet suit un chemin : à plat dans l'atelier, ou autour d'un poignet (voir poignet.js)
const RHO = 36, aPlat = (ep) => ({ long: 50, point: (s) => { const a = s / RHO; return [0, 17.8 + RHO * Math.sin(a), -2.9 - ep / 2 - RHO * (1 - Math.cos(a))]; }, angle: (s) => s / RHO });
const largeur = (t) => 20 - 3.2 * Math.min(1, t), haut = (t) => 3.5 - 1.2 * Math.min(1, t * 2.4);
const cuirs = ({ long, point, angle }) => {
  const n = Math.round(long * 0.8), cuir = new Maille(), fil = new Maille(), brin = balayage(Array.from({ length: n }, (_, i) => point((long * i) / (n - 1))), X, (t) => [largeur((t * long) / 50), haut((t * long) / 50)], 44, 3.4), couture = new Maille();
  for (const s of [-1, 1]) for (let q = 1.6; q < long - 3; q += 2.35) { const p = [0, 1, 2, 3, 4].map((i) => { const l = q + i * 0.4, t = l / 50, a = angle(l), x = largeur(t) / 2 - 1.55, z = (haut(t) / 2) * (1 - (x / (largeur(t) / 2)) ** 3.4) ** (1 / 3.4) + [-0.12, 0.06, 0.1, 0.06, -0.12][i], c = point(l); return [s * x, c[1] + z * Math.sin(a), c[2] + z * Math.cos(a)]; }); couture.avec(balayage(p, X, () => [0.32, 0.3], 8, 2)); }
  for (const a of [0, Math.PI]) { cuir.avec(brin, tourZ(a)); fil.avec(couture, tourZ(a)); }
  return { cuir, fil };
};
const maillons = ({ long, point }) => {
  const poli = new Maille(), mat = new Maille(), n = Math.floor((long - 0.4) / 4.4);
  for (const a of [0, Math.PI]) for (let i = 0; i < n; i++) for (const [x, w, d, m] of [[0, 0.36, 2.2, poli], [-1, 0.3, 0, mat], [1, 0.3, 0, mat]]) { const s = 0.4 + i * 4.4 + d, L = largeur(s / 50), p = [0, 1, 2, 3, 4, 5].map((k) => { const c = point(Math.min(long, s + (k * 4.22) / 5)); return [x * L * 0.335, c[1], c[2]]; }); m.avec(balayage(p, X, (t) => [L * w, 2.9 * (1 - 0.16 * Math.abs(2 * t - 1) ** 6)], 24, 6), tourZ(a)); }
  return { poli, mat };
};

/* ---------- Calibre, vu de dos : z vers le fond de boîte ---------- */
const spirale = (r0, r1, n, h, z) => balayage(Array.from({ length: n * 28 + 1 }, (_, i) => { const t = i / (n * 28), a = t * n * TAU; return [(r0 + (r1 - r0) * t) * Math.cos(a), (r0 + (r1 - r0) * t) * Math.sin(a), z]; }), [0, 0, 1], () => [h, 0.075], 6, 8);
export const balancier = () => g("balancier", () => {
  const m = anneau(4, 4.5, 0, 0.75, 0.1, 120).avec(barre([-4.1, 0, 0.36], [4.1, 0, 0.36], 0.5, 0.34, [0, 1, 0])).avec(axe(0.55, -0.4, 1.6)); for (let i = 0; i < 16; i++) if (i % 8) m.avec(axe(0.3, -0.1, 0.42, 0.06, 14), suite(tourZ((i * TAU) / 16), place(4.5, 0, 0.38), tourY(Math.PI / 2))); return m;
});
export const spiral = () => g("spiral", () => spirale(0.6, 2.95, 9, 0.42, 1.35));
const pierre = () => g("pierre", () => tour([[0.1, -0.12], [0.16, -0.06], [0.55, 0.1], [0.66, 0.1], [0.72, 0]], 32)), chaton = () => g("chaton", () => anneau(0.7, 1.02, -0.1, 0.07, 0.05, 40));
const vis = () => g("vis", () => tour([[0, 0.32], [0.62, 0.32], [0.78, 0.18], [0.78, -0.1]], 32)), fente = () => g("fente", () => barre([-0.76, 0, 0.255], [0.76, 0, 0.255], 0.18, 0.16, [0, 1, 0]));
const roueEchappement = () => g("rouech", () => { const m = new Maille(), n = 15, h = [0, 0, 1], z = 0.24; for (let i = 0; i < n; i++) { const P = [[0, 1.86], [0.52, 1.9], [0.86, 2.5], [0.98, 2.44], [0.93, 1.9], [1, 1.86]].map(([a, r]) => { const t = ((i + a) * TAU) / n; return [r * Math.cos(t), r * Math.sin(t)]; }), I = P.map(([x, y]) => { const l = Math.hypot(x, y); return [(x / l) * 1.5, (y / l) * 1.5]; }); for (let j = 0; j < 5; j++) m.quad([...I[j], z], [...P[j], z], [...P[j + 1], z], [...I[j + 1], z], h).quad([...P[j], z], [...P[j], 0], [...P[j + 1], 0], [...P[j + 1], z], unite([P[j + 1][1] - P[j][1], P[j][0] - P[j + 1][0], 0])); } for (let i = 0; i < 4; i++) m.avec(barre([0, 0, z / 2], [1.55, 0, z / 2], 0.3, z, [0, 1, 0]), tourZ((i * TAU) / 4)); return m.avec(axe(0.45, -0.3, 0.5)); });
const ancre = () => g("ancre", () => plaque(fondu(0.35, rond(0, 0, 0.5), doigt(0, 0, -2.5, 0, 0.26, 0.2), doigt(-2.45, -0.28, -3, -0.36, 0.15), doigt(-2.45, 0.28, -3, 0.36, 0.15), doigt(0, 0, 0.75, 1.6, 0.25), doigt(0, 0, 0.75, -1.6, 0.25)), [-3.4, -2.2, 1.4, 2.2], 0.07, 0, 0.3, 0.05).avec(axe(0.2, -0.4, 0.7)));
const palettes = () => g("palettes", () => barre([0.7, 1.5, 0.2], [1.25, 1.95, 0.2], 0.3, 0.34).avec(barre([0.7, -1.5, 0.2], [1.25, -1.95, 0.2], 0.3, 0.34)));

// Rouage : barillet 84 dents et pignon de 12 (un tour en 7 h), centre 80 / 10, moyenne 75 / 10, seconde 96 / 8 pour 21’600 alternances
export function plan({ seconde, tourne = 0 }) {
  const C = [0, 0], F = [0, -seconde], a = 5.85, b = 4.675, y = (b * b - a * a - seconde * seconde) / (2 * seconde), T = [-Math.sqrt(a * a - y * y), y], B = [-4.27, 6.09], E = [F[0] + 4.42 * Math.cos(0.35), F[1] + 4.42 * Math.sin(0.35)], V = [8.65, -2.55];
  const t = ([p, q]) => [p * Math.cos(tourne) - q * Math.sin(tourne), p * Math.sin(tourne) + q * Math.cos(tourne)]; return { C: t(C), F: t(F), T: t(T), B: t(B), E: t(E), V: t(V) };
}
const vers = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
// Angle de la roue menée (n dents) pour que ses creux reçoivent les dents de la menante (N dents, angle A)
const engrene = (N, A, n, d) => d + Math.PI + (Math.PI - N * (A - d)) / n;
// Angles de tout le rouage au temps s (secondes) : le centre fait un tour par heure, la seconde un tour par minute
export function rouage(p, s, alternances) {
  const centre = ((s / 3600) % 84) * TAU, moyenne = engrene(80, centre, 10, vers(p.C, p.T)), seconde = engrene(75, moyenne, 10, vers(p.T, p.F)), ech = engrene(96, seconde, alternances === 36000 ? 4.8 : 8, vers(p.F, p.E)), barillet = engrene(12, centre, 84, vers(p.C, p.B));
  return { centre, moyenne, seconde, ech, barillet };
}
// Le calibre complet. ecart(no) donne la hauteur ajoutée à chaque pièce pour la vue éclatée.
export function calibre(modele, { ecart = () => 0, organe = true } = {}) {
  const mod = MODELES[modele], p = plan(mod), cle = modele, P = [], t = mod.tourne || 0, sens = tourZ(t), mv = (no, x, y, z) => place(x, y, z + ecart(no));
  const pose = (no, geo, mat, x, y, z, plus) => { const q = { g: geo, mat, no, m: mv(no, x, y, z), base: [no, x, y, z], ...plus }; P.push(q); return q; };
  const o = plan({ ...mod, tourne: 0 }), trouFond = organe ? [] : [rond(...p.F, 6.4)];
  pose(1, g("platine" + cle, () => plaque(sauf(rond(0, 0, 15), ...trouFond), [-15.4, -15.4, 15.4, 15.4], 0.4, 0.4, 1.3, 0.2)), brosse(NICKEL, 5, 0, 0.22), 0, 0, 0);
  const R = {};
  R.barillet = pose(2, g("barillet", () => roue(84, 0.155, 1.5, 1.85, { jante: 9 }).avec(tour([[0, 2.75], [5.5, 2.75], [5.7, 2.6], [5.7, 1.8]], 120))), brosse(LAITON, 1), ...p.B, 0);
  R.centre = pose(3, g("centre", () => roue(80, 0.13, 1.6, 1.86, { bras: 5, jante: 0.55, moyeu: 0.8, large: 0.55 }).avec(roue(12, 0.155, 1.86, 2.5, { jante: 9 }))), brosse(LAITON, 1), ...p.C, 0);
  R.moyenne = pose(4, g("moyenne", () => roue(75, 0.11, 2, 2.22, { bras: 5, jante: 0.45, moyeu: 0.6, large: 0.45 }).avec(roue(10, 0.13, 1.4, 2, { jante: 9 }))), brosse(LAITON, 1), ...p.T, 0);
  if (organe) {
    R.seconde = pose(5, g("seconde", () => roue(96, 0.085, 2.4, 2.6, { bras: 5, jante: 0.42, moyeu: 0.55, large: 0.4 }).avec(roue(10, 0.11, 1.8, 2.4, { jante: 9 }))), brosse(LAITON, 1), ...p.F, 0);
    R.ech = pose(6, roueEchappement(), brosse(ACIER, 1), ...p.E, 2.05);
    const d = vers(p.V, p.E), A = [p.E[0] - 2.75 * Math.cos(d), p.E[1] - 2.75 * Math.sin(d)]; R.ancre = pose(7, ancre(), poli(ACIER, 0.1), ...A, 2.05, { sens: d }); R.palettes = pose(7, palettes(), RUBIS, ...A, 2.05, { sens: d });
  }
  const f = (q) => rond(...q, 1.35), bord = (q, r = 13.1) => { const l = Math.hypot(...q); return [(q[0] / l) * r, (q[1] / l) * r]; };
  pose(8, g("pontbar" + cle, () => { const d = Math.atan2(o.B[1], o.B[0]), u = [Math.cos(d), Math.sin(d)]; const c = dans(rond(0, 0, 14.5), (x, y) => -(x * u[0] + y * u[1]) + 2.6 + 0.8 * Math.sin((x * u[1] - y * u[0]) * 0.4 + 0.4)); return new Maille().avec(plaque(sauf(fondu(1.6, c, doigt(0, 0, o.B[0] * 0.4, o.B[1] * 0.4, 1.35, 2.2)), rond(...o.B, 4.75), rond(...o.V, 5.3)), [-15, -8, 15, 15], 0.22, 2.95, 3.85, 0.3), sens); }), { c: NICKEL, r: 0.12, m: 1, p: 4, k: 0.9 + t }, 0, 0, 0);
  R.rochet = pose(9, g("rochet", () => roue(64, 0.13, 3.5, 3.95, { jante: 9 }).avec(tour([[0, 4.25], [1.5, 4.25], [1.7, 4.1], [1.7, 3.9]], 60))), brosse(ACIER, 1), ...p.B, 0);
  if (organe) pose(10, g("pontrou" + cle, () => { const b1 = bord(o.T), b2 = bord([o.E[0] * 0.9 + 0.6, o.E[1] * 1.3], 12.9); return new Maille().avec(plaque(fondu(1.1, doigt(...b1, ...o.T, 1.7, 1.2), doigt(...o.T, ...o.F, 0.95), doigt(...o.F, ...o.E, 0.95), doigt(...o.E, ...b2, 1.2, 1.6), rond(...o.F, 1.55)), [-15, -15, 15, 1], 0.13, 2.95, 3.75, 0.32), sens); }), { c: NICKEL, r: 0.12, m: 1, p: 4, k: 0.9 + t }, 0, 0, 0);
  const rub = organe ? [[8, p.C, 3.85], [10, p.T, 3.75], [10, p.F, 3.75], [10, p.E, 3.75]] : [[8, p.C, 3.85]]; for (const [n, q, z] of rub) { pose(n, pierre(), RUBIS, ...q, z + 0.12); pose(n, chaton(), poli(LAITON, 0.1), ...q, z); }
  const vb = bord(p.V, 13.2), tv = ([x, y]) => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)], visses = [[8, tv([-12.4, 3.9]), 3.62], [8, tv([5.6, 11.4]), 3.62], ...(organe ? [[10, bord(p.T), 3.5], [10, tv(bord([o.E[0] * 0.9 + 0.6, o.E[1] * 1.3], 12.9)), 3.5], [13, vb, 4.72]] : [])];
  for (const [n, q, z] of visses) { pose(n, vis(), poli(BLEU, 0.1), ...q, z); pose(n, fente(), { c: [0.02, 0.022, 0.03], r: 0.5, m: 0 }, ...q, z + 0.01, { fixe: tourZ(q[0] * 1.7) }); }
  if (organe) {
    R.balancier = pose(11, balancier(), brosse(LAITON, 1, 0, 0.12), ...p.V, 2.55); R.spiral = pose(12, spiral(), poli(BLEU, 0.14), ...p.V, 2.55);
    pose(13, g("coq" + cle, () => { const b = bord(o.V, 13.2); return new Maille().avec(plaque(fondu(1.4, doigt(...b, ...o.V, 1.9, 1.05), rond(...o.V, 1.35)), [2, -9, 15.5, 3], 0.12, 4.25, 4.95, 0.28), sens); }), { c: NICKEL, r: 0.12, m: 1, p: 4, k: 0.9 + t }, 0, 0, 0);
    pose(13, pierre(), RUBIS, ...p.V, 5.07); pose(13, chaton(), poli(LAITON, 0.1), ...p.V, 4.95);
  }
  for (const q of P) if (q.fixe) q.m = mul(q.m, q.fixe);
  // Point d'accroche du nom de chaque pièce, dans la vue éclatée
  const centres = { 1: [-6, -9, 1], 2: [...p.B, 2.4], 3: [...p.C, 2], 4: [...p.T, 2], 5: [...p.F, 2.5], 6: [...p.E, 2.2], 7: [(p.E[0] + p.V[0]) / 2, (p.E[1] + p.V[1]) / 2, 2.2], 8: [-11.5, 7, 3.8], 9: [...p.B, 4], 10: [...p.F, 3.7], 11: [p.V[0] + 3.4, p.V[1] - 2.6, 3], 12: [...p.V, 3.8], 13: [...p.V, 4.9] };
  return { P, centre: (n) => [centres[n][0], centres[n][1], centres[n][2] + ecart(n)], maj(s, reel) {
    // Le rouage avance par sauts, un par alternance ; le balancier oscille en continu
    const f = mod.alternances / 7200, b = reel * f * 2, saut = Math.floor(b) + Math.min(1, (b % 1) * 4), a = rouage(p, s === reel ? saut / (f * 2) : s, mod.alternances), va = 4.4 * Math.sin(reel * f * TAU);
    for (const k of ["barillet", "centre", "moyenne", "seconde", "ech"]) if (R[k]) R[k].m = mul(mv(...R[k].base), tourZ(a[k]));
    if (organe) { R.balancier.m = mul(mv(...R.balancier.base), tourZ(va)); R.spiral.m = mv(...R.spiral.base); R.spiral.torsion = va * 0.75; const c = Math.max(-1, Math.min(1, Math.sin(reel * f * TAU) * 5)) * 0.14; for (const k of ["ancre", "palettes"]) R[k].m = suite(mv(...R[k].base), tourZ(R[k].sens + c)); }
  } };
}
// Cage de tourbillon, vue du cadran
function tourbillon(mod) {
  const P = [], F = [0, -mod.seconde], pose = (geo, mat, x = 0, y = 0, z = 0) => { const q = { g: geo, mat, m: null, base: place(x, y, z) }; P.push(q); return q; };
  const bras = (r) => fondu(1, ...[0, 1, 2].map((i) => doigt(0, 0, r * Math.cos((i * TAU) / 3 + 1.5708), r * Math.sin((i * TAU) / 3 + 1.5708), 0.62, 0.42)));
  const cage = pose(g("cage", () => plaque(fondu(0.7, bras(6.1), (x, y) => Math.abs(Math.hypot(x, y) - 6) - 0.32), [-6.8, -6.8, 6.8, 6.8], 0.12, 0.35, 0.95, 0.26)), poli(TITANE, 0.09)), dessous = pose(g("cage2", () => plaque(fondu(0.7, bras(6), (x, y) => Math.abs(Math.hypot(x, y) - 5.9) - 0.3), [-6.8, -6.8, 6.8, 6.8], 0.14, -3.1, -2.6, 0.2)), poli(TITANE, 0.12));
  const pil = pose(g("piliers", () => { const m = new Maille(); for (let i = 0; i < 3; i++) m.avec(axe(0.34, -2.8, 0.4), suite(tourZ((i * TAU) / 3 + 1.5708), place(6, 0))); return m; }), poli(TITANE, 0.08)), index = pose(g("indexcage", () => lame([[6.1, 0.5], [7.3, 0.04]], 0.25, 0.6)), poli(BLEU, 0.1));
  const rub = pose(pierre(), RUBIS, 0, 0, 1.07), chat = pose(chaton(), poli(LAITON, 0.1), 0, 0, 0.95), bal = pose(balancier(), brosse(LAITON, 1, 0, 0.12), 0, 0, -1.7), spi = pose(spiral(), poli(BLEU, 0.14), 0, 0, -1.7), ech = pose(roueEchappement(), brosse(ACIER, 1), 3.4, -1.7, -2.3);
  P.push({ g: g("fixe", () => roue(100, 0.13, -3.3, -3, { jante: 0.8, bras: 0 }).avec(anneau(6.9, 7, -3.4, -0.2, 0.02, 100))), mat: brosse(LAITON, 1), m: place(...F, 0) }, { g: g("fosse", () => tour([[0, -3.5], [7.1, -3.5]], 60)), mat: brosse(NICKEL, 5, 0, 0.25), m: place(...F, 0) });
  return { P, maj(s, reel) {
    const f = mod.alternances / 7200, va = 4.4 * Math.sin(reel * f * TAU), c = mul(place(...F, 0), tourZ((-(Math.floor(s * f * 2) / (f * 2) / 60) % 1) * TAU));
    for (const q of [cage, dessous, pil, index, rub, chat]) q.m = mul(c, q.base); bal.m = suite(c, bal.base, tourZ(va)); spi.m = mul(c, spi.base); spi.torsion = va * 0.75; ech.m = suite(c, ech.base, tourZ(s * 1.2566));
  } };
}

/* ---------- La montre assemblée ---------- */
// conf = { modele, metal, cadran, aiguilles, bracelet } ; encre et gravure sont des textures déjà envoyées à la carte graphique
// chemin : celui du bracelet quand la montre est portée ; ses volumes, refaits à chaque tour de poignet, sont rendus dans « neufs »
export function montre(conf, encre, gravure, chemin) {
  const mod = MODELES[conf.modele], { R, Rd } = mod, met = METAUX[conf.metal], b = boite(mod), P = [], dos = tourY(Math.PI), axeC = -1.75 - mod.ep / 2, pose = (geo, mat, m, plus) => { const q = { g: geo, mat, m, ...plus }; P.push(q); return q; };
  const cad = CADRANS[conf.cadran], sombre = conf.cadran === "aventurine" ? { c: [0.02, 0.036, 0.09], r: 0.16, m: 1 } : cad, E = { encre: { t: encre, R: Rd } }, ai = AIGUILLES[conf.aiguilles], filet = poli(conf.aiguilles === "rose" ? METAUX.rose : ACIER, 0.08);
  pose(b.lunette, poli(met)); pose(b.cornes, poli(met, 0.08)); pose(b.carrure, brosse(met, 3)); pose(b.bas, poli(met)); pose(b.fond, brosse(met, 1), dos, { encre: { t: gravure, R } }); pose(b.verre, { c: [1, 1, 1], r: 0, m: 0, p: 13 }, null, { verre: true }); pose(b.verreFond, { c: [1, 1, 1], r: 0, m: 0, p: 13 }, dos, { verre: true });
  const cour = pose(couronne(), poli(met, 0.09));
  const lien = (cle, f) => (chemin ? f(chemin) : g(cle + mod.ep, () => f(aPlat(mod.ep)))), avantLien = P.length;
  if (conf.bracelet === "maillons") { const l = lien("maillons", maillons); pose(l.poli, poli(met, 0.08)); pose(l.mat, brosse(met, 3, Math.PI / 2)); }
  else { const l = lien("cuir", cuirs), c = { alligator: [[0.011, 0.016, 0.04], 9, [0.16, 0.18, 0.25]], havane: [[0.17, 0.062, 0.024], 8, [0.62, 0.5, 0.36]], gris: [[0.13, 0.135, 0.15], 8, [0.5, 0.52, 0.56]] }[conf.bracelet]; pose(l.cuir, { c: c[0], r: 0.34, m: 0, p: c[1] }); pose(l.fil, { c: c[2], r: 0.6, m: 0 }); }
  const bracelet = P.slice(avantLien);
  // Cadran percé, compteurs creusés et leurs filets
  const trous = { heritage: [[0, 7.2, 5.2], [0, -7.2, 5.2]], celeste: [[0, 7.2, 8.2], [0, -8.8, 7]], meridien: [[0, 8, 4.55], [-8, 0, 4.55], [0, -8, 4.55]] }[conf.modele], guichet = conf.modele === "meridien" ? [(x, y) => Math.max(Math.abs(x - 12.15) - 1.5, Math.abs(y) - 1.2)] : [];
  pose(g("cadran" + conf.modele, () => plaque(sauf(rond(0, 0, Rd + 0.05), ...trous.map((t) => rond(...t)), ...guichet), [-Rd - 0.3, -Rd - 0.3, Rd + 0.3, Rd + 0.3], 0.28, -0.35, 0, 0.1)), cad, null, E);
  for (const [x, y, r] of trous) { pose(g(`filet${r}`, () => anneau(r - 0.02, r + 0.2, -0.3, 0.07, 0.07, 120)), filet, place(x, y)); if (r !== 7) { const trou = conf.modele === "heritage" && y > 0 ? 3 : 0; pose(g(`creux${x}/${y}/${r}`, () => new Maille().avec(tour([[trou, -0.22], [r, -0.22]], 120), place(x, y))), { ...sombre, p: cad.p === 6 ? 6 : 11 }, null, { ...E, d: [x, y, 1, 0] }); } }
  if (guichet.length) pose(g("quantieme", () => plaque((x, y) => Math.max(Math.abs(x - 12.15) - 1.8, Math.abs(y) - 1.6), [10, -2, 14.4, 2], 0.2, -0.5, -0.24, 0.02)), { c: [0.8, 0.8, 0.78], r: 0.4, m: 0 }, null, E);
  const main = (cle, pts, h, z, x = 0, y = 0, mat = ai, ep) => { const q = pose(g(cle, () => lame(pts, h, z, ep).avec(axe(Math.min(0.95, Math.max(...pts.map((p) => p[1])) * 1.5), z - 0.02, z + (ep || 0.12) + 0.14, 0.08))), mat); q.centre = [x, y]; return q; };
  const feuille = (l, w) => [[-l * 0.2, w * 0.28], [-l * 0.15, w * 0.45], [0, w * 0.62], [l * 0.2, w * 0.34], [l * 0.52, w], [l * 0.78, w * 0.6], [l, 0.03]], baton = (l, w) => [[-l * 0.18, w], [l * 0.93, w * 0.8], [l, 0.05]], fine = (l) => [[-l * 0.32, 0.22], [-l * 0.2, 0.12], [l, 0.05]];
  let lune, tb, mains;
  if (conf.modele === "heritage") {
    mains = { h: main("hh", feuille(10.2, 1.02), 0.24, 0.62), m: main("hm", feuille(15.3, 0.86), 0.22, 1.02), s: main("hs", fine(4.7), 0.05, 0.12, 0, -7.2, ai, 0.07), j: main("hj", fine(3.9), 0.05, 0.36, 0, 7.2, ai, 0.07) };
    lune = pose(g("lune", () => new Maille().avec(tour(Array.from({ length: 14 }, (_, i) => { const r = (3.05 * i) / 13; return [r, 0.18 - (r * r) / 23]; }), 80), place(0, 7.2))), { c: [1, 1, 1], r: 0.3, m: 0, p: 10 }, null, { d: [0, 7.2, 3.02, 0] }); pose(g("filetlune", () => anneau(3, 3.2, -0.25, 0, 0.06, 100)), filet, place(0, 7.2));
  } else if (conf.modele === "meridien") {
    mains = { h: main("mh", baton(9.6, 0.62), 0.22, 0.5), m: main("mm", baton(14.6, 0.5), 0.2, 0.86), s: main("ms", fine(3.9), 0.05, 0.12, -8, 0, ai, 0.07), cm: main("mcm", fine(3.9), 0.05, 0.12, 0, 8, ai, 0.07), ch: main("mch", fine(3), 0.05, 0.12, 0, -8, ai, 0.07), cs: main("mcs", [[-5.4, 0.55], [-3.6, 0.42], [-3.2, 0.2], [0, 0.2], [15.9, 0.07]], 0.08, 1.22, 0, 0, ai, 0.08) };
    pose(g("index", () => { const m = new Maille(); for (let i = 0; i < 12; i++) if (i % 3) m.avec(lame([[13, 0.3], [15, 0.3]], 0.22, 0, 0.16), tourZ((-i * TAU) / 12)); return m; }), filet);
  } else { mains = { h: main("ch", feuille(4.5, 0.62), 0.16, 0.2, 0, 7.2), m: main("cm", feuille(7.1, 0.5), 0.14, 0.46, 0, 7.2) }; tb = tourbillon(mod); P.push(...tb.P); }
  const poussoirs = conf.modele === "meridien" ? [0.52, -0.52].map((a) => Object.assign(pose(poussoir(), poli(met, 0.08)), { a })) : [];
  let cal, vus = []; poussoirs.forEach((q, i) => { q.no = 101 + i; }); cour.no = 100;
  return { P, bracelet, neufs: chemin ? bracelet.map((q) => q.g) : [],
    // Le calibre n'est construit que si l'on retourne la montre
    ouvrir() { if (!cal) { cal = calibre(conf.modele, { organe: conf.modele !== "celeste" }); vus = cal.P.map((q) => Object.create(q)); P.push(...vus); } },
    // e = { s: seconde du jour, jour, phase, tire: couronne tirée, chrono: secondes, appui: [haut, bas], reel: temps du balancier, train: temps du rouage }
    maj(e) {
      const tr = (q, a, z = 0) => { q.m = suite(place(...q.centre, z), tourZ(-a * TAU)); }, bat = mod.alternances / 3600, s = Math.floor(e.s * bat) / bat;
      tr(mains.h, s / 43200); tr(mains.m, s / 3600); if (mains.s) tr(mains.s, s / 60); if (mains.j) tr(mains.j, (e.jour - 1) / 31); if (lune) lune.d[3] = e.phase;
      if (mains.cs) { const c = e.chrono; tr(mains.cs, c / 60); tr(mains.cm, Math.floor(c / 60) / 30); tr(mains.ch, c / 43200); }
      cour.m = suite(place(R + 0.1 + e.tire * 0.9, 0, axeC), tourY(Math.PI / 2)); poussoirs.forEach((q, i) => { q.m = suite(tourZ(q.a), place(R + 0.1 - e.appui[i] * 0.7, 0, axeC), tourY(Math.PI / 2)); });
      tb?.maj(s, e.reel); if (cal) { cal.maj(e.train, e.reel); vus.forEach((q, i) => { q.m = suite(dos, place(0, 0, mod.ep), cal.P[i].m); }); }
    } };
}
