// Dessin de secours, au trait et en millimètres : la montre choisie, quand la carte graphique ne peut pas la rendre en volume.
import { CADRANS, MODELES, cotes } from "./montres.js";

const SVG = "http://www.w3.org/2000/svg", ROMAINS = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"], TOUR = Math.PI * 2;
// Partie éclairée du disque : un demi-bord, puis la limite de l'ombre. La lune croît par la droite.
export function croissant(phase, r = 2.8) { const croit = phase < Math.PI, x = (croit ? 1 : -1) * r * Math.cos(phase); return `M0 ${-r}A${r} ${r} 0 0 ${+croit} 0 ${r}A${Math.abs(x).toFixed(3)} ${r} 0 0 ${x > 0 ? 0 : 1} 0 ${-r}z`; }

// teintes = { metal, fond, aiguille, cuir } ; sans cuir, la montre est nue. Les classes t-… sont tenues à l'heure par la page.
export function tracer(conf, teintes, { jour, phase }) {
  const { R, Rd } = MODELES[conf.modele], bout = cotes(MODELES[conf.modele]).cornes / 2, encre = CADRANS[conf.cadran].encre, haut = Math.sqrt((R - 0.6) ** 2 - 14.6 ** 2);
  const s = document.createElementNS(SVG, "svg"); s.setAttribute("viewBox", "-30 -30 60 60"); s.setAttribute("class", "trace"); s.setAttribute("aria-hidden", "true");
  const rond = (x, y, r, plus) => `<circle cx="${x}" cy="${y}" r="${r}" ${plus}/>`, trait = (e) => `fill="none" stroke="${encre}" stroke-width="${e}"`;
  const rayons = (n, r0, r1, e, garde = () => true) => `<path ${trait(e)} d="${Array.from({ length: n }, (_, i) => (garde(i) ? [r0, r1].map((r) => `${(r * Math.sin((i * TOUR) / n)).toFixed(2)} ${(-r * Math.cos((i * TOUR) / n)).toFixed(2)}`).join("L") : "")).filter(Boolean).map((d) => "M" + d).join("")}"/>`;
  const chiffres = (r, t) => ROMAINS.map((c, i) => `<text transform="rotate(${i * 30})" y="${-r + t * 0.32}" text-anchor="middle" style="font:500 ${t}px Cormorant,serif;fill:${encre}">${c}</text>`).join("");
  // Aiguille cernée d'un filet de la couleur des chiffres : elle se lit sur tous les cadrans
  const aiguille = (cle, d, a = 0) => `<path class="${cle}" transform="rotate(${a})" d="${d}" fill="${teintes.aiguille}" stroke="${encre}" stroke-width=".12"/>`, axe = rond(0, 0, 0.9, `fill="${teintes.aiguille}" stroke="${encre}" stroke-width=".12"`);
  const feuille = (l, w) => `M${-w / 2} ${l * 0.2}L${-w * 0.3} ${-l * 0.2} ${-w} ${-l * 0.54} 0 ${-l} ${w} ${-l * 0.54} ${w * 0.3} ${-l * 0.2} ${w / 2} ${l * 0.2}z`, baton = (l, w) => `M${-w} ${l * 0.18}L${-w * 0.8} ${-l * 0.93} 0 ${-l} ${w * 0.8} ${-l * 0.93} ${w} ${l * 0.18}z`, fine = (l) => `M-.13 ${l * 0.3}L0 ${-l} .13 ${l * 0.3}z`;
  const place = (y, c, x = 0) => `<g transform="translate(${x} ${y})">${c}</g>`;
  const cadran = {
    heritage: () => rond(0, 0, 16.3, trait(0.12)) + chiffres(14.15, 3.4) + place(-7.2, rond(0, 0, 5.1, trait(0.12)) + rond(0, 0, 3, 'fill="#0b0d14"') + `<path class="phase" d="${croissant(phase)}" fill="#e6e9f0"/>`) + place(7.2, rond(0, 0, 5.1, trait(0.12)) + rayons(12, 4.5, 4.9, 0.1) + aiguille("", fine(4.4))) + aiguille("t-h", feuille(10.2, 1), 304.5) + aiguille("t-m", feuille(15.3, 0.85), 54) + axe,
    celeste: () => place(-7.2, rond(0, 0, 7.95, trait(0.12)) + rayons(60, 7.6, 7.95, 0.06) + chiffres(6.1, 1.9) + aiguille("t-h", feuille(4.5, 0.6), 304.5) + aiguille("t-m", feuille(7.1, 0.5), 54) + rond(0, 0, 0.6, `fill="${teintes.aiguille}"`)) + place(8.8, rond(0, 0, 7, 'fill="#3a4050"') + rond(0, 0, 7.2, trait(0.12)) + `<g fill="none" stroke="#c9cdd5"><circle r="6" stroke-width=".6"/><path d="M0 0V-6M0 0L5.2 3M0 0L-5.2 3" stroke-width=".9"/><circle r="4.2" stroke="#d3a86b" stroke-width=".5"/></g>` + rond(0, 0, 0.9, 'fill="#c9cdd5"')),
    meridien: () => rond(0, 0, 16.1, trait(0.1)) + rayons(60, 15.6, 16.1, 0.08) + rayons(12, 13, 15, 0.6, (i) => i % 3) + [[0, -8, 6], [-8, 0, 12], [0, 8, 12]].map(([x, y, n]) => place(y, rond(0, 0, 4.4, trait(0.14)) + rayons(n, 3.7, 4.3, 0.12) + aiguille("", fine(3.6)) + rond(0, 0, 0.4, `fill="${encre}"`), x)).join("") + `<path d="M10.65-1.2h3v2.4h-3z" fill="#eeeeea" stroke="${encre}" stroke-width=".1"/><text class="t-j" x="12.15" y=".7" text-anchor="middle" style="font:600 1.95px 'Inter Tight',sans-serif;fill:#14161d">${jour}</text>` + aiguille("t-h", baton(9.6, 0.6), 304.5) + aiguille("t-m", baton(14.6, 0.5), 54) + aiguille("t-c", "M-.4 5.4L-.12 0 0-15.9 .12 0 .4 5.4z") + axe,
  }[conf.modele]();
  const cornes = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, y]) => `<path d="M10.15-${haut - 2}V-${bout - 0.6}q0-.6.6-.6h1q.6 0 .7.6L14.55-${haut}V-${haut - 2}z" transform="scale(${x} ${y})"/>`).join("");
  const poussoirs = conf.modele === "meridien" ? [30, -30].map((a) => `<path d="M${R - 1}-1h1.9v-.75h2v3.5h-2V1h-1.9z" transform="rotate(${a})"/>`).join("") : "";
  // Les volumes et le cadran, du fond vers le verre. Toutes les valeurs viennent des listes de l'atelier, aucune du visiteur.
  s.innerHTML = `${teintes.cuir ? `<path d="M-10-70h20V70h-20z" fill="${teintes.cuir}"/>` : ""}<g fill="${teintes.metal}" stroke="#3a4050" stroke-width=".12">${cornes}${poussoirs}<path d="M${R - 0.5}-3.2h4.5v6.4h-4.5z"/>${rond(0, 0, R, "")}</g>${rond(0, 0, Rd + 0.6, 'fill="#3a4050"')}${rond(0, 0, Rd, `fill="${teintes.fond}"`)}${cadran}`;
  return s;
}
