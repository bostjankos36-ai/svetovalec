/* Razbremenilni stol v7 – vzglavnik na avtomobilskem pomiku stekla. Enote: mm → m */
window.buildV7 = function (T, scene) {
  const M = (c, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .5, metalness: .2 }, o));
  const m = {
    chair: M(0x2a2e33, { roughness: .85 }), alu: M(0xd4dade, { roughness: .35, metalness: .5 }), steel: M(0x6b757d, { roughness: .4, metalness: .6 }),
    rail: M(0x8a939a, { roughness: .35, metalness: .7 }), cush: M(0x1f2326, { roughness: .95 }), teal: M(0x1a9aa3, { roughness: .4 }),
    red: M(0xd2462b), motor: M(0x2b2f33, { roughness: .6 }), drum: M(0x1d1f22, { roughness: .7 }), black: M(0x111315, { roughness: .9 }),
    green: M(0x2f8f4e), sleeve: M(0x4a5560, { roughness: 1, transparent: true, opacity: .35, depthWrite: false })
  };
  const k = v => v / 1000, root = new T.Group(); scene.add(root);
  const F = new T.Group(), C = new T.Group(); root.add(F, C);
  function bx(g, x0, x1, y0, y1, z0, z1, mt) { const o = new T.Mesh(new T.BoxGeometry(k(x1 - x0), k(y1 - y0), k(z1 - z0)), mt); o.position.set(k((x0 + x1) / 2), k((y0 + y1) / 2), k((z0 + z1) / 2)); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
  function cyl(g, r, len, pos, rot, mt) { const o = new T.Mesh(new T.CylinderGeometry(k(r), k(r), k(len), 28), mt); o.position.set(...pos.map(k)); if (rot) o.rotation.set(...rot); o.castShadow = true; g.add(o); return o; }
  const tube = (g, pts, r, mt) => g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p.map(k)))), 40, k(r), 8), mt));
  // stol: naslon in palici vzglavnika
  bx(F, -250, 250, -420, -20, -190, -80, m.chair);
  for (const s of [-1, 1]) cyl(F, 7, 100, [s * 90, 30, -135], null, m.steel);
  // nosilna plošča z 2+2 U-objemkama
  bx(F, -115, 115, -10, 80, -125, -122, m.alu);
  for (const s of [-1, 1]) for (const y of [10, 60]) { bx(F, s * 90 - 11, s * 90 + 11, y - 4, y + 4, -147, -144, m.steel); for (const d of [-1, 1]) cyl(F, 2.5, 25, [s * 90 + d * 10, y, -134], [Math.PI / 2, 0, 0], m.steel); }
  // vodilo pomika stekla
  bx(F, -12, 12, -10, 290, -122, -112, m.rail); bx(F, -14, -12, -10, 290, -122, -106, m.rail); bx(F, 12, 14, -10, 290, -122, -106, m.rail);
  for (const y of [-6, 286]) cyl(F, 9, 8, [0, y, -110], [Math.PI / 2, 0, 0], m.black);
  for (const y of [34, 286]) bx(F, 15, 35, y - 6, y + 6, -122, -108, m.green);       // končni stikali
  // boben z motorjem (motor gleda nazaj nad naslonom)
  cyl(F, 40, 22, [60, 40, -111], [Math.PI / 2, 0, 0], m.drum);
  cyl(F, 19, 95, [60, 40, -170], [Math.PI / 2, 0, 0], m.motor); bx(F, 40, 80, 20, 60, -128, -122, m.drum);
  tube(F, [[30, 60, -108], [18, 150, -106], [0, 280, -108]], 3, m.black);
  tube(F, [[30, 25, -108], [15, 5, -108], [0, -5, -110]], 3, m.black);
  // Einhell PXC + pretvornik na hrbtu
  bx(F, -110, -10, 18, 106, -205, -160, m.red); bx(F, -110, -10, 106, 116, -205, -160, m.black);
  bx(F, -105, -30, -12, 12, -160, -128, m.teal);
  // stikalo na kablu
  bx(F, 185, 225, -180, -90, 20, 50, m.black); bx(F, 195, 215, -128, -112, 50, 56, m.steel);
  tube(F, [[-30, 0, -140], [80, -30, -100], [170, -40, -20], [205, -70, 20], [205, -90, 35]], 3, m.black);
  // voziček (sponka stekla) in blazina
  bx(C, -20, 20, 40, 80, -112, -95, m.steel);
  bx(C, -150, 150, 0, 280, -95, -91, m.alu);
  bx(C, -150, 150, 0, 280, -91, -31, m.cush); bx(C, -150, 150, -6, 0, -95, -31, m.teal);
  // prevleka (tekstilna nogavica)
  const slv = bx(F, -125, 125, -15, 125, -230, -100, m.sleeve);
  const st = { lift: 0, sleeve: false };
  function apply() { C.position.y = k(st.lift); slv.visible = st.sleeve; }
  apply();
  return { set(o) { Object.assign(st, o); apply(); }, root, F, C };
};
