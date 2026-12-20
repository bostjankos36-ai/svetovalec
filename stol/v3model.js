/* Razbremenilni stol v3 – nataknjeni modul. Enote v modelu: metri; podatki v mm. */
window.buildV3 = function (T, scene) {
  const M = (c, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .55, metalness: .15 }, o));
  const mat = {
    chair: M(0x2a2e33, { roughness: .85 }), chairL: M(0x4a5056, { roughness: .8 }), seat: M(0x55473a, { roughness: .9 }),
    alu: M(0xd4dade, { roughness: .35, metalness: .45 }), aluD: M(0x8f9aa2, { roughness: .4, metalness: .5 }),
    steel: M(0x5d6870, { roughness: .45, metalness: .6 }), ply: M(0xd9b383, { roughness: .8 }), foam: M(0x22272b, { roughness: .95 }),
    rub: M(0x111315, { roughness: .95 }), teal: M(0x1a9aa3, { roughness: .4 }), red: M(0xd2462b, { roughness: .5 }),
    strap: M(0x1d2226, { roughness: .9 }), box: M(0xe9ecee, { roughness: .6 }), slot: M(0x6f7a82, { roughness: .6 }),
  };
  const root = new T.Group(); scene.add(root);
  const G = { chair: new T.Group(), tower: new T.Group(), car: new T.Group(), board: new T.Group() };
  Object.values(G).forEach(g => root.add(g));
  const parts = [], EL = [], PN = [];
  let tagE = false, tagP = false;
  const mm = v => v / 1000;
  function bx(g, x0, x1, y0, y1, z0, z1, m, ex) {
    const o = new T.Mesh(new T.BoxGeometry(mm(x1 - x0), mm(y1 - y0), mm(z1 - z0)), m);
    o.position.set(mm((x0 + x1) / 2), mm((y0 + y1) / 2), mm((z0 + z1) / 2)); g.add(o); reg(o, ex); return o;
  }
  function cy(g, r, x, y0, y1, z, m, ex, axis) {
    const L = Math.abs(y1 - y0), o = new T.Mesh(new T.CylinderGeometry(mm(r), mm(r), mm(L), 24), m);
    if (axis === 'x') { o.rotation.z = Math.PI / 2; o.position.set(mm((y0 + y1) / 2), mm(x), mm(z)); }
    else if (axis === 'z') { o.rotation.x = Math.PI / 2; o.position.set(mm(x), mm(z), mm((y0 + y1) / 2)); }
    else o.position.set(mm(x), mm((y0 + y1) / 2), mm(z));
    g.add(o); reg(o, ex); return o;
  }
  function reg(o, ex) { if (tagE) EL.push(o); if (tagP) PN.push(o); o.castShadow = true; o.receiveShadow = true; o.userData.base = o.position.clone(); o.userData.ex = ex ? new T.Vector3(...ex.map(mm)) : new T.Vector3(); parts.push(o); }

  /* ---------- STOL (obstoječ, ni del modula) ---------- */
  const C = G.chair;
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 + .3, l = new T.Mesh(new T.BoxGeometry(.34, .035, .05), mat.chairL);
    l.position.set(Math.cos(a) * .17, .065, Math.sin(a) * .17); l.rotation.y = -a; C.add(l);
    const w = new T.Mesh(new T.SphereGeometry(.03, 14, 10), mat.rub); w.position.set(Math.cos(a) * .33, .03, Math.sin(a) * .33); C.add(w);
  }
  cy(C, 25, 0, 80, 360, 0, mat.chairL); bx(C, -90, 90, 360, 400, -110, 110, mat.chair);
  bx(C, -250, 250, 400, 480, -250, 250, mat.chair); bx(C, -235, 235, 478, 482, -235, 235, mat.seat);
  bx(C, -250, 250, 500, 1100, -330, -250, mat.chair); bx(C, -40, 40, 380, 520, -300, -260, mat.chairL);
  for (const s of [-1, 1]) { bx(C, s > 0 ? 255 : -305, s > 0 ? 305 : -255, 660, 690, -200, 150, mat.chair); cy(C, 12, s * 280, 480, 660, 100, mat.chairL); cy(C, 12, s * 280, 480, 660, -150, mat.chairL); }

  /* ---------- SEDEŽNI SKLOP (natakne se od spredaj) ---------- */
  const B = G.board;
  bx(B, -210, 210, 488, 506, -230, 150, mat.ply, [0, 0, 140]);                 // 1 sedežna plošča
  bx(B, -200, 200, 506, 524, -220, 140, mat.foam, [0, 120, 140]);              // pena
  for (const s of [-1, 1]) {
    bx(B, s * 125 - (s > 0 ? 0 : 50), s * 125 + (s > 0 ? 50 : 0), 480, 488, -415, -120, mat.alu, [0, -40, 60]);  // 2 jezička
    cy(B, 5, s * 150, 428, 505, -395, mat.red, [0, 160, 0]);                   // 3 zatiča
    const ring = new T.Mesh(new T.TorusGeometry(mm(14), mm(2.2), 8, 20), mat.red); ring.position.set(mm(s * 150), mm(512), mm(-395)); ring.rotation.x = Math.PI / 2; B.add(ring); reg(ring, [0, 160, 0]);
  }

  /* ---------- STOLP (natakne se od zgoraj) ---------- */
  const W = G.tower;
  bx(W, -200, 200, 440, 480, -415, -375, mat.steel, [0, -60, 60]); bx(W, -60, 60, 380, 520, -420, -415, mat.steel, [0, -60, 40]);             // 4 prečka
  bx(W, -20, 20, 380, 1420, -500, -420, mat.alu);                              // 5 stolp 80x40
  for (const s of [-1, 1]) bx(W, s * 20 - (s > 0 ? 0 : .8), s * 20 + (s > 0 ? .8 : 0), 380, 1420, -464, -456, mat.slot);
  bx(W, -4, 4, 380, 1420, -420.8, -420, mat.slot); bx(W, -4, 4, 380, 1420, -500.8, -500, mat.slot);
  for (const s of [-1, 1]) bx(W, s * 40 - 3, s * 40 + 3, 480, 520, -415, -375, mat.steel, [0, -60, 50]);   // rebri
  bx(W, -50, 50, 374, 380, -490, -430, mat.steel, [0, -80, 0]);   // končna plošča
  bx(W, -25, 25, 140, 380, -485, -435, mat.steel, [0, -80, 0]);                // 6a rokav noge
  bx(W, -20, 20, 20, 320, -480, -440, mat.alu, [0, -180, 0]);                  // 6b noga
  cy(W, 40, 0, 0, 20, -460, mat.rub, [0, -200, 0]);                            // gumijasta peta
  cy(W, 5, 250, -35, 35, -460, mat.red, [80, -80, 0], 'x');                    // zatič noge
  bx(W, -7.5, 7.5, 860, 1360, -515, -500, mat.aluD, [0, 0, -50]);              // 7 vodilo MGN15
  bx(W, -25, 25, 725, 755, -575, -500, mat.steel, [0, 0, -120]);               // 12b nosilec aktuatorja
  tagE = true;
  cy(W, 28, 0, 750, 990, -565, mat.box, [0, 0, -160]);                         // 12 aktuator – ohišje
  bx(W, 28, 92, 760, 835, -595, -535, mat.box, [0, 0, -160]);                  // motor
  tagE = false;
  for (const s of [-1, 1]) {
    bx(W, s > 0 ? 20 : -240, s > 0 ? 240 : -20, 1060, 1090, -475, -445, mat.alu, [s * 90, 60, 0]);      // 11 natični nosilec
    bx(W, s > 0 ? 200 : -240, s > 0 ? 240 : -200, 1103, 1109, -475, -225, mat.alu, [s * 90, 150, 0]);   // kavelj – zgornja
    bx(W, s > 0 ? 200 : -240, s > 0 ? 240 : -200, 1060, 1109, -231, -225, mat.alu, [s * 90, 150, 0]);   // kavelj – sprednja ustnica
    bx(W, s > 0 ? 200 : -240, s > 0 ? 240 : -200, 1090, 1109, -475, -469, mat.alu, [s * 90, 150, 0]);
    bx(W, s > 0 ? 202 : -238, s > 0 ? 238 : -202, 1100, 1103, -330, -250, mat.rub, [s * 90, 150, 0]);   // guma
    bx(W, s > 0 ? 20 : -50, s > 0 ? 50 : -20, 1040, 1090, -490, -440, mat.steel, [s * 90, 60, 0]);      // kotnik
  }
  // 15 pas okoli naslona
  bx(W, -258, 258, 790, 815, -246, -242, mat.strap, [0, 0, 80]); bx(W, -258, 258, 790, 815, -508, -504, mat.strap, [0, 0, -80]);
  for (const s of [-1, 1]) bx(W, s > 0 ? 254 : -258, s > 0 ? 258 : -254, 790, 815, -508, -242, mat.strap, [s * 30, 0, 0]);
  bx(W, 60, 110, 785, 820, -515, -506, mat.steel, [0, 0, -80]);
  tagE = true;
  // 13 elektro omarica + baterija + izklop v sili
  bx(W, -80, 80, 480, 640, -580, -505, mat.box, [0, 0, -140]);
  bx(W, 80, 160, 500, 585, -572, -512, mat.red, [80, 0, -140]); bx(W, 80, 160, 585, 600, -572, -512, mat.foam, [80, 0, -140]);
  cy(W, 14, -40, 640, 660, -545, mat.red, [0, 40, -140]); cy(W, 9, -40, 630, 642, -545, mat.foam, [0, 40, -140]);
  bx(W, 20, 60, 560, 590, -582, -580, mat.foam, [0, 0, -140]);
  // 14 ročni upravljalnik + spiralni kabel
  bx(W, 262, 298, 692, 712, 20, 110, mat.foam, [80, 40, 0]); bx(W, 270, 290, 712, 714, 40, 60, mat.teal, [80, 40, 0]); bx(W, 270, 290, 712, 714, 70, 90, mat.teal, [80, 40, 0]);
  const cab = new T.CatmullRomCurve3([[280, 692, 20], [300, 640, -100], [260, 600, -300], [120, 590, -480], [60, 600, -505]].map(p => new T.Vector3(...p.map(mm))));
  const cm = new T.Mesh(new T.TubeGeometry(cab, 40, mm(3), 6), mat.foam); W.add(cm); reg(cm, [40, 20, -60]);
  tagE = false;


  // 18 ročaj, 19 transportni kolesci, 20 ščitnika vodila
  for (const s of [-1, 1]) bx(W, s * 50 - 6, s * 50 + 6, 1420, 1470, -466, -454, mat.aluD, [0, 80, 0]);
  bx(W, -62, 62, 1466, 1484, -469, -451, mat.foam, [0, 80, 0]);
  bx(W, -55, 55, 40, 60, -525, -485, mat.steel, [0, -180, -40]);
  for (const s of [-1, 1]) { cy(W, 30, 50, s * 45 - 12, s * 45 + 12, -530, mat.rub, [0, -180, -40], 'x'); }
  const pc = M(0xbfe3ea, { transparent: true, opacity: .28, roughness: .1, metalness: 0 });
  for (const s of [-1, 1]) bx(W, s > 0 ? 74 : -77, s > 0 ? 77 : -74, 860, 1360, -548, -500, pc, [s * 100, 0, 0]);


  /* ---------- v4: PNEVMATIKA ---------- */
  tagP = true;
  const blue = M(0x2f6fb0, { roughness: .35, metalness: .5 }), green = M(0x2b8a3e, { roughness: .5 }), hose = M(0x3a7bd5, { roughness: .6 });
  bx(W, -32, 32, 680, 930, -597, -533, blue, [0, 0, -160]);                    // 22 cilinder Ø50 ISO 15552
  bx(W, -36, 36, 676, 690, -601, -529, mat.aluD, [0, 0, -160]); bx(W, -36, 36, 920, 934, -601, -529, mat.aluD, [0, 0, -160]);
  cy(W, 10, 0, 934, 975, -565, mat.alu, [0, 0, -160]);
  bx(W, -25, 25, 655, 685, -575, -500, mat.steel, [0, 0, -120]);
  cy(W, 75, 140, 40, 400, -560, M(0xd8dde0, { roughness: .4, metalness: .4 }), [140, 0, -100]);   // 23 rezervoar 5 l
  cy(W, 10, 140, 400, 430, -560, mat.red, [140, 0, -100]);
  bx(W, -210, -70, 0, 190, -640, -500, M(0xc0392b, { roughness: .5 }), [-120, 0, -80]);           // 24 kompresor Einhell
  bx(W, -200, -80, 190, 205, -630, -510, mat.foam, [-120, 0, -80]);
  bx(W, -90, 90, 470, 650, -585, -505, mat.box, [0, 0, -140]);                // 25 ventilska plošča
  for (const [x, y] of [[-45, 600], [45, 600]]) { const g = new T.Mesh(new T.CylinderGeometry(mm(22), mm(22), mm(10), 24), mat.foam); g.rotation.x = Math.PI / 2; g.position.set(mm(x), mm(y), mm(-590)); W.add(g); reg(g, [0, 0, -140]); }
  cy(W, 14, 0, 640, 660, -545, mat.red, [0, 40, -140]);
  bx(W, 262, 298, 692, 718, 20, 110, green, [80, 40, 0]); cy(W, 5, 280, 718, 770, 65, mat.red, [80, 40, 0]);   // 26 ročni ventil
  const h1 = new T.CatmullRomCurve3([[280, 692, 30], [300, 600, -150], [200, 560, -420], [60, 560, -510]].map(p => new T.Vector3(...p.map(mm))));
  const h2 = new T.CatmullRomCurve3([[-140, 205, -560], [-100, 350, -600], [0, 470, -590]].map(p => new T.Vector3(...p.map(mm))));
  const h3 = new T.CatmullRomCurve3([[20, 650, -560], [30, 700, -610], [32, 760, -600]].map(p => new T.Vector3(...p.map(mm))));
  for (const c of [h1, h2, h3]) { const t = new T.Mesh(new T.TubeGeometry(c, 30, mm(4), 6), hose); W.add(t); reg(t, [0, 0, -100]); }
  tagP = false;

  /* ---------- VOZIČEK (premično) ---------- */
  const K = G.car;
  for (const yc of [1035, 1125]) bx(K, -17, 17, yc - 29, yc + 29, -528, -503, mat.steel, [0, 0, -80]);     // 8 vozička MGN15H
  bx(K, -70, 70, 1010, 1150, -538, -528, mat.alu, [0, 0, -120]);               // 9 nosilna plošča vozička
  for (const s of [-1, 1]) bx(K, s > 0 ? 35 : -65, s > 0 ? 65 : -35, 1150, 1180, -545, -245, mat.alu, [s * 40, 120, 0]);  // 10 vilice
  bx(K, -190, 190, 1150, 1180, -275, -245, mat.teal, [0, 160, 80]);           // jarem
  bx(K, -12, 12, 1050, 1078, -560, -538, mat.steel, [0, 0, -140]);             // ušesce
  cy(K, 16, 0, 975, 1060, -565, mat.alu, [0, 0, -160]);                        // batnica
  for (const s of [-1, 1]) {                                                    // 16 naramni pas
    cy(K, 6, s * 170, 1120, 1150, -260, mat.steel, [0, 160, 80]);
    bx(K, s * 170 - 19, s * 170 + 19, 960, 1120, -262, -258, mat.strap, [0, 160, 80]);
    const pad = new T.Mesh(new T.CylinderGeometry(mm(28), mm(28), mm(110), 16), mat.foam); pad.rotation.x = Math.PI / 2; pad.position.set(mm(s * 160), mm(950), mm(-200)); K.add(pad); reg(pad, [0, 160, 80]);
  }

  const st = { lift: 0, ex: 0, mount: 1, v: 3 };
  function apply() {
    const a = Math.min(Math.max(st.mount * 2, 0), 1), b = Math.min(Math.max(st.mount * 2 - 1, 0), 1);
    const ease = t => t * t * (3 - 2 * t);
    G.tower.position.set(0, .45 * (1 - ease(a)), -.15 * (1 - ease(a)));
    G.car.position.copy(G.tower.position); G.car.position.y += mm(st.lift);
    G.board.position.set(0, .05 * (1 - ease(b)), .55 * (1 - ease(b)));
    for (const p of parts) p.position.copy(p.userData.base).addScaledVector(p.userData.ex, st.ex);
    for (const p of EL) p.visible = st.v !== 4;
    for (const p of PN) p.visible = st.v === 4;
  }
  apply();
  const anchors = [
    [1, 'board', [0, 524, 60], [0, 120, 140]], [2, 'board', [-150, 488, -300], [0, -40, 60]], [3, 'board', [150, 512, -395], [0, 160, 0]], [4, 'tower', [-180, 460, -375], [0, -60, 60]],
    [5, 'tower', [20, 700, -440], [0, 0, 0]], [6, 'tower', [20, 200, -460], [0, -180, 0]], [7, 'tower', [0, 1330, -515], [0, 0, -50]], [8, 'car', [17, 1035, -515], [0, 0, -80]],
    [9, 'car', [60, 1080, -538], [0, 0, -120]], [10, 'car', [190, 1165, -260], [0, 160, 80]], [11, 'tower', [-220, 1106, -300], [-90, 150, 0]], [12, 'tower', [0, 880, -593], [0, 0, -160]],
    [13, 'tower', [-60, 560, -580], [0, 0, -140]], [14, 'tower', [280, 712, 80], [80, 40, 0]], [15, 'tower', [258, 802, -380], [30, 0, 0]], [16, 'car', [-160, 960, -230], [0, 160, 80]],
    [18, 'tower', [40, 1484, -460], [0, 80, 0]], [19, 'tower', [57, 50, -530], [0, -180, -40]], [20, 'tower', [77, 1300, -524], [100, 0, 0]]
  ];
  return {
    root, G, parts,
    set(o) { Object.assign(st, o); apply(); },
    anchorWorld(i) { const [n, g, p, e] = anchors[i]; const v = new T.Vector3(...p.map(mm)).addScaledVector(new T.Vector3(...e.map(mm)), st.ex); G[g].updateMatrixWorld(true); return G[g].localToWorld(v); },
    anchors,
  };
};
