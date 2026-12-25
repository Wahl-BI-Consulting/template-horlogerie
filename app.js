// Atelier Éclipse : la montre de l'accueil, l'outil de composition, le calibre éclaté et la demande de rendez-vous.
import "./menu.js";
import { suite, tourX, tourY, tourZ, place } from "./geometrie.js";
import { atelierRendu, pose } from "./rendu.js";
import { MODELES, calibre, cotes, graver, montre, peindre } from "./montres.js";
import { GESTES } from "./gestes.js";
import { lune } from "./ciel.js";
import { enrouler, reglage, support } from "./poignet.js";
import { composer } from "./fiche.js";
import { croissant, tracer } from "./secours.js";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], sobre = matchMedia("(prefers-reduced-motion: reduce)"), etroit = () => innerWidth < 900;
const A = (() => { try { return atelierRendu(); } catch { return null; } })();
let volume = !!A; document.documentElement.classList.toggle("volume", volume);

/* ---------- Le temps et le ciel ---------- */
let pause = null; // instant figé, ou null
const instant = () => pause || new Date();
const seconde = (d) => { const s = d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000; return sobre.matches ? Math.floor(s / 60) * 60 : s; };
const jourLong = new Intl.DateTimeFormat("fr-CH", { weekday: "long", day: "numeric", month: "long" }), majuscule = (s) => s[0].toUpperCase() + s.slice(1), dater = (f, d) => f.format(d).replace(/(^| )1 (?=\p{L})/u, "$11er ");
let ciel = lune(new Date());
function releve() {
  const d = instant(); ciel = lune(d); $("#heure").textContent = `${d.getHours()} h ${String(d.getMinutes()).padStart(2, "0")}`.replace(/ /g, "\u00a0");
  $("#ciel").textContent = `${majuscule(dater(jourLong, d))}. ${majuscule(ciel.nom)}, disque éclairé à ${Math.round(ciel.part * 100)}\u00a0%.`;
  const s = seconde(d); $$("#t-h, .t-h").forEach((q) => q.setAttribute("transform", `rotate(${s / 120})`)); $$("#t-m, .t-m").forEach((q) => q.setAttribute("transform", `rotate(${s / 10})`));
  if (!volume) { $$(".trace .phase").forEach((q) => q.setAttribute("d", croissant(ciel.phase))); $$(".t-j").forEach((q) => { q.textContent = d.getDate(); }); }
}
releve(); setInterval(() => { if (!pause) { releve(); reveiller(); } }, 1000);

/* ---------- Boucle de dessin : une vue ne se redessine que si elle est à l'écran et si quelque chose bouge ---------- */
const vues = []; let boucle = 0, finesse = devicePixelRatio >= 1.5 ? Math.min(devicePixelRatio, 2) : 1.5;
function vue(toile, dessiner, marge = "0px") {
  const v = { toile, vue: false, sale: true, dessiner, taille() { const w = Math.round(toile.clientWidth * finesse), h = Math.round(toile.clientHeight * finesse); if (toile.width !== w || toile.height !== h) { toile.width = w; toile.height = h; v.sale = true; } } };
  new IntersectionObserver(([e]) => { v.vue = e.isIntersecting; if (v.vue) reveiller(); }, { rootMargin: marge }).observe(toile);
  new ResizeObserver(() => { v.sale = true; reveiller(); }).observe(toile); vues.push(v); return v;
}
function reveiller() { if (volume && !boucle) boucle = requestAnimationFrame(tour); }
let avant = 0, lent = 0, epuise = 0, replie = false, suivie = false; // suivie : l'image précédente appelait celle-ci, leur écart mesure donc la machine
function tour(t) {
  boucle = 0; const brut = t - avant, dt = Math.min(0.1, brut / 1000); avant = t; let encore = false;
  for (const v of vues) if (v.vue && v.toile.clientWidth) { v.taille(); encore = v.dessiner(t, dt, v) || encore; v.sale = false; }
  // Carte graphique modeste : la définition baisse par paliers, d'autant plus vite que l'image tarde ; si rien n'y fait, le dessin fixe prend le relais
  if (suivie && brut > 34) {
    lent += brut > 300 ? 10 : brut > 90 ? 4 : 1;
    if (lent > 20) { lent = 0; if (finesse > 0.6) finesse = Math.max(0.6, finesse * (brut > 300 ? 0.4 : brut > 90 ? 0.6 : 0.8)); else if (brut > 160 && (epuise += brut > 300 ? 3 : 1) > 2) return repli(); }
  } else if (lent) lent--;
  suivie = encore;
  if (encore) reveiller();
}
const doux = (a, b, dt, k = 7) => a + (b - a) * (1 - Math.exp(-dt * k));

