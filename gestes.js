// Trois gestes de l'atelier, gravés en taille-douce : les pièces sont en volume, le rendu « burin » les traduit en tailles.
import { Maille, axe, balayage, doigt, fondu, place, plaque, rond, sauf, suite, tour, tourX, tourY, tourZ } from "./geometrie.js";
import { balancier, calibre, spiral } from "./montres.js";
const clair = { c: [0.8, 0.8, 0.8], r: 0.3, m: 0 }, gris = { c: [0.42, 0.42, 0.42], r: 0.35, m: 0 }, metal = { c: [0.8, 0.8, 0.8], r: 0.16, m: 1 };
// Rend un calibre lisible en gravure : chaque pièce reçoit un sens de taille
const graver = (P) => P.map((q) => ({ ...q, mat: { ...q.mat, c: q.no === 1 ? [0.3, 0.3, 0.3] : [0.78, 0.78, 0.78], p: q.mat.p === 4 ? 4 : 0, r: 0.3, m: 0.25 }, d: q.mat.p === 1 ? [0.35, 1, 0.3, 0] : q.no === 1 ? [1, -0.6, 0.2, 0] : [0.9, 0.45, 0.35, 0] }));
const brucelles = () => { const m = new Maille(); for (const s of [-1, 1]) m.avec(balayage(Array.from({ length: 26 }, (_, i) => { const t = i / 25; return [t * 58, s * (0.28 + 5.4 * Math.sin(t * Math.PI * 0.86) ** 1.25 * (1 - t * 0.3)), 0]; }), [0, 0, 1], (t) => [0.7 + 6.4 * Math.min(1, t * 1.5) ** 1.3, 0.5 + 0.9 * t], 20, 4)); return m; };

export const GESTES = {
  anglage(tel) {
    const f = sauf(fondu(5, doigt(-34, -9, -8, 6, 9, 11), doigt(-8, 6, 20, -7, 11, 8), doigt(20, -7, 40, 9, 8, 10), doigt(-8, 6, -14, 26, 7, 6)), rond(-8, 6, 5), rond(20, -7, 3.2), rond(-33, -9, 3), rond(39, 9, 3.4), doigt(1, 6, 9, 2.4, 2.2)), pont = plaque(f, [-48, -26, 54, 36], 0.7, 0, 6, 1.7);
    const lime = balayage(Array.from({ length: 24 }, (_, i) => [-8 + (i / 23) * 74, 0, 0]), [0, 1, 0], (t) => [2 + 7.4 * Math.min(1, t * 2.2), 1.5 + 1.3 * t], 24, 9), manche = tour([[0, 34], [2.4, 33.4], [4.4, 30], [5, 22], [4.1, 11], [4.5, 5], [3.7, 1], [2.9, 0], [2.9, -5], [2.4, -5.4]], 80);
    const L = suite(place(-5.5, -11.4, 9.4), tourZ(-0.62), tourY(-0.5), tourX(0.78));
    return { P: [{ g: pont, mat: clair, d: [0.8, 0.5, 0.35, 0], m: null }, { g: lime, mat: gris, d: [1, 0.55, 0.2, 0], m: L }, { g: manche, mat: clair, d: [0, 0, 1, 0], m: suite(L, place(71, 0, 0), tourY(Math.PI / 2)) }], v: { yaw: -0.3, pitch: -0.86, roll: 0.1, demi: 33, dx: tel ? 0.06 : 0.3, dy: tel ? 0 : -0.06, rayon: 84, foyer: [-10, 4, 6, 58], large: 1.7 } };
  },
  assemblage() {
    const c = calibre("heritage", {}); c.maj(4000, 0.02); const P = graver(c.P.filter((q) => ![8, 9, 10, 11, 12, 13, 5].includes(q.no))), r = c.P.find((q) => q.no === 5), W = suite(place(-0.5, -9.4, 8.5), tourX(-0.12), tourY(0.16));
    P.push({ g: r.g, mat: { ...clair }, d: [0.35, 1, 0.3, 0], m: W }, { g: brucelles(), mat: metal, d: [1, 0.12, 0.25, 0], m: suite(W, place(3.9, 0.4, 2.5), tourZ(0.18), tourY(-0.38), tourX(1.35)) });
    return { P, v: { yaw: 0.42, pitch: -0.82, roll: 0.16, demi: 15, dx: 0.0, dy: 0.05, rayon: 40, foyer: [5, -4, 8, 27], large: 1.2 } };
  },
  reglage() {
    const P = [{ g: balancier(), mat: clair, d: [0.35, 1, 0.3, 0], m: null }, { g: spiral(), mat: { c: [0.9, 0.9, 0.9], r: 0.3, m: 0 }, d: [0, 0, 1, 0], m: null }], tige = tour([[0, 0], [0.34, 0.4], [0.36, 3], [0.62, 4.2], [0.62, 12], [1.5, 13], [1.7, 14], [1.5, 24], [1.2, 25]], 60);
    P.push({ g: tige, mat: metal, d: [0, 0, 1, 0], m: suite(place(3.2, -3.35, 0.8), tourZ(-0.5), tourY(0.95)) }, { g: plaque(fondu(1.4, doigt(-7.4, 3.6, 0, 0, 1.9, 1.05), rond(0, 0, 1.4)), [-16, -4, 3, 9], 0.14, 1.75, 2.5, 0.3), mat: { ...clair, p: 4, k: 0.9 }, d: [0.9, 0.45, 0.35, 0], m: null }, { g: axe(0.62, 2, 2.62, 0.12), mat: gris, d: [1, 0.2, 0.3, 0], m: null });
    return { P, v: { yaw: -0.4, pitch: -0.92, roll: -0.12, demi: 7.4, dx: 0.27, dy: 0.02, rayon: 20, foyer: [1.5, -1, 1, 10.5], large: 1 } };
  },
};
