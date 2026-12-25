# template-horlogerie

Site de démonstration : Atelier Éclipse, manufacture horlogère fictive de La Chaux-de-Fonds. Réalisé par Wahl BI Consulting, https://wahl-bi-consulting.ch

- Site statique, sans bibliothèque ni étape de construction. Adresse prévue : `horlogerie.wahl-bi-consulting.ch`.
- `geometrie.js` : fabrique les volumes (pièces tournées, plaques découpées, roues dentées, aiguilles).
- `rendu.js` : rendu WebGL2 (métal, émail, cuir, ombres) et mode « burin » des gravures.
- `montres.js` : les trois montres, leur cadran imprimé et le calibre, avec les vrais rapports du rouage.
- `poignet.js` : la montre portée, d'après le tour de poignet, et le réglage du bracelet. `fiche.js` : la fiche A4 à l'échelle 1, composée au moment d'imprimer.
- `secours.js` : la montre choisie au trait, à l'échelle, quand la carte graphique ne suit pas.
- `gestes.js` : les trois gravures. `ciel.js` : phase de la lune.
- `app.js` : heure exacte, composition, chronographe, calibre éclaté, demande de rendez-vous (rien n'est envoyé). La composition tient dans l'ancre de l'adresse (`#montre=…`), relue et vérifiée à l'ouverture.
- Sans WebGL ou sans JavaScript, un dessin SVG et les textes prennent le relais.