/* ---------- Accueil ---------- */
async function accueil() {
  const conf = { modele: "heritage", metal: "acier", cadran: "email", aiguilles: "bleuies", bracelet: "alligator" }, encre = A.texture(peindre("heritage", "email", 1)), m = montre(conf, encre, null);
  let depart = 0, x = 0, y = 0, cx = 0, cy = 0, coup = -1, tire = 0;
  const v = vue($("#soleil"), (t, dt, { toile, sale }) => {
    depart ||= t; const l = toile.clientWidth, h = toile.clientHeight, d = instant(), s = seconde(d), bat = Math.floor(s * 6), entree = sobre.matches ? 1 : Math.min(1, (t - depart) / 3200), bouge = Math.abs(x - cx) + Math.abs(y - cy) > 0.002, tireVers = pause ? 1 : 0;
    if (!sale && entree === 1 && bat === coup && !bouge && Math.abs(tire - tireVers) < 0.01) return !sobre.matches && !pause; coup = bat;
    x = doux(x, cx, dt, 4); y = doux(y, cy, dt, 4); tire = sobre.matches ? tireVers : doux(tire, tireVers, dt, 12);
    // L'éclipse : la lumière part de derrière la montre et en fait le tour jusqu'à éclairer le cadran
    const e = 1 - (1 - entree) ** 3, lampe = suite(tourX(-2.25 * (1 - e) + y * 0.3), tourY(1.1 * (1 - e) - x * 0.45)), demi = etroit() ? Math.max(26, (24.8 * h) / l) : 25.6, R = (19.6 / demi) * (h / 2), but = etroit() ? l * 0.485 : Math.min(l - R - 60, Math.max(l * 0.5, $(".seuil-texte").getBoundingClientRect().right + 34 + R));
    m.maj({ s, jour: d.getDate(), phase: ciel.phase, tire, chrono: 0, appui: [0, 0], reel: s, train: s });
    A.dessiner(toile, m.P, { racine: pose(-0.14 + x * 0.14, -0.13 + y * 0.1), demi, dx: (2 * but) / l - 1, dy: 0, lampe, feu: 0.25 + 0.75 * e }, finesse < 1); return !sobre.matches && (!pause || entree < 1 || bouge);
  });
  if (matchMedia("(hover: hover)").matches) $(".seuil").addEventListener("pointermove", (e) => { if (sobre.matches) return; cx = (e.clientX / innerWidth) * 2 - 1; cy = (e.clientY / innerHeight) * 2 - 1; reveiller(); });
  return v;
}

