// La fiche A4 : composée au moment d'imprimer. Tout y est à l'échelle 1, jusqu'à la montre à découper et à passer au poignet.
import { pose } from "./rendu.js";
import { MODELES, cotes, montre } from "./montres.js";

const SVG = "http://www.w3.org/2000/svg", DEBUT = 140, FIN = 210, AXE = 90, PX = 96 / 25.4, FIN_PX = 4; // une toile a quatre points par pixel CSS entier : Chromium imprime alors son image sans la réduire
const noeud = (nom, texte, ...enfants) => { const e = document.createElement(nom); if (texte) e.textContent = texte; e.append(...enfants); return e; };
const trait = (parent, nom, attributs, texte) => { const e = document.createElementNS(SVG, nom); for (const [k, v] of Object.entries(attributs)) e.setAttribute(k, v); if (texte !== undefined) e.textContent = texte; parent.append(e); return e; };
const dessin = (l, h, x = 0, y = 0) => { const s = document.createElementNS(SVG, "svg"); s.setAttribute("viewBox", `${x} ${y} ${l} ${h}`); s.style.cssText = `width:${l}mm;height:${h}mm`; return s; };
const nombre = (v) => String(Math.round(v * 10) / 10).replace(".", ",");
// Ligne de cote avec ses deux butées ; le texte se pose au milieu
function cote(s, x1, y1, x2, y2, texte) {
  const debout = x1 === x2, d = debout ? "M-1.2 0H1.2" : "M0-1.2V1.2"; trait(s, "path", { d: `M${x1} ${y1}L${x2} ${y2}`, class: "cote" });
  for (const [x, y] of [[x1, y1], [x2, y2]]) trait(s, "path", { d, transform: `translate(${x} ${y})`, class: "cote" });
  trait(s, "text", debout ? { transform: `translate(${x1 - 1.4} ${(y1 + y2) / 2}) rotate(-90)`, "text-anchor": "middle" } : { x: (x1 + x2) / 2, y: y1 + 4, "text-anchor": "middle" }, texte);
}
// Une vue de la montre sans son bracelet, presque sans perspective, de l millimètres sur h (au pixel près)
function vue(A, m, l, h, lacet, dos = false) {
  const t = document.createElement("canvas"), x = Math.floor(l * PX), y = Math.floor(h * PX); t.width = x * FIN_PX; t.height = y * FIN_PX; t.style.cssText = `width:${x}px;height:${y}px`;
  A.dessiner(t, m.P.filter((q) => !m.bracelet.includes(q)), { racine: pose(lacet, 0), demi: y / PX / 2, distance: 2400, dos }); return t;
}

// d = { A, conf, encre, gravure, instant: { s, jour, phase }, lignes, adresse, secours, date }
export function composer(feuille, d) {
  const mod = MODELES[d.conf.modele], c = cotes(mod), H = 56, vues = [];
  const gauche = noeud("div"), droite = noeud("div"), ruban = dessin(62, FIN + 14), face = noeud("div"); face.className = "face";
  if (d.A) {
    const m = montre({ ...d.conf, bracelet: "havane" }, d.encre, d.gravure); m.ouvrir(); m.maj({ ...d.instant, tire: 0, chrono: 0, appui: [0, 0], reel: 0.04, train: 0.04 });
    const profil = dessin(38, H, -23, -H / 2), dos = dessin(62, H + 6, -31, -H / 2), z = -(5.4 + mod.ep);
    cote(profil, -13.5 - mod.ep / 2, -c.cornes / 2, -13.5 - mod.ep / 2, c.cornes / 2, `${nombre(c.cornes)}\u00a0mm de corne à corne`); cote(profil, z, H / 2 + 0.5, 3.1, H / 2 + 0.5, `${nombre(c.epaisseur)}\u00a0mm`);
    cote(dos, -mod.R, H / 2 + 0.5, mod.R, H / 2 + 0.5, `${c.diametre}\u00a0mm`);
    for (const [s, toile, x] of [[profil, vue(d.A, m, 30, H, Math.PI / 2), 8], [dos, vue(d.A, m, 62, H, Math.PI, true), 0]]) { const b = noeud("div", "", toile, s); b.className = "vue"; toile.style.marginLeft = `${x}mm`; vues.push(b); }
    face.append(vue(d.A, m, 62, H, 0));
  } else { const s = dessin(62, H, -31, -H / 2), g = trait(s, "g", {}); g.append(...d.secours.children); face.append(s); }

  // Le ruban : son bord du haut se lit sur la graduation quand il fait le tour du poignet
  const R = mod.R, y = (v) => AXE + v, contour = [[21, 0.5], [21, y(-R - 6)], [15, y(-R - 6)], [15, y(-17)], [31 - R - 2.5, y(-12)], [31 - R - 2.5, y(12)], [15, y(17)], [15, y(R + 6)], [21, y(R + 6)], [21, FIN + 8], [41, FIN + 8], [41, y(R + 6)], [47, y(R + 6)], [47, y(18)], [61, y(14)], [61, y(-14)], [47, y(-18)], [47, y(-R - 6)], [41, y(-R - 6)], [41, 0.5]];
  trait(ruban, "path", { d: `M${contour.map((p) => p.join(" ")).join("L")}Z`, class: "coupe" }); trait(ruban, "path", { d: "M31 1.6l2.4 4.2h-4.8z" });
  for (let v = DEBUT; v <= FIN; v++) { const l = v % 10 ? (v % 5 ? 3 : 4.5) : 6.5; trait(ruban, "path", { d: `M21 ${v + 0.5}h${l}M41 ${v + 0.5}h${-l}`, class: "cote" }); if (v % 10 === 0) trait(ruban, "text", { x: 31, y: v + 1.7, "text-anchor": "middle" }, v); }
  face.style.top = `${AXE - H / 2}mm`; const papier = noeud("div", "", face, ruban); papier.className = "papier";
  droite.append(noeud("h2", "À découper, à passer au poignet"), noeud("p", "La montre est à sa taille réelle. Le bord du haut, posé sur la graduation, donne le tour de poignet en millimètres."), papier);

  const table = noeud("dl"), regle = dessin(52, 5, -1, -2), rang = noeud("div", "", ...vues); rang.className = "vues";
  for (const [a, b] of d.lignes) table.append(noeud("dt", a), noeud("dd", b)); cote(regle, 0, 0, 50, 0, "");
  const tete = noeud("p", "Atelier Éclipse, La Chaux-de-Fonds"), pied = noeud("div", "", noeud("p", "Rue des Cadraniers 12, 2300 La Chaux-de-Fonds, +41 32 000 00 00"), noeud("p", `Composition à retrouver en ligne : ${d.adresse}`), noeud("p", "Site de démonstration, réalisé par Wahl BI Consulting. Manufacture et montres fictives.")); tete.className = "enseigne"; pied.className = "bas";
  const mesure = noeud("div", "", regle, noeud("p", "Ce trait doit mesurer 50 mm. Sinon, imprimez à 100 %, sans ajuster à la page.")); mesure.className = "etalon"; const notes = noeud("div", "Notes du rendez-vous", ...Array.from({ length: 5 }, () => noeud("i"))); notes.className = "notes";
  gauche.append(tete, noeud("h1", mod.nom), noeud("p", `Composée le ${d.date}`), rang, table, notes, mesure, pied); feuille.replaceChildren(gauche, droite);
}
