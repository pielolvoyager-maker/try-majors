/* Tryversity v3: the 3D campus, built from code (no model files). Drawn with three.js r187 from the official npm
   package "three" (MIT licence), vendored in ./vendor. The page's classic scripts use it through window.TryCampus. */
import * as THREE from "./vendor/three.module.js";

THREE.setConsoleFunction((type, msg, ...rest) => { if (type !== "log") console[type](msg, ...rest); }); // keep warnings and errors, drop info lines

const TAU = Math.PI * 2, RING = 25, UP = new THREE.Vector3(0, 1, 0);
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const rand = seed => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
let C = null; // the mounted campus

function supported() {
  try {
    const c = document.createElement("canvas"), gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return false;
    const x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext();
    return true;
  } catch (e) { return false; }
}

function mount(el, o = {}) {
  dispose();
  if (!supported()) return false;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" }); } catch (e) { return false; }
  const dark = !!o.dark, reduced = !!o.reduced, facs = o.faculties || [], n = facs.length || 1, rnd = rand(11);
  const sky = new THREE.Color(dark ? "#122430" : "#cfe6ec");
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.className = "c3canvas"; canvas.tabIndex = 0;
  canvas.setAttribute("role", "application"); canvas.setAttribute("aria-roledescription", "3D campus");
  canvas.setAttribute("aria-label", "3D campus with one building per faculty. Arrow keys move between faculties, Enter opens one.");
  const label = document.createElement("div"); label.className = "c3label"; label.hidden = true; label.setAttribute("aria-hidden", "true");
  el.append(canvas, label);

  const scene = new THREE.Scene(); scene.background = sky; scene.fog = new THREE.Fog(sky, 80, 170);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 400);
  scene.add(new THREE.HemisphereLight(dark ? 0x7d9cc4 : 0xffffff, dark ? 0x1d2b1f : 0x9bb07a, dark ? 1.1 : 1.7));
  const sun = new THREE.DirectionalLight(dark ? 0xaab8ff : 0xfff0d2, dark ? 0.9 : 2.3);
  sun.position.set(28, 52, 22); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0006;
  Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 46, bottom: -46, near: 1, far: 150 }); sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun);

  const mat = (c, x = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.86, metalness: 0, flatShading: true, ...x });
  const mesh = (g, m, shadow = true) => { const me = new THREE.Mesh(g, m); me.castShadow = shadow; me.receiveShadow = true; return me; };
  const ground = mesh(new THREE.CircleGeometry(110, 56), mat(dark ? "#2a4630" : "#a9cf8b"), false); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const sand = dark ? "#5d5747" : "#efe2c4";
  const plaza = mesh(new THREE.CylinderGeometry(10, 10.5, 0.3, 48), mat(sand), false); plaza.position.y = 0.15; scene.add(plaza);
  const ring = mesh(new THREE.RingGeometry(15.2, 17.4, 72), mat(sand), false); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; scene.add(ring);
  const fountain = mesh(new THREE.CylinderGeometry(2.6, 2.9, 0.7, 24), mat(dark ? "#8a8574" : "#d9cfb6")); fountain.position.y = 0.5; scene.add(fountain);
  const water = mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.1, 24), mat("#5fb3d4", { emissive: "#2a6f8a", emissiveIntensity: dark ? 0.6 : 0.15 }), false); water.position.y = 0.86; scene.add(water);

  // The sign: canvas text on a board, redrawn when the web font is ready
  const sc = document.createElement("canvas"); sc.width = 1024; sc.height = 240;
  const tex = new THREE.CanvasTexture(sc); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const drawSign = () => {
    const g = sc.getContext("2d"); g.fillStyle = "#0d4b4b"; g.fillRect(0, 0, 1024, 240);
    g.fillStyle = "#d4f25b"; g.fillRect(0, 216, 1024, 24);
    g.fillStyle = "#f7f2e7"; g.font = '800 150px Outfit, "Segoe UI", sans-serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("Tryversity", 512, 112);
    tex.needsUpdate = true;
  };
  drawSign();
  if (document.fonts && document.fonts.load) document.fonts.load('800 150px Outfit').then(() => { if (C && C.scene === scene) drawSign(); }).catch(() => {});
  const sign = new THREE.Group();
  const board = mesh(new THREE.BoxGeometry(10.4, 2.5, 0.4), [mat("#0d4b4b"), mat("#0d4b4b"), mat("#0d4b4b"), mat("#0d4b4b"), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })]);
  board.position.y = 3.2; sign.add(board);
  for (const x of [-4.2, 4.2]) { const leg = mesh(new THREE.BoxGeometry(0.35, 2.2, 0.35), mat("#0d4b4b")); leg.position.set(x, 1.1, 0); sign.add(leg); }
  sign.position.set(0, 0, 5.6); scene.add(sign);

  // Faculty buildings around the plaza, each facing it
  const targets = [], B = [], winG = new THREE.BoxGeometry(0.9, 0.75, 0.12), doorG = new THREE.BoxGeometry(1.5, 2.1, 0.14);
  const winM = mat(dark ? "#ffe3a3" : "#f6f1e4", { emissive: "#ffd27a", emissiveIntensity: dark ? 0.9 : 0.05 }), doorM = mat("#2c3233");
  const flagG = new THREE.PlaneGeometry(1.4, 0.8); flagG.translate(0.7, 0, 0);
  const poleG = new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), poleM = mat("#e9e6df");
  const hiG = new THREE.RingGeometry(5.6, 6.4, 48);
  facs.forEach((f, i) => {
    const a = -Math.PI / 2 + i / n * TAU, g = new THREE.Group();
    g.position.set(Math.cos(a) * RING, 0, Math.sin(a) * RING); g.lookAt(0, 0, 0);
    const hgt = 4.4 + (i % 3) * 1.5, w = 7, d = 5.6;
    const bm = mat(f.color, { emissive: new THREE.Color(f.color), emissiveIntensity: 0 });
    const body = mesh(new THREE.BoxGeometry(w, hgt, d), bm); body.position.y = hgt / 2; g.add(body);
    const roof = mesh(new THREE.BoxGeometry(w + 0.6, 0.45, d + 0.6), mat(dark ? "#3b3f45" : "#f2ede2")); roof.position.y = hgt + 0.22; g.add(roof);
    if (i % 3 === 1) { const tower = mesh(new THREE.BoxGeometry(2.2, 2.4, 2.2), bm); tower.position.set(-w / 2 + 1.4, hgt + 1.4, -0.6); g.add(tower); }
    for (let r = 0; r < Math.floor((hgt - 1.6) / 1.5); r++) for (const x of [-2.3, -0.8, 0.8, 2.3]) {
      if (r === 0 && Math.abs(x) < 1) continue;
      const wi = mesh(winG, winM, false); wi.position.set(x, 1.4 + r * 1.5, d / 2 + 0.02); g.add(wi);
    }
    const door = mesh(doorG, doorM, false); door.position.set(0, 1.05, d / 2 + 0.03); g.add(door);
    const pole = mesh(poleG, poleM); pole.position.set(w / 2 - 0.5, hgt + 1.6, d / 2 - 0.5); g.add(pole);
    const flag = mesh(flagG, mat(f.color, { side: THREE.DoubleSide }), false); flag.position.set(w / 2 - 0.5, hgt + 2.35, d / 2 - 0.5); g.add(flag);
    let lab = null;
    if (f.lab) {
      lab = mesh(new THREE.SphereGeometry(2.1, 20, 10, 0, TAU, 0, Math.PI / 2), mat("#d4f25b", { emissive: "#d4f25b", emissiveIntensity: 0.6, flatShading: false, roughness: 0.4 }));
      lab.position.set(w / 2 + 2.3, 0, 1); g.add(lab); targets.push(lab);
    }
    const hi = new THREE.Mesh(hiG, new THREE.MeshBasicMaterial({ color: "#d4f25b", transparent: true, opacity: 0, depthWrite: false }));
    hi.rotation.x = -Math.PI / 2; hi.position.set(g.position.x, 0.08, g.position.z); hi.visible = false; scene.add(hi);
    body.userData.i = i; if (lab) lab.userData.i = i; targets.push(body);
    scene.add(g);
    B.push({ f, a, g, body, bm, flag, lab, hi, hgt, top: new THREE.Vector3(g.position.x, hgt + 3.2, g.position.z), glow: 0, hl: 0 });
    // the path from the plaza to the door
    const path = mesh(new THREE.BoxGeometry(1.8, 0.08, 6.4), mat(sand), false);
    path.position.set(Math.cos(a) * 18.8, 0.05, Math.sin(a) * 18.8); path.lookAt(0, 0.05, 0); scene.add(path);
    const spoke = mesh(new THREE.BoxGeometry(1.4, 0.08, 5), mat(sand), false);
    spoke.position.set(Math.cos(a) * 12.7, 0.05, Math.sin(a) * 12.7); spoke.lookAt(0, 0.05, 0); scene.add(spoke);
  });

  // Trees and lamps (instanced), clouds and people dots
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s3 = new THREE.Vector3();
  const trees = [];
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i + 0.5) / n * TAU; trees.push([Math.cos(a) * (RING + 1.5), Math.sin(a) * (RING + 1.5), 1.15], [Math.cos(a) * 13.3, Math.sin(a) * 13.3, 0.7]); }
  for (let k = 0; k < 34; k++) { const a = rnd() * TAU, r = 37 + rnd() * 22; trees.push([Math.cos(a) * r, Math.sin(a) * r, 0.9 + rnd() * 0.8]); }
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.26, 1.5, 6), mat("#7a5a3c"), trees.length);
  const crowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.25, 0), mat(dark ? "#2e6a40" : "#4c9a56"), trees.length);
  trees.forEach(([x, z, s], j) => {
    trunks.setMatrixAt(j, m4.compose(v.set(x, 0.75 * s, z), q.identity(), s3.set(s, s, s)));
    crowns.setMatrixAt(j, m4.compose(v.set(x, 2.2 * s, z), q.setFromAxisAngle(UP, rnd() * TAU), s3.set(s, s * 1.2, s)));
  });
  trunks.castShadow = crowns.castShadow = true; scene.add(trunks, crowns);
  const lampN = n, posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08, 0.11, 2.8, 6), mat("#33393b"), lampN);
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.3, 10, 8), mat("#fff3c4", { emissive: "#ffd98a", emissiveIntensity: dark ? 2.2 : 0.5, flatShading: false }), lampN);
  for (let i = 0; i < lampN; i++) {
    const a = -Math.PI / 2 + (i + 0.5) / n * TAU, x = Math.cos(a) * 17.9, z = Math.sin(a) * 17.9;
    posts.setMatrixAt(i, m4.compose(v.set(x, 1.4, z), q.identity(), s3.set(1, 1, 1)));
    bulbs.setMatrixAt(i, m4.compose(v.set(x, 2.95, z), q.identity(), s3.set(1, 1, 1)));
  }
  posts.castShadow = true; scene.add(posts, bulbs);
  const clouds = [], cloudM = mat(dark ? "#5d6f80" : "#ffffff", { transparent: true, opacity: dark ? 0.7 : 0.95 }), puffG = new THREE.IcosahedronGeometry(1, 1);
  for (let k = 0; k < 7; k++) {
    const c = new THREE.Group();
    for (let j = 0; j < 4; j++) { const p = new THREE.Mesh(puffG, cloudM); p.position.set(j * 1.6 - 2.4, rnd() * 0.6, rnd() * 1.2); p.scale.setScalar(1.3 + rnd() * 0.9); c.add(p); }
    c.position.set(-70 + rnd() * 140, 24 + rnd() * 8, -40 + rnd() * 60); c.userData.sp = 0.8 + rnd() * 1.2; clouds.push(c); scene.add(c);
  }
  const people = [], PN = 30, folk = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.3, 0.55, 2, 6), mat("#ffffff"), PN), pal = ["#f4a261", "#e76f51", "#2a9d8f", "#e9c46a", "#264653", "#8ab17d", "#b5838d", "#6d6875"];
  for (let k = 0; k < PN; k++) { people.push({ i: k % n, r: 10.5 + rnd() * 8, sp: (0.6 + rnd() * 0.9) * (rnd() < 0.5 ? -1 : 1), side: rnd() * 1.2 - 0.6, ph: rnd() * TAU }); folk.setColorAt(k, new THREE.Color(pal[k % pal.length])); }
  folk.castShadow = true; scene.add(folk);

  // Camera: an orbit around a target, flown by tweens
  const view = { yaw: 0.0, dist: 70, h: 34, tx: 0, ty: 2, tz: 0 }, home = { ...view };
  let anim = null, focus = -1, hover = -1, kbd = -1, ptr = null, dragging = null, hl = null, auto = !reduced, raf = 0, last = performance.now(), visible = !document.hidden, onscreen = true;
  const fit = () => { const asp = Math.max(0.5, camera.aspect), d = Math.max(64, 26 / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * asp)); home.dist = d; home.h = d * 0.5; };
  const place = () => { camera.position.set(view.tx + Math.sin(view.yaw) * view.dist, view.h, view.tz + Math.cos(view.yaw) * view.dist); camera.lookAt(view.tx, view.ty, view.tz); };
  const fly = (to, ms) => new Promise(done => {
    if (reduced || ms <= 0) { Object.assign(view, to); anim = null; done(); return; }
    const from = { ...view }, dy = Math.atan2(Math.sin(to.yaw - from.yaw), Math.cos(to.yaw - from.yaw));
    anim = { from, to: { ...to, yaw: from.yaw + dy }, t0: performance.now(), ms, done };
  });
  const near = i => { const b = B[i], a = b.a; return { yaw: Math.atan2(-Math.cos(a), -Math.sin(a)), dist: 21, h: 9.5, tx: b.g.position.x, ty: 3.2, tz: b.g.position.z }; };

  function update(dt, t) {
    if (anim) {
      const k = Math.min(1, (performance.now() - anim.t0) / anim.ms), e = ease(k);
      for (const key in anim.to) view[key] = anim.from[key] + (anim.to[key] - anim.from[key]) * e;
      if (k >= 1) { const d = anim.done; anim = null; d(); }
    } else if (auto && focus < 0 && !dragging) view.yaw += dt * 0.035;
    place();
    if (!reduced) {
      for (const c of clouds) { c.position.x += dt * c.userData.sp; if (c.position.x > 80) c.position.x = -80; }
      B.forEach((b, i) => { b.flag.rotation.y = Math.sin(t * 2.3 + i) * 0.35; if (b.lab) b.lab.material.emissiveIntensity = 0.45 + 0.35 * Math.sin(t * 2 + i); });
      people.forEach((p, k) => {
        p.r += p.sp * dt; if (p.r > 19.5 || p.r < 10.4) { p.sp = -p.sp; p.r = Math.max(10.4, Math.min(19.5, p.r)); }
        const a = -Math.PI / 2 + p.i / n * TAU, ox = -Math.sin(a) * p.side, oz = Math.cos(a) * p.side;
        folk.setMatrixAt(k, m4.compose(v.set(Math.cos(a) * p.r + ox, 0.62 + Math.abs(Math.sin(t * 6 + p.ph)) * 0.12, Math.sin(a) * p.r + oz), q.identity(), s3.set(1, 1, 1)));
      });
      folk.instanceMatrix.needsUpdate = true;
    }
    B.forEach((b, i) => {
      const want = (i === hover || i === kbd || i === focus ? 0.32 : 0) + (hl && hl[b.f.id] ? 0.12 + 0.2 * hl[b.f.id] : 0);
      b.glow += (want - b.glow) * Math.min(1, dt * 8); b.bm.emissiveIntensity = b.glow;
      const hv = hl && hl[b.f.id] ? 1 : 0; b.hl += (hv - b.hl) * Math.min(1, dt * 6);
      b.hi.visible = b.hl > 0.02; b.hi.material.opacity = b.hl * (reduced ? 0.8 : 0.55 + 0.25 * Math.sin(t * 3 + i));
    });
    showLabel();
  }
  function showLabel() {
    const i = hover >= 0 ? hover : kbd >= 0 ? kbd : -1;
    if (i < 0 || !B[i]) { label.hidden = true; return; }
    const b = B[i], p = b.top.clone().project(camera), r = canvas.getBoundingClientRect();
    if (p.z > 1) { label.hidden = true; return; }
    if (label.dataset.i !== String(i)) {
      label.dataset.i = String(i); label.style.setProperty("--fc", b.f.color);
      label.replaceChildren(Object.assign(document.createElement("b"), { textContent: b.f.name }), Object.assign(document.createElement("span"), { textContent: b.f.sub || "" }));
    }
    label.hidden = false;
    label.style.left = `${(p.x * 0.5 + 0.5) * r.width}px`; label.style.top = `${(-p.y * 0.5 + 0.5) * r.height}px`;
  }
  function pick(i) { if (i < 0 || !B[i]) return; focus = i; kbd = -1; fly(near(i), 1300); if (o.onPick) o.onPick(B[i].f.id); }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(x, y) {
    const r = canvas.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(targets, false)[0];
    return h ? h.object.userData.i : -1;
  }
  const onDown = e => { dragging = { x: e.clientX, yaw: view.yaw, moved: false }; auto = false; };
  const onMove = e => {
    if (dragging) { const dx = e.clientX - dragging.x; if (Math.abs(dx) > 6) dragging.moved = true; if (dragging.moved && !anim) { view.yaw = dragging.yaw - dx * 0.006; focus = -1; } }
    if (e.target === canvas) { ptr = [e.clientX, e.clientY]; const i = hit(e.clientX, e.clientY); if (i !== hover) { hover = i; canvas.style.cursor = i >= 0 ? "pointer" : "grab"; } }
  };
  const onUp = e => { const d = dragging; dragging = null; if (d && !d.moved && e.target === canvas) pick(hit(e.clientX, e.clientY)); };
  const onLeave = () => { hover = -1; ptr = null; };
  const onKey = e => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowDown") kbd = (Math.max(kbd, focus, -1) + 1) % B.length;
    else if (k === "ArrowLeft" || k === "ArrowUp") kbd = (Math.max(kbd, focus, 0) - 1 + B.length) % B.length;
    else if (k === "Home") kbd = 0; else if (k === "End") kbd = B.length - 1;
    else if ((k === "Enter" || k === " ") && kbd >= 0) { e.preventDefault(); pick(kbd); return; }
    else if (k === "Escape") { reset(); return; }
    else return;
    e.preventDefault(); auto = false; focus = -1;
    fly({ ...home, yaw: backYaw(kbd) }, 700); // the focused building turns to face the camera across the plaza
    if (o.onFocus) o.onFocus(B[kbd].f.id);
  };
  const backYaw = i => Math.atan2(-Math.cos(B[i].a), -Math.sin(B[i].a));
  const onBlur = () => { kbd = -1; };
  const onFocusIn = () => { if (kbd < 0 && focus < 0 && B.length && o.onFocus) o.onFocus(null); };
  canvas.addEventListener("pointerdown", onDown); canvas.addEventListener("pointerleave", onLeave);
  window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp);
  canvas.addEventListener("keydown", onKey); canvas.addEventListener("blur", onBlur); canvas.addEventListener("focus", onFocusIn);

  const resize = () => {
    const w = Math.max(1, el.clientWidth), h = Math.max(1, el.clientHeight);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); fit();
    if (focus < 0 && !anim) { view.dist = home.dist; view.h = home.h; }
  };
  const ro = new ResizeObserver(resize); ro.observe(el);
  const io = new IntersectionObserver(es => { onscreen = es[es.length - 1].isIntersecting; go(); }); io.observe(el);
  const onVis = () => { visible = !document.hidden; go(); };
  document.addEventListener("visibilitychange", onVis);
  function frame(now) {
    raf = 0; if (!C || C.scene !== scene) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    update(dt, now / 1000); renderer.render(scene, camera); go();
  }
  function go() { if (!raf && visible && onscreen && C && C.scene === scene) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function reset(ms = 1100) { focus = -1; kbd = -1; auto = !reduced; return fly({ ...home, yaw: view.yaw }, ms); }

  resize();
  Object.assign(view, home);
  if (!reduced && o.intro !== false) { Object.assign(view, { yaw: home.yaw - 0.9, dist: home.dist * 2.1, h: home.h * 2.6 }); fly({ ...home }, 2600); }
  place();
  C = {
    scene, renderer, el, canvas, label,
    stop() { cancelAnimationFrame(raf); raf = 0; ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); },
    flyTo(id) { const i = B.findIndex(b => b.f.id === id); if (i >= 0) { focus = i; kbd = -1; return fly(near(i), 1300); } return Promise.resolve(); },
    reset,
    highlight(map) { hl = map && Object.keys(map).length ? map : null; },
    tour(ms = 3000) {
      if (reduced) return new Promise(r => setTimeout(r, Math.min(ms, 600)));
      focus = -1; auto = false;
      const y0 = view.yaw;
      return fly({ ...home, yaw: y0 + 1.6, dist: home.dist * 0.62, h: home.h * 0.55 }, ms * 0.55).then(() => fly({ ...home, yaw: y0 + 2.6 }, ms * 0.45)).then(() => { auto = true; });
    },
    focusIndex: () => focus,
  };
  go();
  return true;
}

function dispose() {
  if (!C) return;
  const c = C; C = null;
  c.stop();
  c.scene.traverse(x => {
    if (x.geometry) x.geometry.dispose();
    for (const m of [].concat(x.material || [])) { if (m.map) m.map.dispose(); m.dispose(); }
  });
  c.renderer.dispose(); c.renderer.forceContextLoss();
  c.canvas.remove(); c.label.remove();
}

window.TryCampus = {
  version: THREE.REVISION, supported, mount, dispose,
  mounted: () => !!C,
  flyTo: id => (C ? C.flyTo(id) : Promise.resolve()),
  reset: () => (C ? C.reset() : Promise.resolve()),
  highlight: map => { if (C) C.highlight(map); },
  tour: ms => (C ? C.tour(ms) : Promise.resolve()),
};
window.dispatchEvent(new Event("trycampus"));