/* ---------- Composer ---------- */
const conf = { modele: "meridien", metal: "acier", cadran: "nuit", aiguilles: "polies", bracelet: "maillons", gravure: "" };
const mots = {
  modele: { heritage: "Héritage 1896", celeste: "Céleste Tourbillon", meridien: "Méridien Chronographe" }, metal: { acier: "acier", rose: "or rose", gris: "or gris" }, cadran: { email: "émail blanc", argent: "argent soleillé", nuit: "nuit soleillé", aventurine: "aventurine" },
  aiguilles: { bleuies: "acier bleui", polies: "acier poli", rose: "or rose" }, bracelet: { alligator: "alligator nuit", havane: "veau havane", gris: "veau gris", maillons: "maillons d’acier" },
};
// Combinaisons impossibles : la raison, et le changement qui rend le choix possible
function refus(c, cle, v) {
  if (cle === "cadran" && v === "email" && c.modele !== "heritage") return ["L’émail cuit à 800\u00a0°C. Largement percé, il se fendrait au four.", "modele", "heritage", "Passer à l’Héritage 1896"];
  if (cle === "cadran" && v === "aventurine" && c.modele === "meridien") return ["Le verre d’aventurine casse quand on y perce trois compteurs et un guichet.", "modele", "celeste", "Passer à la Céleste Tourbillon"];
  if (cle === "aiguilles" && v === "bleuies" && ["nuit", "aventurine"].includes(c.cadran)) return ["Des aiguilles bleues ne se lisent pas sur un cadran sombre.", "cadran", "argent", "Passer au cadran argent"];
  if (cle === "aiguilles" && v === "polies" && c.cadran === "argent") return ["Des aiguilles polies se confondent avec un cadran argent.", "cadran", "nuit", "Passer au cadran nuit"];
  if (cle === "bracelet" && v === "maillons" && c.metal !== "acier") return ["Les maillons d’acier useraient les cornes en or, un métal plus tendre.", "metal", "acier", "Passer au boîtier en acier"];
  return null;
}
const ORDRE = ["modele", "metal", "cadran", "aiguilles", "bracelet"], TITRES = { cadran: "Cadran", aiguilles: "Aiguilles", bracelet: "Bracelet" };
const outil = { m: null, lacet: 0.35, tangage: -0.2, vL: -0.16, vT: -0.13, cote: 0, sx: 0, reel: 0, train: 0, tire: 0, appui: [0, 0], chrono: { marche: 0, cumul: 0, montre: 0 }, encre: null, gravure: null, jour: 0, prise: null, demi: 27.6, tour: 170, mesure: false, porte: null };
const VUES = [[-0.16, -0.13], [Math.PI + 0.17, -0.13], [0.36, -0.5]], mm = (v) => `${String(Math.round(v * 10) / 10).replace(".", ",")}\u00a0mm`;
const pastille = (k) => $(`[name=${k}][value=${conf[k]}] + span`).style.getPropertyValue("--p"), auTrait = (cuir) => tracer(conf, { metal: pastille("metal"), fond: pastille("cadran"), aiguille: pastille("aiguilles"), cuir: cuir && pastille("bracelet") }, { jour: instant().getDate(), phase: ciel.phase });
const feuille = document.createElement("canvas"), plaqueGravure = document.createElement("canvas");
const accord = () => `${mots.modele[conf.modele]}, boîtier ${conf.metal === "acier" ? "en acier" : "en " + mots.metal[conf.metal]}, cadran ${mots.cadran[conf.cadran]}, aiguilles ${conf.aiguilles === "rose" ? "en or rose" : "en " + mots.aiguilles[conf.aiguilles]}, bracelet ${conf.bracelet === "maillons" ? "à " : "en "}${mots.bracelet[conf.bracelet]}`;
function decrire() { $("#fiche").textContent = `${accord()}${conf.gravure ? `, gravure «\u00a0${conf.gravure}\u00a0»` : ""}${outil.mesure ? `, poignet de ${mm(outil.tour)}` : ""}.`; $("#avec-dit").textContent = $("#fiche").textContent; $("#montre").setAttribute("aria-label", `Montre composée : ${accord()}`); }
function monter() {
  if (volume) {
    outil.jour = instant().getDate(); outil.encre = A.texture(peindre(conf.modele, conf.cadran, outil.jour, feuille), outil.encre); outil.gravure = A.texture(graver(conf.gravure, MODELES[conf.modele].R, plaqueGravure), outil.gravure);
    outil.m = montre(conf, outil.encre, outil.gravure); lacher(); if (outil.cote === 1) outil.m.ouvrir(); etabli.sale = true; reveiller();
  } else { const s = auTrait(true), avant = $(".scene .trace"); if (avant) avant.replaceWith(s); else $(".scene").append(s); releve(); battre(); }
  document.documentElement.style.setProperty("--metal", { acier: "#d7dce6", rose: "#e8b096", gris: "#ddd5c6" }[conf.metal]);
  decrire(); panneaux(); mesurer();
  $("#rapports").textContent = conf.modele === "celeste" ? "Roue moyenne : un tour en 7 min 30 s. La cage porte l’échappement et tourne en une minute." : conf.modele === "meridien" ? "Le mécanisme du chronographe est placé côté cadran, sous les compteurs. Balancier : 5 allers-retours par seconde." : `Centre : un tour par heure. Seconde : un tour par minute. Balancier : 3 allers-retours par seconde.`;
  for (const cle of ["cadran", "aiguilles", "bracelet"]) for (const i of $$(`[name=${cle}]`)) i.closest("label").classList.toggle("non", !!refus(conf, cle, i.value));
  for (const cle of ORDRE) $(`[name=${cle}][value=${conf[cle]}]`).checked = true;
}
// Sous la montre : le chronographe, le rouage ou le poignet, selon le côté montré
function panneaux() { const c = outil.cote; $("#chrono").hidden = conf.modele !== "meridien" || c > 0; $("#allure").hidden = !volume || c !== 1; $("#porter").hidden = volume && c !== 2; $(".scene").classList.toggle("portee", c === 2); }
function lacher() { if (outil.porte) A.oublier(outil.porte.neufs); outil.porte = null; }
function mesurer() {
  const mod = MODELES[conf.modele], r = reglage(mod, conf.bracelet, outil.tour), c = cotes(mod), moindre = conf.modele !== "heritage" && r.libre < 0 && reglage(MODELES.heritage, conf.bracelet, outil.tour).libre >= 0;
  $("#tour-lu").textContent = mm(outil.tour);
  $("#porte-dit").textContent = `${mm(c.cornes)} d’une corne à l’autre, sur un poignet large d’environ ${Math.round(r.largeur)}\u00a0mm : ${r.libre < 0 ? `les cornes dépassent.${moindre ? ` L’Héritage 1896 convient à ce poignet, avec ${mm(cotes(MODELES.heritage).cornes)}.` : ""}` : r.libre < 0.5 ? "les cornes arrivent juste au bord." : `il reste ${mm(Math.round(r.libre))} de chaque côté.`} Bracelet : ${r.texte}.`;
}
$("#tour").addEventListener("input", (e) => { outil.tour = +e.target.value; outil.mesure = true; mesurer(); if (volume) lacher(); decrire(); noter(); etabli.sale = true; reveiller(); });
function choisir(cle, v) {
  for (const k of ["cadran", "aiguilles", "bracelet"]) $("#r-" + k).textContent = "";
  const non = refus(conf, cle, v);
  if (non) { const p = $("#r-" + cle), b = document.createElement("button"); b.type = "button"; b.textContent = non[3]; b.addEventListener("click", () => { choisir(non[1], non[2]); choisir(cle, v); $(`[name=${cle}][value=${v}]`).focus(); }); p.append(non[0], " ", b); $(`[name=${cle}][value=${conf[cle]}]`).checked = true; return; }
  if (cle === "modele" && v !== conf.modele) remettre(true);
  conf[cle] = v;
  // Les choix qui suivent s'adaptent, et l'outil dit pourquoi
  for (const k of ORDRE.slice(ORDRE.indexOf(cle) + 1)) { const n = refus(conf, k, conf[k]); if (n) { conf[k] = $$(`[name=${k}]`).map((i) => i.value).find((w) => !refus(conf, k, w) && !(k === "cadran" && w === "email")); $("#r-" + k).textContent = `${n[0]} ${TITRES[k]} ${mots[k][conf[k]]} à la place.`; } }
  monter(); noter();
}
$("#choix").addEventListener("change", (e) => { if (e.target.type === "radio") choisir(e.target.name, e.target.value); });
$("#choix").addEventListener("submit", (e) => e.preventDefault());
let attente = 0; const gravable = (s) => [...s.normalize("NFC")].filter((c) => /[\p{Script=Latin}\d .,;:'’&+\-/()!?·°]/u.test(c)).slice(0, 20).join("");
$("#gravure").addEventListener("input", (e) => {
  const brut = e.target.value, net = gravable(brut), mauvais = net !== brut.normalize("NFC");
  $("#g-refus").textContent = mauvais ? "Seuls les lettres latines, les chiffres et la ponctuation se gravent." : ""; if (mauvais) e.target.value = net;
  conf.gravure = net.replace(/'/g, "’").trim(); $("#g-reste").textContent = `${[...net].length} sur 20`; clearTimeout(attente); attente = setTimeout(() => { monter(); noter(); if (volume && conf.gravure && !outil.cote) tourner(1); }, 250);
});
function tourner(c) {
  if (c === 2 && outil.cote === 1) outil.lacet = 1; outil.cote = c; if (c === 1) outil.m?.ouvrir(); [outil.vL, outil.vT] = VUES[c]; if (sobre.matches) [outil.lacet, outil.tangage] = VUES[c];
  $$("[data-cote]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.cote === c))); panneaux(); etabli.sale = true; reveiller();
}
$$("[data-cote]").forEach((b) => b.addEventListener("click", () => tourner(+b.dataset.cote)));

// Chronographe : départ, arrêt, remise à zéro, au dixième de seconde
const ch = outil.chrono, ecoule = () => Math.floor((ch.cumul + (ch.marche ? performance.now() - ch.marche : 0)) / 100) / 10;
const lire = (s) => { const m = Math.floor(s / 60), h = Math.floor(m / 60); return `${h ? `${h} h ` : ""}${m % 60} min ${(s % 60).toFixed(1).padStart(4, "0").replace(".", ",")} s`.replace(/ /g, "\u00a0"); };
function boutons() { $("#depart").textContent = ch.marche ? "Arrêt" : "Départ"; $("#zero").setAttribute("aria-disabled", String(!!ch.marche || !ch.cumul)); }
function depart() {
  outil.appui[0] = 1; if (ch.marche) { ch.cumul += performance.now() - ch.marche; ch.marche = 0; const s = ecoule(); $("#temps").textContent = lire(s); $("#vitesse").textContent = s >= 9 && s <= 60 ? `Arrêt à ${lire(s)}. Un kilomètre en ce temps : ${(3600 / s).toFixed(1).replace(".", ",")} km/h.` : `Arrêt à ${lire(s)}. Le tachymètre se lit entre 9 et 60 secondes.`; }
  else { ch.marche = performance.now(); $("#vitesse").textContent = "Le chronographe tourne. L’arrêt donnera la vitesse sur un kilomètre."; } boutons(); reveiller(); battre();
}
// Sans volume, le temps mesuré se lit dans le texte et sur la grande aiguille du dessin
let battement = 0; function battre() { cancelAnimationFrame(battement); if (volume) return; const c = ecoule(); $$(".t-c").forEach((q) => q.setAttribute("transform", `rotate(${(c % 60) * 6})`)); if (ch.marche) { $("#temps").textContent = lire(c); battement = requestAnimationFrame(battre); } }
function remettre(muet) { if (ch.marche && !muet) { $("#vitesse").textContent = "Arrêtez d’abord le chronographe : la remise à zéro est bloquée pendant la marche."; return; } outil.appui[1] = muet ? 0 : 1; ch.marche = ch.cumul = 0; $("#temps").textContent = lire(0); $("#vitesse").textContent = "Chronométrez un kilomètre : le tachymètre donne la vitesse."; boutons(); reveiller(); battre(); }
$("#depart").addEventListener("click", depart); $("#zero").addEventListener("click", () => remettre());

/* ---------- Emporter la montre : un lien qui la contient, une fiche A4 à l'échelle 1 ---------- */
const adresse = () => `${location.origin}${location.pathname}#montre=${ORDRE.map((k) => conf[k]).join(",")},${outil.mesure ? outil.tour : ""},${encodeURIComponent(conf.gravure)}`;
let note = 0; function noter() { clearTimeout(note); note = setTimeout(() => history.replaceState(null, "", adresse()), 400); }
// Lit la composition dans l'adresse. Chaque valeur est comparée aux choix de l'atelier ; ce qui n'existe pas est remplacé.
function reprendre() {
  if (!location.hash.startsWith("#montre=")) return false;
  const lu = location.hash.slice(8).split(","), tour = /^\d{3}$/.test(lu[5]) ? +lu[5] : 0; let juste = lu.length === 7, texte = ""; remettre(true);
  ORDRE.forEach((k, i) => { const bon = (v) => Object.hasOwn(mots[k], v) && !refus(conf, k, v); if (bon(lu[i])) conf[k] = lu[i]; else { juste = false; if (!bon(conf[k])) conf[k] = Object.keys(mots[k]).find(bon); } });
  outil.mesure = tour >= 140 && tour <= 210; if (outil.mesure) $("#tour").value = outil.tour = tour; else if (lu[5]) juste = false;
  try { texte = decodeURIComponent(lu[6] || ""); } catch { juste = false; } const net = gravable(texte); if (net !== texte.normalize("NFC")) juste = false;
  $("#gravure").value = net; conf.gravure = net.replace(/'/g, "’").trim(); $("#g-reste").textContent = `${[...net].length} sur 20`;
  $("#emporte-dit").textContent = juste ? "Composition reprise du lien." : "Ce lien ne décrit pas une montre réalisable\u00a0: la composition a été corrigée."; return true;
}
const montrerOutil = () => $("#composer").scrollIntoView({ behavior: "instant" });
addEventListener("hashchange", () => { if (reprendre()) { monter(); montrerOutil(); } });
$("#copier").addEventListener("click", async () => {
  const c = $("#lien"); c.value = adresse();
  try { await navigator.clipboard.writeText(c.value); c.hidden = true; $("#emporte-dit").textContent = "Lien copié. Il rouvre la page sur cette montre."; } catch { c.hidden = false; c.focus(); c.select(); $("#emporte-dit").textContent = "Copiez l’adresse ci-dessous\u00a0: elle rouvre la page sur cette montre."; }
});
$$("[data-prendre]").forEach((b) => b.addEventListener("click", () => { choisir("modele", b.dataset.prendre); montrerOutil(); $(`[name=modele][value=${conf.modele}]`).focus({ preventScroll: true }); }));
$("#imprimer").addEventListener("click", () => print());
addEventListener("beforeprint", () => {
  const d = instant(), mod = MODELES[conf.modele], c = cotes(mod); if (volume && d.getDate() !== outil.jour) monter(); // minuit a pu passer
  composer($("#feuille"), {
    A: volume ? A : null, conf, encre: outil.encre, gravure: outil.gravure, secours: volume ? null : auTrait(false), adresse: adresse(), date: dater(new Intl.DateTimeFormat("fr-CH", { dateStyle: "long" }), d), instant: { s: 36540, jour: d.getDate(), phase: ciel.phase },
    lignes: [["Boîtier", `${majuscule(mots.metal[conf.metal])}, ${mm(c.diametre)}, épaisseur ${mm(c.epaisseur)}`], ["Cadran", majuscule(mots.cadran[conf.cadran])], ["Aiguilles", majuscule(mots.aiguilles[conf.aiguilles])], ["Bracelet", `${majuscule(mots.bracelet[conf.bracelet])}, ${mm(c.entre)} entre les cornes`],
      ["Poignet", outil.mesure ? `${mm(outil.tour)}\u00a0: ${reglage(mod, conf.bracelet, outil.tour).texte}` : "À mesurer avec la bande à découper"], ["Gravure", conf.gravure || "Aucune"], ["Verre", "Saphir bombé, fond saphir"], ["Calibre", `Remontage manuel, ${Math.floor(mod.alternances / 1000)}’${String(mod.alternances % 1000).padStart(3, "0")} alternances par heure`], ["Réserve", `${mod.reserve}\u00a0heures de marche`], ["Étanchéité", `${mod.bar}\u00a0bar`], ["Prix", "Sur demande, communiqué au rendez-vous"]],
  });
});

let coupOutil = -1;
const cadrage = (t) => { const l = t.clientWidth, h = t.clientHeight; return { racine: pose(outil.lacet, outil.tangage), demi: outil.demi * Math.max(1, (0.92 * h) / l), dx: -0.03, dy: outil.cote === 2 ? 0.2 : 0, dos: outil.dos, rayon: outil.cote === 2 ? 64 : 36 }; };
function porter() { const mod = MODELES[conf.modele], s = support(outil.tour, mod.ep); outil.porte = montre(conf, outil.encre, outil.gravure, enrouler(mod, outil.tour)); outil.porte.P.push({ ...s, mat: { c: [0.3, 0.31, 0.34], r: 0.62, m: 0 } }); }
const etabli = vue($("#montre"), (t, dt, { toile, sale }) => {
  const o = outil, d = instant(), s = seconde(d), vit = $("#vite").checked && !sobre.matches ? 60 : 1, vif = !pause && !sobre.matches; if (!o.m) return false;
  if (vif) { o.reel += dt; o.train += dt * vit; }
  if (d.getDate() !== o.jour) monter();
  const cadre = o.prise ? [o.lacet, o.tangage] : [o.vL, o.vT], tourne = Math.abs(o.lacet - cadre[0]) + Math.abs(o.tangage - cadre[1]) > 0.001, bat = Math.floor(s * 10), appui = o.appui.some((a) => a > 0.01), zero = Math.abs(ch.montre - ecoule()) > 0.01, tireVers = pause ? 1 : 0, tire = Math.abs(o.tire - tireVers) > 0.01;
  o.lacet = doux(o.lacet, cadre[0], dt, 5); o.tangage = doux(o.tangage, cadre[1], dt, 5); o.appui = o.appui.map((a) => (a > 0.01 ? a * Math.exp(-dt * 9) : 0)); o.tire = doux(o.tire, tireVers, dt, 12);
  // Retour à zéro : les aiguilles reviennent d'un coup, par le plus court chemin
  const c = ecoule(); ch.montre = c === 0 && ch.montre > 0.02 ? doux(ch.montre % 60 > 30 ? (ch.montre % 60) - 60 : ch.montre % 60, 0, dt, 22) : c; if (c === 0 && Math.abs(ch.montre) < 0.05) ch.montre = 0;
  if (ch.marche) $("#temps").textContent = lire(c);
  const large = o.cote === 2 ? 43 : 27.6, recule = Math.abs(o.demi - large) > 0.02; o.demi = sobre.matches ? large : doux(o.demi, large, dt, 6);
  o.dos = Math.cos(o.lacet) < 0; const continu = vif && (o.dos || conf.modele === "celeste" || ch.marche);
  if (sale || tourne || recule || appui || zero || tire || continu || bat !== coupOutil || o.prise) { coupOutil = bat; if (o.dos) o.m.ouvrir(); if (o.cote === 2 && !o.porte) porter(); const m = o.cote === 2 ? o.porte : o.m; m.maj({ s, jour: d.getDate(), phase: ciel.phase, tire: o.tire, chrono: ch.montre, appui: o.appui, reel: o.reel, train: vit === 1 && o.train === o.reel ? o.reel : o.train }); A.dessiner(toile, m.P, cadrage(toile), finesse < 1); }
  return vif || tourne || recule || appui || zero || tire || !!ch.marche;
});
if (A) {
  const t = $("#montre"); let clic = null;
  t.addEventListener("pointerdown", (e) => { const r = t.getBoundingClientRect(), k = t.width / r.width; clic = [e.clientX, e.clientY, outil.cote === 2 ? 0 : A.viser(t, outil.m.P, cadrage(t), Math.round((e.clientX - r.left) * k), Math.round((e.clientY - r.top) * k))]; outil.prise = [e.clientX, e.clientY, outil.lacet, outil.tangage]; t.setPointerCapture(e.pointerId); });
  t.addEventListener("pointermove", (e) => { const p = outil.prise; if (!p) return; const porte = outil.cote === 2, l = p[2] + (e.clientX - p[0]) * 0.008; outil.lacet = porte ? Math.max(-1, Math.min(1, l)) : l; outil.tangage = Math.max(porte ? -1.2 : -0.9, Math.min(porte ? 0.3 : 0.9, p[3] + (e.clientY - p[1]) * 0.005)); reveiller(); });
  const lache = (e) => { if (!outil.prise) return; outil.prise = null; if (e.type === "pointerup" && clic && Math.hypot(e.clientX - clic[0], e.clientY - clic[1]) < 6) { if (clic[2] === 101) depart(); if (clic[2] === 102) remettre(); if (clic[2] === 100) suspendre(); }
    if (outil.cote === 2) { outil.vL = outil.lacet; outil.vT = outil.tangage; return; }
    // Au lâcher, la montre se cale sur la face la plus proche
    const n = Math.round(outil.lacet / Math.PI), c = Math.abs(n) % 2; outil.lacet -= Math.PI * (n - c); tourner(c); };
  t.addEventListener("pointerup", lache); t.addEventListener("pointercancel", lache);
}

/* ---------- Pause : comme sur la montre, la couronne tirée arrête la seconde ---------- */
function suspendre() { pause = pause ? null : new Date(); $$(".pause").forEach((b) => { b.textContent = pause ? "Reprendre" : "Pause"; }); if (!pause) releve(); vues.forEach((v) => { v.sale = true; }); reveiller(); }
$$(".pause").forEach((b) => { b.addEventListener("click", suspendre); if (sobre.matches || !A) b.hidden = true; });

/* ---------- Profils : les trois boîtiers à la même échelle, dessinés une fois ---------- */
function profils() {
  for (const t of $$("[data-profil]")) { let m; vue(t, (_, __, { sale }) => { if (!sale) return false; if (!m) { m = montre({ modele: t.dataset.profil, metal: "acier", cadran: t.dataset.profil === "heritage" ? "email" : "nuit", aiguilles: "bleuies", bracelet: "havane" }, null, null); m.P = m.P.filter((q) => !m.bracelet.includes(q)); m.maj({ s: 36540, jour: 1, phase: 0, tire: 0, chrono: 0, appui: [0, 0], reel: 0, train: 0 }); } A.dessiner(t, m.P, { racine: pose(-1.4, -0.1), demi: 27, distance: 420, dx: -0.12, feu: 1.3, lampe: suite(tourX(0.3), tourY(-0.5)) }); return false; }, "300px"); }
}

/* ---------- Gestes : gravures dessinées une fois, à l'approche ---------- */
function gestes() {
  for (const t of $$("[data-geste]")) { let g; vue(t, (_, __, { sale }) => { if (!sale) return false; g ||= GESTES[t.dataset.geste](etroit()); const v = g.v, l = t.clientWidth / t.clientHeight, k = etroit() ? 1 : Math.min(1.25, Math.max(1, v.large / l)); A.dessiner(t, g.P, { ...v, demi: v.demi * k, racine: suite(tourX(v.pitch), tourY(v.yaw), tourZ(v.roll)), burin: 5.6 * (t.width / t.clientWidth) }); return false; }, "300px"); }
}

/* ---------- Calibre éclaté ---------- */
function eclate() {
  const RANG = [0, 0, 5.4, 9.8, 12.4, 15.4, 18.6, 21.6, 32, 38.5, 34, 42, 45.5, 49], etat = { e: 1, vise: 1, no: 0, survol: 0 }, toile = $("#eclate"), nom = $("#nom-piece"); let c;
  const cadre = () => { const l = toile.clientWidth, h = toile.clientHeight, e = etat.e, milieu = 24 * e + 2; return etroit() ? { racine: suite(tourX(-1.02), tourZ(0.35), place(0, 0, -milieu)), demi: Math.max(15.5 + 16 * e, (16.5 * h) / l), distance: 260, rayon: 70, lampe: tourX(0.5) } : { racine: suite(tourX(0.12), tourY(1.13), tourX(0.1), tourZ(0.2), place(0, 0, -milieu)), demi: Math.max(17.5, ((18 + 18 * e) * h) / l), distance: 260, rayon: 70, lampe: tourY(-0.8), dy: -0.1 }; };
  const v = vue(toile, (t, dt, { sale }) => {
    c ||= calibre("heritage", { ecart: (n) => RANG[n] * 1.06 * etat.e }); const bouge = Math.abs(etat.e - etat.vise) > 0.002; if (!sale && !bouge && !etat.sale) return false; etat.sale = false;
    etat.e = sobre.matches || !bouge ? etat.vise : doux(etat.e, etat.vise, dt, 8); c.maj(3700.25, 3700.25); const n = etat.survol || etat.no, k = cadre(); for (const q of c.P) q.voile = n && q.no !== n ? [0.843, 0.863, 0.902, 0.6] : null;
    A.dessiner(toile, c.P, k); nom.hidden = !n; if (n) { const [x, y] = A.projeter(k, toile.clientWidth, toile.clientHeight, c.centre(n)); nom.textContent = $(`[data-no="${n}"]`).textContent; const w = nom.offsetWidth, l = toile.clientWidth, H = toile.clientHeight, bas = n === 1 || n === 8 || n === 9 || n === 2 ? 1 : 0; nom.style.transform = `translate(${Math.max(16, Math.min(l - w - 16, x * l - w / 2))}px, ${bas ? 14 : H - 44}px)`; }
    return bouge;
  }, "200px");
  const montrer = (n) => { etat.no = n; $$("[data-no]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.no === n))); etat.sale = true; reveiller(); };
  const sous = (e) => { const r = toile.getBoundingClientRect(), k = toile.width / r.width; return c ? A.viser(toile, c.P, cadre(), Math.round((e.clientX - r.left) * k), Math.round((e.clientY - r.top) * k)) : 0; };
  toile.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const n = sous(e); if (n && n !== etat.no) montrer(n); }); toile.addEventListener("click", (e) => { const n = sous(e); if (n) montrer(n); });
  $("#pieces").addEventListener("click", (e) => { const b = e.target.closest("[data-no]"); if (b) montrer(+b.dataset.no); }); $("#pieces").addEventListener("focusin", (e) => { if (e.target.matches("[data-no]:focus-visible")) montrer(+e.target.dataset.no); });
  $("#ecart").addEventListener("input", (e) => { etat.vise = e.target.value / 100; reveiller(); }); return v;
}

/* ---------- Rendez-vous : du mardi au samedi, hors jours fermés du salon ---------- */
const paques = (a) => { const b = a % 19, c = Math.floor(a / 100), d = a % 100, h = (19 * b + c - Math.floor(c / 4) - Math.floor((c - Math.floor((c + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (c % 4) + 2 * Math.floor(d / 4) - h - (d % 4)) % 7, m = Math.floor((b + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return new Date(a, Math.floor(n / 31) - 1, (n % 31) + 1); };
function ferme(d) { const p = paques(d.getFullYear()), ecart = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - p) / 864e5); return d.getDay() < 2 || ["0-1", "0-2", "2-1", "4-1", "7-1", "11-25", "11-26"].includes(`${d.getMonth()}-${d.getDate()}`) || ecart === -2 || ecart === 39; }
let listeDu = ""; // la liste suit le calendrier quand la page reste ouverte
function jours() { const d = new Date(), s = $("#d-jour"), choix = s.value; if (listeDu === d.toDateString()) return; listeDu = d.toDateString(); s.replaceChildren(new Option("Choisir un jour", "")); for (let n = 0; n < 12; ) { d.setDate(d.getDate() + 1); if (!ferme(d)) { s.append(new Option(majuscule(dater(jourLong, d)))); n++; } } s.value = choix; if (s.selectedIndex < 0) s.selectedIndex = 0; }
jours(); setInterval(jours, 30000);
const faute = (id, texte) => { const c = $("#" + id); c.toggleAttribute("aria-invalid", !!texte); if (texte) c.setAttribute("aria-invalid", "true"); $(`#${id}-e`).textContent = texte; return texte ? c : null; };
$("#joindre").addEventListener("click", () => { $("#avec").checked = true; $("#d-motif").selectedIndex = 1; });
$("#demande").addEventListener("submit", (e) => {
  e.preventDefault(); const v = (id) => $("#" + id).value.trim(), contact = v("d-contact"), mail = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(contact), tel = /^[+\d][\d\s().’'/-]*$/.test(contact) && contact.replace(/\D/g, "").length >= 9;
  const premier = [faute("d-jour", v("d-jour") ? "" : "Choisissez un jour d’ouverture."), faute("d-nom", v("d-nom").length > 1 ? "" : "Indiquez le nom et le prénom."), faute("d-contact", mail || tel ? "" : "Indiquez un numéro complet ou un courriel valable.")].find(Boolean); if (premier) return premier.focus();
  const r = $("#relu"), lignes = [["Rendez-vous", `${v("d-jour")}, ${v("d-heure")}`], ["Motif", v("d-motif")], ...($("#avec").checked ? [["Montre", $("#fiche").textContent]] : []), ["Nom", v("d-nom")], ["Contact", contact]], dl = document.createElement("dl");
  for (const [a, b] of lignes) { const t = document.createElement("dt"), d = document.createElement("dd"); t.textContent = a; d.textContent = b; dl.append(t, d); }
  const h = document.createElement("h3"), p = document.createElement("p"), b = document.createElement("button"); h.textContent = "Votre demande, relue"; p.textContent = "Démonstration : rien n’est envoyé."; b.type = "button"; b.className = "action"; b.textContent = "Corriger la demande"; b.addEventListener("click", () => { r.hidden = true; $("#demande").hidden = false; $("#d-jour").focus(); });
  r.replaceChildren(h, dl, p, b); $("#demande").hidden = true; r.hidden = false; r.focus();
});

/* ---------- Mise en route ---------- */
boutons(); const duLien = reprendre() && performance.getEntriesByType("navigation")[0]?.type !== "reload"; decrire(); mesurer();
if (duLien) montrerOutil();
if (A) {
  await Promise.all(["500 20px Cormorant", '500 20px "Inter Tight"'].map((f) => document.fonts.load(f, "XIIÉ12").catch(() => 0)));
  await accueil(); requestAnimationFrame(() => setTimeout(() => { monter(); profils(); gestes(); eclate(); reveiller(); }, 60));
  A.gl.canvas.addEventListener("webglcontextlost", repli);
} else repli();
// Sans carte graphique, ou si elle décroche : le dessin SVG prend la place du volume
function repli() {
  if (replie) return; replie = true; volume = false; document.documentElement.classList.remove("volume"); $$(".pause").forEach((b) => { b.hidden = true; });
  $("#montre").hidden = true; $$("[data-cote]").forEach((b) => { b.hidden = true; }); outil.cote = 0; outil.porte = null; monter(); releve();
}
