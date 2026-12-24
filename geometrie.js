// Géométrie de la montre : chaque pièce est une liste de triangles (position, normale), en millimètres.

export const ident = () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
export const mul = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) o[c * 4 + l] = a[l] * b[c * 4] + a[4 + l] * b[c * 4 + 1] + a[8 + l] * b[c * 4 + 2] + a[12 + l] * b[c * 4 + 3]; return o; };
export const suite = (...m) => m.reduce(mul);
export const place = (x, y, z = 0) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
export const echelle = (s) => [s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1];
export const tourX = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; };
export const tourY = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; };
export const tourZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; };

const TAU = Math.PI * 2;
export const unite = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const moins = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const croix = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export class Maille {
  t = [];
  tri(a, b, c, na, nb = na, nc = na) { this.t.push(...a, ...na, ...b, ...nb, ...c, ...nc); return this; }
  quad(a, b, c, d, na, nb = na, nc = nb, nd = na) { return this.tri(a, b, c, na, nb, nc).tri(a, c, d, na, nc, nd); }
  // Ajoute une autre pièce, déplacée par la matrice m
  avec(o, m = ident()) {
    const s = o.t, t = this.t;
    for (let i = 0; i < s.length; i += 6) {
      const [x, y, z, a, b, c] = [s[i], s[i + 1], s[i + 2], s[i + 3], s[i + 4], s[i + 5]];
      t.push(m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14], ...unite([m[0] * a + m[4] * b + m[8] * c, m[1] * a + m[5] * b + m[9] * c, m[2] * a + m[6] * b + m[10] * c]));
    }
    return this;
  }
}

export const arc = (cx, cy, r, a, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });

