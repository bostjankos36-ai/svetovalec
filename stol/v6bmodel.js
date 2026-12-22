/* Razbremenilni stol v6 revizija B: lastno vodilo Ø16 za naslonom, aktuator levo, baterija Einhell, stikalo na levem naslonu za roko.
   Mere v mm: x levo(-)/desno(+) gledano od zadaj, y nad vrhom naslona, z nazaj od hrbtne ploskve naslona. Privzete mere: hod 200, naslon 110. */
window.buildV6B = function (T, scene) {
  const M = (c, r = .5, m = .2) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const m = { stol: M(0x2a2e33, .85), jeklo: M(0x9aa2a8, .3, .7), alu: M(0xd4dade, .35, .5), pom: M(0xf2f2ee, .6, 0), blazina: M(0x1f2326, .95), akt: M(0xb9c0c5, .4, .6), rdeca: M(0xd2462b), crna: M(0x15181b, .9), modra: M(0x1240c8, .5), les: M(0xc89f6a, .8, 0) };
  m.les.transparent = true;
  const k = v => v / 1000, root = new T.Group(), F = new T.Group(), C = new T.Group(), B = new T.Group(), H = new T.Group();
  root.add(F, C, B, H); scene.add(root);
  const add = (g, geo, mt, x, y, z) => { const o = new T.Mesh(geo, mt); o.position.set(-k(x), k(y), -k(z)); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const bx = (g, x0, x1, y0, y1, z0, z1, mt) => add(g, new T.BoxGeometry(k(x1 - x0), k(y1 - y0), k(z1 - z0)), mt, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const cy = (g, r, x, y0, y1, z, mt) => add(g, new T.CylinderGeometry(k(r), k(r), k(y1 - y0), 28), mt, x, (y0 + y1) / 2, z);
  // stol
  bx(F, -240, 240, -560, 0, -110, 0, m.stol); bx(F, -240, 240, -650, -590, -500, 0, m.stol);
  bx(F, -300, -245, -440, -415, -400, -90, m.crna); bx(F, -285, -262, -620, -440, -240, -215, m.crna);
  bx(F, -297, -252, -415, -392, -390, -330, m.crna); bx(F, -286, -264, -392, -384, -385, -362, m.modra); cy(F, 10, -275, -392, -378, -346, m.rdeca);
  // mirujoči del
  bx(F, -120, 120, -350, -20, 0, 5, m.alu);
  for (const y of [-60, -180]) bx(F, -82, 118, y, y + 40, 5, 45, m.pom);
  cy(F, 19, -105, -255, -24, 28, m.akt); cy(F, 20, -153, -275, -162, 28, m.akt); bx(F, -173, -86, -290, -255, 8, 48, m.akt);
  bx(F, -115, -95, -308, -290, 19, 37, m.jeklo); bx(F, -125, -85, -325, -300, 5, 18, m.jeklo);
  bx(F, -40, 40, -138, -62, 5, 30, m.modra); bx(F, -42, 42, -342, -320, 5, 75, m.crna);
  bx(B, -40, 40, -442, -342, 8, 78, m.rdeca); bx(B, -40, 40, -454, -442, 8, 78, m.crna);
  const bat = cy(F, 10, -105, -24, 5, 28, m.jeklo);
  const pts = [[-60, -345, 30], [-150, -400, 40], [-235, -470, 20], [-275, -450, -120], [-275, -430, -300]].map(p => new T.Vector3(-k(p[0]), k(p[1]), -k(p[2])));
  F.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, k(3), 8), m.crna));
  // gibljivi del
  for (const x of [-70, 70]) { cy(C, 8, x, -392, 33, 28, m.jeklo); cy(C, 18, x, 15, 25, 28, m.alu); cy(C, 6, x, 20, 90, -55, m.jeklo); cy(C, 16, x, 33, 42, -55, m.alu); }
  bx(C, -125, 125, 25, 33, -80, 50, m.alu); bx(C, -118, -92, -4, 25, 18, 38, m.alu);
  bx(C, -150, 150, 63, 253, -145, -55, m.blazina);
  // ohišje
  for (const w of [[-179, 100, -410, -15, 90, 96], [-179, -173, -410, -15, 2, 90], [94, 100, -410, -15, 2, 90]]) bx(H, ...w, m.les);
  return { set(o) {
    C.position.y = k(o.lift); bat.scale.y = (29 + o.lift) / 29; bat.position.y = k(-24 + (29 + o.lift) / 2);
    B.position.y = k(-o.bat); m.les.opacity = o.odprto ? .18 : 1; m.les.depthWrite = !o.odprto;
  } };
};
