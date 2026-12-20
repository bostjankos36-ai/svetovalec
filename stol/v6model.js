/* Model je zrcaljen (x → −x): aktuator in ohišje sta na levi strani sedečega, stikalo na levem naslonu za roko.
   Razbremenilni stol v6 – izpopolnjena 0.2: aktuator levo za palico, zamenljiva baterija Einhell, stikalo na naslonu za roko. Enote: mm → m */
window.buildV6 = function (T, scene) {
  const M = (c, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .5, metalness: .2 }, o));
  const cf = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d');
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const a = (x + y) % 4 < 2; g.fillStyle = a ? '#2a2d31' : '#15171a'; g.fillRect(x * 8, y * 8, 8, 8); }
    const t = new T.CanvasTexture(cv); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(6, 6); return t; })();
  const HS = {
    les: M(0xc89f6a, { roughness: .8, metalness: 0 }),
    karbon: M(0xffffff, { map: cf, roughness: .3, metalness: .35 }),
    tisk: M(0x4f8f8a, { roughness: .65, metalness: 0 }),
    alu: M(0xc9d0d4, { roughness: .35, metalness: .6 })
  };
  for (const k in HS) { HS[k].transparent = true; }
  const m = {
    chair: M(0x2a2e33, { roughness: .85 }), steel: M(0x8a939a, { roughness: .35, metalness: .7 }), alu: M(0xd4dade, { roughness: .35, metalness: .5 }),
    ptfe: M(0xf2f2ee, { roughness: .6 }), cush: M(0x1f2326, { roughness: .95 }), act: M(0xb9c0c5, { roughness: .4, metalness: .6 }),
    red: M(0xd2462b), black: M(0x111315, { roughness: .9 }), teal: M(0x1a9aa3, { roughness: .4 }), green: M(0x2f8f4e)
  };
  const k = v => v / 1000, root = new T.Group(); scene.add(root);
  const F = new T.Group(), C = new T.Group(), B = new T.Group(); root.add(F, C, B);
  function bx(g, x0, x1, y0, y1, z0, z1, mt) { [x0, x1] = [-x1, -x0]; const o = new T.Mesh(new T.BoxGeometry(k(x1 - x0), k(y1 - y0), k(z1 - z0)), mt); o.position.set(k((x0 + x1) / 2), k((y0 + y1) / 2), k((z0 + z1) / 2)); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
  function cy(g, r, x, y0, y1, z, mt) { x = -x; const o = new T.Mesh(new T.CylinderGeometry(k(r), k(r), k(y1 - y0), 28), mt); o.position.set(k(x), k((y0 + y1) / 2), k(z)); o.castShadow = true; g.add(o); return o; }
  const tube = (g, pts, r, mt) => g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(-k(p[0]), k(p[1]), k(p[2])))), 60, k(r), 8), mt));
  // stol: naslon, sedež, levi naslon za roko
  bx(F, -250, 250, -420, -20, -190, -80, m.chair);
  bx(F, -250, 250, -520, -470, -190, 300, m.chair);
  bx(F, -285, -265, -560, -455, -10, 10, m.black);
  bx(F, -305, -245, -455, -430, -150, 150, m.black);
  // stikalo na naslonu za roko + gobica
  bx(F, -297, -253, -430, -404, 85, 145, m.black);
  bx(F, -285, -265, -404, -398, 115, 140, m.teal);
  cy(F, 9, -275, -404, -396, 100, m.red);
  // vodilni puši PTFE na vrhu naslona
  bx(F, -120, 120, -24, -18, -160, -110, m.alu);
  for (const s of [-1, 1]) cy(F, 14, s * 90, -18, 62, -135, m.ptfe);
  // aktuator levo, za levo palico
  const AX = -90, AZ = -215;
  cy(F, 16, AX, -225, 40, AZ, m.act);
  bx(F, AX - 30, AX - 14, -120, -40, AZ - 14, AZ + 14, m.act);                 // motor ob strani
  bx(F, AX - 12, AX + 12, -240, -215, AZ - 8, AZ + 8, m.steel);               // spodnje uho
  bx(F, AX - 25, AX + 25, -245, -210, -200, -190, m.steel);                   // spodnji nosilec na naslon
  const rod = cy(F, 6, AX, 40, 80, AZ, m.steel);
  // gibljivi del: palici, prečka, objemki, zgornje uho, vzglavnik
  for (const s of [-1, 1]) { cy(C, 7, s * 90, -200, 120, -135, m.steel); bx(C, s * 90 - 16, s * 90 + 16, 68, 92, -152, -118, m.alu); }
  bx(C, -130, 120, 70, 90, -168, -148, m.alu);
  bx(C, AX - 12, AX + 12, 72, 88, AZ - 8, -168, m.steel);
  bx(C, -150, 150, 100, 300, -130, -40, m.cush); bx(C, -150, 150, 96, 100, -130, -40, m.teal);
  // elektronika in podnožje baterije
  bx(F, -70, -30, -150, -110, -232, -205, m.teal);
  bx(F, -20, 70, -210, -192, -258, -196, m.black);
  // zamenljiva baterija Einhell PXC
  bx(B, -15, 65, -300, -210, -255, -199, m.red); bx(B, -15, 65, -310, -300, -255, -199, m.black);
  // kabel do stikala
  tube(F, [[-120, -330, -230], [-200, -420, -190], [-262, -445, -120], [-275, -440, 40], [-275, -430, 110]], 3, m.black);
  // ohišje: aktuator + elektronika + baterija (odprto spodaj za baterijo)
  const H = new T.Group(); F.add(H);
  const walls = [[-135, 95, -370, 45, -268, -265], [-138, -135, -370, 45, -268, -190], [95, 98, -370, 45, -268, -190], [-138, 98, 45, 48, -268, -190], [-138, -25, -373, -370, -268, -190], [75, 98, -373, -370, -268, -190]];
  const shell = walls.map(w => bx(H, ...w, HS.les));
  const st = { lift: 0, mat: 'les', open: false, bat: 0 };
  function apply() {
    C.position.y = k(st.lift);
    rod.scale.y = (40 + st.lift) / 40; rod.position.y = k(40 + (40 + st.lift) / 2);
    B.position.y = k(-st.bat);
    for (const s of shell) { s.material = HS[st.mat]; }
    for (const x in HS) { HS[x].opacity = st.open ? .22 : 1; HS[x].depthWrite = !st.open; }
  }
  apply();
  return { set(o) { Object.assign(st, o); apply(); }, root, F, C };
};