// Pièce tournée : profil [rayon, hauteur], du dessus vers l'extérieur puis vers le bas
export function tour(profil, n = 160) {
  const m = new Maille(), seg = [];
  for (let i = 0; i + 1 < profil.length; i++) { const [a, b] = [profil[i], profil[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 1e-6) seg.push([a, b, [(a[1] - b[1]) / l, (b[0] - a[0]) / l]]); }
  const joint = (u, v) => { if (!v || u[0] * v[0] + u[1] * v[1] < 0.8) return u; const l = Math.hypot(u[0] + v[0], u[1] + v[1]); return [(u[0] + v[0]) / l, (u[1] + v[1]) / l]; };
  seg.forEach(([a, b, u], i) => {
    const na = joint(u, seg[i - 1]?.[2]), nb = joint(u, seg[i + 1]?.[2]);
    for (let k = 0; k < n; k++) {
      const [c, s, d, e] = [Math.cos((k * TAU) / n), Math.sin((k * TAU) / n), Math.cos(((k + 1) * TAU) / n), Math.sin(((k + 1) * TAU) / n)];
      m.quad([a[0] * c, a[0] * s, a[1]], [b[0] * c, b[0] * s, b[1]], [b[0] * d, b[0] * e, b[1]], [a[0] * d, a[0] * e, a[1]], [na[0] * c, na[0] * s, na[1]], [nb[0] * c, nb[0] * s, nb[1]], [nb[0] * d, nb[0] * e, nb[1]], [na[0] * d, na[0] * e, na[1]]);
    }
  });
  return m;
}
// Cylindre à arête cassée, posé entre z0 et z1
export const axe = (r, z0, z1, b = r * 0.12, n = 40) => tour([[0, z1], [r - b, z1], [r, z1 - b], [r, z0]], n);
export const anneau = (r0, r1, z0, z1, b = 0.08, n = 160) => tour([[r0, z0], [r0, z1 - b], [r0 + b, z1], [r1 - b, z1], [r1, z1 - b], [r1, z0]], n);

// Plaque découpée selon un champ de distances f(x, y) : dessus plat, arête anglée à 45 degrés sur b, flanc droit.
// Le contour est suivi case par case sur une grille, puis chaque point est ramené exactement sur la courbe.
export function plaque(f, [x0, y0, x1, y1], pas, z0, z1, b = 0.12) {
  const m = new Maille(), e = 0.01, nx = Math.ceil((x1 - x0) / pas), ny = Math.ceil((y1 - y0) / pas), v = new Float64Array((nx + 1) * (ny + 1));
  const g = (x, y) => { const a = f(x + e, y) - f(x - e, y), c = f(x, y + e) - f(x, y - e), l = Math.hypot(a, c) || 1; return [a / l, c / l]; };
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) v[j * (nx + 1) + i] = f(x0 + i * pas, y0 + j * pas) + b;
  const coupe = (p, q) => {
    if (p[2] > q[2]) [p, q] = [q, p];
    const t = p[2] / (p[2] - q[2]); let x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t;
    for (let k = 0; k < 2; k++) { const d = f(x, y) + b, h = g(x, y), w = Math.max(-pas / 2, Math.min(pas / 2, d)); x -= h[0] * w; y -= h[1] * w; }
    return [x, y];
  };
  const haut = [0, 0, 1];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, d]) => [x0 + a * pas, y0 + d * pas, v[d * (nx + 1) + a]]), poly = []; let sortie = null, bords = [];
    if (c.every((p) => p[2] > 0)) continue;
    for (let k = 0; k < 4; k++) {
      const p = c[k], q = c[(k + 1) % 4]; if (p[2] <= 0) poly.push([p[0], p[1]]);
      if (p[2] <= 0 !== q[2] <= 0) { const r = coupe(p, q); poly.push(r); if (p[2] <= 0) sortie = r; else bords.push([sortie, r]); }
    }
    if (bords.length && !bords[0][0]) bords[0][0] = sortie;
    for (let k = 1; k + 1 < poly.length; k++) m.tri([...poly[0], z1], [...poly[k], z1], [...poly[k + 1], z1], haut);
    for (const [p, q] of bords) {
      const a = g(...p), d = g(...q), P = [p[0] + a[0] * b, p[1] + a[1] * b], Q = [q[0] + d[0] * b, q[1] + d[1] * b], r = Math.SQRT1_2, w = [a[0] * r, a[1] * r, r], u = [d[0] * r, d[1] * r, r];
      m.quad([...p, z1], [...P, z1 - b], [...Q, z1 - b], [...q, z1], w, w, u, u).quad([...P, z1 - b], [...P, z0], [...Q, z0], [...Q, z1 - b], [...a, 0], [...a, 0], [...d, 0], [...d, 0]);
    }
  }
  return m;
}
// Champs de distances
export const rond = (x, y, r) => (a, b) => Math.hypot(a - x, b - y) - r;
export const doigt = (x, y, X, Y, r, R = r) => { const u = X - x, v = Y - y, l = u * u + v * v; return (a, b) => { const t = Math.max(0, Math.min(1, ((a - x) * u + (b - y) * v) / l)); return Math.hypot(a - x - u * t, b - y - v * t) - r - (R - r) * t; }; };
export const fondu = (k, ...f) => (x, y) => { let d = f[0](x, y); for (let i = 1; i < f.length; i++) { const e = f[i](x, y), h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - (h * h * k) / 4; } return d; };
export const sauf = (f, ...t) => (x, y) => { let d = f(x, y); for (const g of t) d = Math.max(d, -g(x, y)); return d; };
export const dans = (...f) => (x, y) => Math.max(...f.map((g) => g(x, y)));

