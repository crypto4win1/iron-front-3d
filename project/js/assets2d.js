/* ===== assets2d.js - 2.5D sprite renderer for Iron Front =====
   Replaces the old models.pak / GLB pipeline. Every visible asset is a painted
   2D cutout: characters, vehicles, trees, rocks, mountains, signs, buildings,
   loot, gear and weapons.
   - dynamic sprites: three.js Sprite (always camera facing)
   - static scenery: one instanced billboard draw call per (category, 500m cell)
     with an atlas strip + custom vertex shader
   - ground patches: flat alpha-tested decals
   window.AST is kept as an inert stub so old code paths degrade safely. */
(function () {
  var S2D = window.S2D = {
    ok: false, ready: false, man: null, q: 2, far: 720,
    tex: {}, asp: {}, atlas: {}, instQ: {}, instMeshes: [], chars: [],
    tintC: new THREE.Color(1, 1, 1), fogC: new THREE.Color(0.62, 0.72, 0.86), fogD: 0.0016,
    seq: 0, CELL: 500
  };
  /* inert compatibility stub: every legacy `if (AST.ok)` branch is skipped */
  window.AST = {
    ok: false, ready: false, q: 2, failed: 1, idx: null,
    load: function () { return Promise.resolve(this); },
    setQuality: function () {}, has: function () { return false; },
    info: function () { return null; }, mesh: function () { return null; },
    geo: function () { return null; }, prop: function () { return null; },
    weapon: function () { return null; }, human: function () { return null; },
    attachWeapon: function () { return null; }, inst: function () { return false; },
    instFlush: function () {}, hideAt: function () {}
  };

  var ALL = [];
  function range(p, n) { var a = []; for (var i = 1; i <= n; i++) a.push(p + (i < 10 ? '0' + i : i)); return a; }
  ALL = range('male_characters_', 10).concat(range('female_characters_', 10), range('human_soldier_bots_', 10));

  S2D.load = function (url) {
    if (S2D.ready) return Promise.resolve(S2D);
    S2D.ready = true;
    return fetch(url || 'sprites.json', { cache: 'force-cache' })
      .then(function (r) { if (!r.ok) throw new Error('sprites.json ' + r.status); return r.json(); })
      .then(function (j) { S2D.man = j; S2D.ok = true; return S2D; });
  };
  S2D.setQuality = function (q) { S2D.q = q; };

  function loader() { return S2D._tl || (S2D._tl = new THREE.TextureLoader()); }
  function tune(t) {
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    t.anisotropy = 2;
    return t;
  }
  S2D.dynTex = function (name) {
    if (S2D.tex[name]) return S2D.tex[name];
    var e = S2D.man && S2D.man.dyn[name];
    if (!e) return null;
    var t = tune(loader().load(e.f));
    S2D.tex[name] = t;
    return t;
  };
  S2D.asp = function (name) {
    if (S2D.asp[name]) return S2D.asp[name];
    var e = S2D.man && S2D.man.dyn[name];
    if (e) return (S2D.asp[name] = e.a || 1);
    var cats = S2D.man ? S2D.man.atlas : {}, k;
    for (k in cats) {
      var it = cats[k].items[name];
      if (it) { var cols = Object.keys(cats[k].items).length; return (S2D.asp[name] = it[2] * cols / it[3]); }
    }
    return 1;
  };
  S2D.atlasTex = function (cat) {
    if (S2D.atlas[cat]) return S2D.atlas[cat];
    var e = S2D.man && S2D.man.atlas[cat];
    if (!e) return null;
    var t = tune(loader().load(e.f));
    S2D.atlas[cat] = t;
    return t;
  };

  /* ---------- dynamic sprite ---------- */
  S2D.sprite = function (name, h, opt) {
    opt = opt || {};
    var t = S2D.dynTex(name);
    if (!t) return null;
    var m = new THREE.SpriteMaterial({
      map: t, transparent: false, alphaTest: 0.42, depthWrite: true,
      depthTest: opt.depthTest === false ? false : true,
      fog: false, color: opt.color === undefined ? 0xffffff : opt.color,
      rotation: opt.rot || 0
    });
    var s = new THREE.Sprite(m);
    var a = S2D.asp(name);
    s.scale.set(h * a, h, 1);
    s.userData.a2 = { n: name, h: h, a: a };
    if (opt.depthTest === false) s.renderOrder = 900;
    return s;
  };
  /* sprite standing on the ground, feet at y */
  S2D.gsprite = function (name, h, x, y, z) {
    var s = S2D.sprite(name, h);
    if (!s) return null;
    s.position.set(x || 0, (y || 0) + h / 2, z || 0);
    return s;
  };
  S2D.pickDyn = function (cat, pref) {
    var r = pref || {};
    var a = r[cat] || (r[cat] = Object.keys(S2D.man.dyn).filter(function (n) { return n.indexOf(cat) === 0; }));
    return a.length ? a[(Math.random() * a.length) | 0] : null;
  };

  /* ---------- flat ground decal ---------- */
  S2D.decal = function (name, x, z, size, yaw) {
    var t = S2D.dynTex(name);
    if (!t) return null;
    var m = new THREE.MeshBasicMaterial({
      map: t, transparent: false, alphaTest: 0.32, depthWrite: false,
      side: THREE.DoubleSide, fog: true, polygonOffset: true, polygonOffsetFactor: -2
    });
    var g = new THREE.PlaneGeometry(1, 1);
    var o = new THREE.Mesh(g, m);
    o.scale.set(size, size * (1 / S2D.asp(name)), 1);
    o.rotation.set(-Math.PI / 2, 0, yaw || 0);
    o.position.set(x, 0.035, z);
    o.userData.nochunk = 1;
    o.userData.dyn = 1;
    return o;
  };

  /* ---------- instanced billboards ---------- */
  var VS = [
    'attribute vec3 iPos;attribute vec2 iSize;attribute float iRot;attribute vec4 iUv;',
    'varying vec2 vUv;varying float vD;varying float vY;',
    'void main(){',
    '  vec4 mv=modelViewMatrix*vec4(iPos,1.0);',
    '  float c=cos(iRot),s=sin(iRot);',
    '  vec2 p=position.xy*iSize;',
    '  mv.xy+=vec2(p.x*c-p.y*s,p.x*s+p.y*c);',
    '  vUv=iUv.xy+uv*iUv.zw;vY=uv.y;vD=-mv.z;',
    '  gl_Position=projectionMatrix*mv;',
    '}'
  ].join('\n');
  var FS = [
    'uniform sampler2D uMap;uniform vec3 uTint;uniform vec3 uFog;uniform float uFogD;uniform float uA;',
    'varying vec2 vUv;varying float vD;varying float vY;',
    'void main(){',
    '  vec4 c=texture2D(uMap,vUv);',
    '  if(c.a<uA) discard;',   /* v34: per-category cutout - trees keep their thin leaves (edge colours were dilated in the atlas) */
    '  vec3 col=c.rgb*uTint*mix(0.72,1.06,vY);',
    '  float f=1.0-exp(-uFogD*uFogD*vD*vD);',
    '  gl_FragColor=vec4(mix(col,uFog,clamp(f,0.0,1.0)),1.0);',
    '}'
  ].join('\n');

  S2D.inst = function (cat, name, x, z, h, ground, rot) {
    var e = S2D.man && S2D.man.atlas[cat];
    if (!e) return false;
    if (!name) {
      var ks = Object.keys(e.items);
      name = ks[(Math.random() * ks.length) | 0];
    }
    if (!e.items[name]) return false;
    var cell = Math.floor(x / S2D.CELL) + '_' + Math.floor(z / S2D.CELL);
    var key = cat + '|' + cell;
    (S2D.instQ[key] || (S2D.instQ[key] = [])).push([name, x, (ground || 0) + h / 2, z, h, rot || 0]);
    return true;
  };

  S2D.flush = function (parent) {
    var keys = Object.keys(S2D.instQ);
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i], list = S2D.instQ[key], cat = key.split('|')[0];
      var e = S2D.man.atlas[cat], t = S2D.atlasTex(cat);
      if (!e || !t || !list.length) continue;
      var n = list.length;
      var pos = new Float32Array(n * 3), siz = new Float32Array(n * 2),
        rot = new Float32Array(n), uv = new Float32Array(n * 4);
      for (var k = 0; k < n; k++) {
        var it = list[k], r = e.items[it[0]];
        pos[k * 3] = it[1]; pos[k * 3 + 1] = it[2]; pos[k * 3 + 2] = it[3];
        var cols2 = Object.keys(e.items).length, asp2 = r[2] * cols2 / r[3];
        siz[k * 2] = it[4] * asp2; siz[k * 2 + 1] = it[4];
        rot[k] = it[5];
        uv[k * 4] = r[0]; uv[k * 4 + 1] = 1 - (r[1] + r[3]); uv[k * 4 + 2] = r[2]; uv[k * 4 + 3] = r[3];
      }
      var g = new THREE.InstancedBufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      g.setAttribute('iPos', new THREE.InstancedBufferAttribute(pos, 3));
      g.setAttribute('iSize', new THREE.InstancedBufferAttribute(siz, 2));
      g.setAttribute('iRot', new THREE.InstancedBufferAttribute(rot, 1));
      g.setAttribute('iUv', new THREE.InstancedBufferAttribute(uv, 4));
      g.instanceCount = n;
      g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 20, 0), 4000);
      var m = new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: t }, uTint: { value: S2D.tintC },
          uFog: { value: S2D.fogC }, uFogD: { value: S2D.fogD },
          uA: { value: cat === 'trees' ? 0.30 : 0.42 }
        },
        vertexShader: VS, fragmentShader: FS,
        depthWrite: true, depthTest: true, side: THREE.DoubleSide
      });
      var mesh = new THREE.Mesh(g, m);
      mesh.frustumCulled = false;
      mesh.userData.nochunk = 1;
      mesh.userData.cellKey = key;
      var cx = 0, cz = 0;
      for (var q = 0; q < n; q++) { cx += list[q][1]; cz += list[q][3]; }
      mesh.userData.cx = cx / n; mesh.userData.cz = cz / n;
      parent.add(mesh);
      S2D.instMeshes.push(mesh);
    }
    S2D.instQ = {};
  };

  /* ---------- characters (rigged interface kept for the game's gait code) ---------- */
  S2D.charName = function (sp) {
    var i = (sp && sp.i) || 0;
    if (sp && sp.rob) { var k2 = i % 10 + 1; return 'human_soldier_bots_' + (k2 < 10 ? '0' + k2 : k2); }
    S2D.seq++;
    return ALL[(i * 3 + S2D.seq + (sp && sp.fem ? 7 : 0)) % ALL.length];
  };
  S2D.human = function (sp) {
    var g = new THREE.Group(), rt = new THREE.Group();
    g.add(rt);
    function grp(p) { var o = new THREE.Group(); (p || rt).add(o); return o; }
    var bd = grp(rt), hd = grp(bd), gn = grp(bd);
    var lL = grp(rt), lR = grp(rt), kL = grp(lL), kR = grp(lR);
    var aL = grp(bd), aR = grp(bd);
    var nm = S2D.charName(sp), h = 1.85, a = S2D.asp(nm);
    var s = S2D.sprite(nm, h);
    if (!s) return null;
    s.position.y = h / 2;
    rt.add(s);
    var wn = (sp && sp.rob) ? 'smg_02' : (Math.random() < .5 ? 'm4a1_01' : 'ak47_01');
    var ws = S2D.sprite(wn, .3);
    if (ws) { ws.position.set(.35, 1.02, .22); ws.material.rotation = -.55; rt.add(ws); }
    g.userData = {
      lL: lL, kL: kL, lR: lR, kR: kR, rt: rt, bd: bd, hd: hd, aL: aL, aR: aR, gn: gn,
      ph: Math.random() * 6.28, mv: 0, rf: 0, t: Math.random() * 10, sd: Math.random() * 6.28,
      pn: 0, hit: 0, free: false, grim: grp(bd),
      spr: s, sprH: h, sprA: a, ci: (sp && sp.i) || 0, glb: 0, v2d: 1, asset: nm
    };
    S2D.chars.push(s);
    return g;
  };
  S2D.animChar = function (u, spd, dt) {
    var s = u.spr;
    if (!s) return;
    u.t += dt;
    u.ph += spd * dt * 2.15;
    var mv = clamp01(spd / 5.4), ph = u.ph;
    var bob = Math.abs(Math.sin(ph)) * 0.055 * mv;
    s.position.y = u.sprH / 2 + bob;
    var sq = 1 + Math.sin(ph * 2) * 0.03 * mv;
    s.scale.y = u.sprH * sq;
    s.scale.x = u.sprH * u.sprA * (2 - sq);
    s.material.rotation = Math.sin(ph) * 0.05 * mv;
    if (u.hit > 0) { u.hit -= dt; s.material.color.setRGB(1, .38, .32); }
    else s.material.color.copy(S2D.tintC);
  };
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  /* ---------- per frame ---------- */
  S2D.tick = function (dt, night, scene) {
    var k = 1 - 0.5 * (night || 0);
    S2D.tintC.setRGB(k, k * 1.01, k * 1.07);
    if (scene && scene.fog) {
      S2D.fogC.copy(scene.fog.color);
      S2D.fogD = scene.fog.isFogExp2 ? scene.fog.density : 0.0012;
    }
    var cx = S2D.camX || 0, cz = S2D.camZ || 0, f = S2D.far;
    for (var i = 0; i < S2D.instMeshes.length; i++) {
      var m = S2D.instMeshes[i], dx = m.userData.cx - cx, dz = m.userData.cz - cz;
      m.visible = (dx * dx + dz * dz) < f * f;
      if (m.visible) {
        m.material.uniforms.uTint.value = S2D.tintC;
        m.material.uniforms.uFog.value = S2D.fogC;
        m.material.uniforms.uFogD.value = S2D.fogD;
      }
    }
  };

  /* ---------- misc helpers used by the game ---------- */
  S2D.gunSprite = function (wi) {
    var names = ['ak47_01', 'm4a1_01', 'shotgun_01', 'scoped_rifle_01', 'smg_01',
      'ak47_02', 'm4a1_02', 'shotgun_02', 'scoped_rifle_02', 'smg_02'];
    return names[((wi | 0) % 10 + 10) % 10];
  };
  S2D.weaponName = S2D.gunSprite;
  S2D.count = function () {
    return S2D.man ? Object.keys(S2D.man.dyn).length : 0;
  };
  S2D.charCount = function () { return ALL.length; };
})();
