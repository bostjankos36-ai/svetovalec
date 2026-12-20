/* Razbremenilni stol v5 – dvižni vzglavnik, ves mehanizem v ohišju. Enote: mm → m */
window.buildV5 = function (T, scene) {
  const M = (c, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .5, metalness: .2 }, o));
  const m = {
    chair: M(0x2a2e33, { roughness: .85 }), alu: M(0xd4dade, { roughness: .35, metalness: .5 }), steel: M(0x6b757d, { roughness: .4, metalness: .6 }),
    shell: M(0x3a4048, { roughness: .6, transparent: true, opacity: 1 }), cush: M(0x1f2326, { roughness: .95 }), teal: M(0x1a9aa3, { roughness: .4 }),
    red: M(0xd2462b), brass: M(0xc9a227, { roughness: .35, metalness: .7 }), motor: M(0xe9ecee, { roughness: .5 }), blue: M(0x2f6fb0, { roughness: .35, metalness: .4 }),
    black: M(0x111315, { roughness: .9 }), cable: M(0xd9d9d9, { roughness: .8 })
  };
  const k = v => v / 1000, root = new T.Group(); scene.add(root);
  const F = new T.Group(), C = new T.Group(), E = new T.Group(), P = new T.Group(); root.add(F, C, E, P);
  const shells = [];
  function bx(g, x0, x1, y0, y1, z0, z1, mt) { const o = new T.Mesh(new T.BoxGeometry(k(x1 - x0), k(y1 - y0), k(z1 - z0)), mt); o.position.set(k((x0 + x1) / 2), k((y0 + y1) / 2), k((z0 + z1) / 2)); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
  function cy(g, r, x, y0, y1, z, mt, ax) { const o = new T.Mesh(new T.CylinderGeometry(k(r), k(r), k(Math.abs(y1 - y0)), 24), mt); if (ax === 'x') { o.rotation.z = Math.PI / 2; o.position.set(k((y0 + y1) / 2), k(x), k(z)); } else o.position.set(k(x), k((y0 + y1) / 2), k(z)); o.castShadow = true; g.add(o); return o; }
  // naslon stola (zgornji del) in obstoječi palici vzglavnika
  bx(F, -250, 250, -420, -20, -170, -90, m.chair);
  for (const s of [-1, 1]) cy(F, 7, s * 90, -60, -6, -45, m.steel);
  // ohišje (fiksno): 280 × 340 × 90, prozorno v prerezu
  const sh = [[-140, 140, 0, 340, -90, -86], [-140, 140, 0, 4, -90, 0], [-140, 140, 336, 340, -90, 0], [-140, -136, 0, 340, -90, 0], [136, 140, 0, 340, -90, 0]];
  for (const b of sh) shells.push(bx(F, ...b, m.shell));
  for (const [a, b] of [[-140, -68], [-52, 52], [68, 140]]) shells.push(bx(F, a, b, 0, 340, -4, 0, m.shell));
  shells.push(bx(F, -68, -52, 0, 70, -4, 0, m.shell)); shells.push(bx(F, 52, 68, 0, 70, -4, 0, m.shell));
  for (const s of [-1, 1]) { bx(F, s * 90 - 16, s * 90 + 16, -30, 0, -61, -29, m.alu); cy(F, 6, s * 100, 5, 335, -45, m.steel); bx(F, s * 100 - 15, s * 100 + 15, 4, 24, -60, -30, m.alu); bx(F, s * 100 - 15, s * 100 + 15, 316, 336, -60, -30, m.alu); }   // objemki palic, vodili Ø12
  // ELEKTRO: motor JGY-370 + vreteno T8x8 + ležaja
  bx(E, -23, 23, 8, 40, -68, -22, m.motor); cy(E, 15, 40, 23, 100, -45, m.motor, 'x');
  cy(E, 4, 0, 65, 335, -45, m.steel); bx(E, -14, 14, 58, 66, -59, -31, m.alu); bx(E, -14, 14, 328, 336, -59, -31, m.alu);
  cy(E, 7, 0, 42, 62, -45, m.alu);
  bx(E, -60, 60, 20, 100, -150, -90, m.red); bx(E, -60, 60, 100, 112, -150, -90, m.black);           // Einhell PXC na hrbtu
  // PNEVMATIKA: cilinder Ø25×100 + škripec 2:1 + ventila + rezervoar
  cy(P, 15, 0, 8, 196, -45, m.blue); const rod = cy(P, 5, 0, 196, 218, -45, m.steel);
  const sheave = new T.Mesh(new T.TorusGeometry(k(14), k(3), 8, 20), m.alu); sheave.position.set(0, k(218), k(-45)); P.add(sheave);
  bx(P, -50, 50, 20, 60, -150, -90, m.blue); cy(P, 30, 0, 62, 112, -120, m.cable);                  // ventilski blok, rezervoar 0,5 l
  const cab1 = bx(P, 12, 14, 24, 218, -46, -44, m.cable), cab2 = bx(P, -14, -12, 75, 218, -46, -44, m.cable);
  // VOZIČEK (premičen): plošča + 4 puše LM12UU + matica + roki + blazina
  bx(C, -115, 115, 75, 125, -62, -50, m.alu);
  for (const s of [-1, 1]) for (const yy of [75, 100]) cy(C, 10.5, s * 100, yy, yy + 25, -45, m.steel);
  const nut = bx(C, -12, 12, 85, 115, -58, -32, m.brass);
  for (const s of [-1, 1]) bx(C, s * 60 - 7, s * 60 + 7, 90, 110, -50, 10, m.alu);
  bx(C, -150, 150, 40, 260, 10, 18, m.alu); bx(C, -150, 150, 40, 260, 18, 78, m.cush);
  bx(C, -150, 150, 34, 40, 10, 78, m.teal);
  // ročni upravljalnik na spiralnem kablu
  bx(F, 190, 230, -180, -40, 30, 70, m.black); bx(F, 198, 222, -70, -60, 70, 72, m.teal); bx(F, 198, 222, -100, -90, 70, 72, m.teal); bx(F, 202, 218, -150, -135, 70, 74, m.red);
  const cc = new T.CatmullRomCurve3([[140, 200, -60], [200, 150, -40], [230, 60, 0], [215, -20, 30], [210, -40, 50]].map(p => new T.Vector3(...p.map(k))));
  F.add(new T.Mesh(new T.TubeGeometry(cc, 40, k(3), 6), m.black));
  const st = { lift: 0, mode: 'e', cut: true };
  function apply() {
    C.position.y = k(st.lift);
    E.visible = st.mode === 'e'; P.visible = st.mode === 'p'; nut.visible = st.mode === 'e';
    rod.scale.y = 1 + st.lift / 2 / 22; rod.position.y = k(196 + (22 + st.lift / 2) / 2); sheave.position.y = k(218 + st.lift / 2);
    cab1.scale.y = (194 + st.lift / 2) / 194; cab1.position.y = k(24 + (194 + st.lift / 2) / 2);
    cab2.scale.y = (143 - st.lift / 2) / 143; cab2.position.y = k(75 + st.lift + (143 - st.lift / 2) / 2);
    for (const s of shells) { s.material.opacity = st.cut ? .18 : 1; s.material.depthWrite = !st.cut; }
  }
  apply();
  return { set(o) { Object.assign(st, o); apply(); }, root, F, C };
};