// Volume balayé : une section [largeur, hauteur] suit un chemin ; r est la direction de la largeur.
export function balayage(chemin, r, taille, k = 20, carre = 4, bouts = true) {
  const m = new Maille(), S = chemin.map((c, i) => {
    const t = unite(moins(chemin[Math.min(i + 1, chemin.length - 1)], chemin[Math.max(i - 1, 0)])), v = croix(r, t), [w, h] = taille(i / (chemin.length - 1));
    return Array.from({ length: k }, (_, j) => { const a = ((j + 0.5) * TAU) / k, x = Math.cos(a), y = Math.sin(a), q = (Math.abs(x) ** carre + Math.abs(y) ** carre) ** (-1 / carre) / 2; return [0, 1, 2].map((d) => c[d] + r[d] * x * q * w + v[d] * y * q * h); });
  });
  const N = S.map((s, i) => s.map((p, j) => { const A = S[Math.max(i - 1, 0)][j], B = S[Math.min(i + 1, S.length - 1)][j], n = unite(croix(moins(s[(j + 1) % k], s[(j + k - 1) % k]), moins(B, A))); const c = chemin[i], d = moins(p, c); return n[0] * d[0] + n[1] * d[1] + n[2] * d[2] < 0 ? n.map((x) => -x) : n; }));
  for (let i = 0; i + 1 < S.length; i++) for (let j = 0; j < k; j++) { const l = (j + 1) % k; m.quad(S[i][j], S[i + 1][j], S[i + 1][l], S[i][l], N[i][j], N[i + 1][j], N[i + 1][l], N[i][l]); }
  if (bouts) for (const [s, a, b] of [[S[0], 0, 1], [S[S.length - 1], S.length - 1, S.length - 2]]) { const n = unite(moins(chemin[a], chemin[b])); for (let j = 1; j + 1 < k; j++) m.tri(s[0], s[j], s[j + 1], n); }
  return m;
}
export const barre = (a, b, w, h, r = [0, 0, 1]) => { const n = 6; return balayage(Array.from({ length: n }, (_, i) => a.map((v, d) => v + ((b[d] - v) * i) / (n - 1))), r, () => [w, h], 16, 8); };

// Roue dentée : z dents de module m, bras et moyeu ; une dent est centrée sur l'angle zéro.
export function roue(z, m, z0, z1, { jante = m * 3, bras = 4, moyeu = m * 5, large = m * 3.4 } = {}) {
  const o = new Maille(), rp = (m * z) / 2, ra = rp + m, rf = rp - 1.25 * m, ri = Math.max(rf - jante, 0), pts = [], h = [0, 0, 1];
  for (let i = 0; i < z; i++) for (const [d, r] of [[-0.5, rf], [-0.29, rf], [-0.22, rp], [-0.09, ra], [0.09, ra], [0.22, rp], [0.29, rf]]) pts.push([((i + d) * TAU) / z, r]);
  pts.forEach(([a, r], i) => {
    const [b, s] = pts[(i + 1) % pts.length], ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), A = [r * ca, r * sa], B = [s * cb, s * sb], n = unite([B[1] - A[1], A[0] - B[0], 0]);
    o.quad([ri * ca, ri * sa, z1], [...A, z1], [...B, z1], [ri * cb, ri * sb, z1], h).quad([...A, z1], [...A, z0], [...B, z0], [...B, z1], n);
    if (ri) o.quad([ri * ca, ri * sa, z1], [ri * ca, ri * sa, z0], [ri * cb, ri * sb, z0], [ri * cb, ri * sb, z1], [-ca, -sa, 0], [-ca, -sa, 0], [-cb, -sb, 0], [-cb, -sb, 0]);
  });
  if (!ri) return o;
  for (let i = 0; i < bras; i++) o.avec(balayage([[0, 0, (z0 + z1) / 2], [ri / 2, 0, (z0 + z1) / 2], [ri + jante * 0.3, 0, (z0 + z1) / 2]], [0, 1, 0], (t) => [large * (1.15 - t * 0.35), z1 - z0], 12, 12, false), tourZ((i * TAU) / bras));
  return o.avec(axe(moyeu, z0, z1 + 0.06, 0.05));
}
// Lame à deux pans (aiguilles, index) : points [y, demi-largeur], crête de hauteur h
export function lame(pts, h, z, ep = 0.12) {
  const m = new Maille(), plein = Math.max(...pts.map((p) => p[1]));
  for (let i = 0; i + 1 < pts.length; i++) for (const s of [-1, 1]) {
    const [a, b] = [pts[i], pts[i + 1]], A = [0, a[0], z + ep + (h * a[1]) / plein], B = [0, b[0], z + ep + (h * b[1]) / plein], C = [s * b[1], b[0], z + ep], D = [s * a[1], a[0], z + ep];
    let n = unite(croix(moins(C, A), moins(B, D))); if (n[2] < 0) n = n.map((x) => -x); m.quad(A, B, C, D, n);
    const c = unite([s * (b[0] - a[0]), a[1] - b[1], 0]); m.quad(D, C, [C[0], C[1], z], [D[0], D[1], z], c);
  }
  return m;
}
