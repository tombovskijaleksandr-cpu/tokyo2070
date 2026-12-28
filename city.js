// === ЗДАНИЯ И ВЫВЕСКИ ===

// Окна-сетка
function windowGrid(w, h, d, c, group) {
  const cols = Math.max(2, Math.floor(w / 1.6));
  const rows = Math.max(3, Math.floor(h / 2.4));
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      if (Math.random() > 0.55) {
        const win = new THREE.Mesh(
          new THREE.PlaneGeometry(0.7, 0.9),
          nm(c, 1.2 + Math.random() * 0.8)
        );
        const x = -w / 2 + (col + 0.5) * (w / cols);
        const y = 1.5 + r * (h / rows);
        win.position.set(x, y, d / 2 + 0.02);
        group.add(win);
      }
    }
  }
}

// Здания
function bBox(x, z, w, h, d, c) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), dm);
  b.position.y = h / 2;
  g.add(b);
  for (let i = 0; i < Math.floor(h / 5); i++) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.25, d + 0.6), nm(c, 1.3));
    l.position.y = 2.5 + i * 5;
    g.add(l);
  }
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.2, h * 0.85, 0.2), nm(c, 2.2));
    s.position.set((i % 2 ? 1 : -1) * (w / 2 + 0.1), h * 0.5, (i < 2 ? 1 : -1) * (d / 2 + 0.1));
    g.add(s);
  }
  windowGrid(w, h, d, c, g);
  if (h > 20) {
    const a = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4, 6), nm(0xff3366, 2.5));
    a.position.y = h + 2;
    g.add(a);
    const crown = new THREE.Mesh(new THREE.TorusGeometry(w * 0.35, 0.12, 6, 16), nm(c, 2));
    crown.rotation.x = Math.PI / 2;
    crown.position.y = h + 0.5;
    g.add(crown);
  }
  g.position.set(x, 0, z);
  scene.add(g);
}

function bStep(x, z, w, h, d, c) {
  const g = new THREE.Group();
  for (let s = 0; s < 4; s++) {
    const sw = w * (1 - s * 0.2), sh = h / 4;
    const b = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, d * (1 - s * 0.2)), dm);
    b.position.y = sh / 2 + s * sh;
    g.add(b);
    const l = new THREE.Mesh(new THREE.BoxGeometry(sw + 0.5, 0.25, d * (1 - s * 0.2) + 0.5), nm(c, 1.5));
    l.position.y = s * sh + sh;
    g.add(l);
  }
  windowGrid(w * 0.8, h * 0.8, d * 0.8, c, g);
  g.position.set(x, 0, z);
  scene.add(g);
}

function bCyl(x, z, r, h, c) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 14), dm);
  b.position.y = h / 2;
  g.add(b);
  for (let i = 0; i < Math.floor(h / 4); i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r + 0.12, 0.14, 6, 18), nm(c, 1.6));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 2 + i * 4;
    g.add(ring);
  }
  g.position.set(x, 0, z);
  scene.add(g);
}

function bSlant(x, z, w, h, d, c) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), dm);
  b.position.y = h / 2;
  g.add(b);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(w * 0.7, 5, 4), dm);
  roof.position.y = h + 2.5;
  roof.rotation.y = Math.PI / 4;
  g.add(roof);
  const rl = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.ConeGeometry(w * 0.7, 5, 4)),
    new THREE.LineBasicMaterial({ color: c })
  );
  rl.position.y = h + 2.5;
  rl.rotation.y = Math.PI / 4;
  g.add(rl);
  windowGrid(w, h, d, c, g);
  g.position.set(x, 0, z);
  scene.add(g);
}

// Город вокруг
bStep(-26, -26, 14, 30, 14, 0xff00cc);
bCyl(26, -26, 7, 34, 0x00ffff);
bBox(-26, 26, 14, 26, 14, 0xffff00);
bSlant(26, 26, 14, 28, 14, 0x00ff88);
bBox(-52, 0, 13, 24, 19, 0x88ff00);
bCyl(52, 0, 8, 30, 0xff8800);
bSlant(-58, -44, 12, 22, 12, 0x00ccff);
bStep(58, 44, 12, 26, 12, 0xff3366);
bBox(-50, 50, 12, 20, 12, 0xaa88ff);
bCyl(-58, -50, 6, 28, 0xffaa00);
bBox(0, -48, 17, 32, 13, 0xff3366);
bStep(-82, -24, 13, 24, 13, 0x00ffaa);
bCyl(82, 24, 7.5, 28, 0xff00aa);

// Главное здание с надписью
const mainZ = -46;
bBox(0, mainZ, 28, 46, 12, 0x00ccff);

function textTex(text, color, size) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 1024);
  ctx.font = 'bold ' + (size || 100) + 'px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 35;
  ctx.fillStyle = color;
  const chars = text.split('');
  const step = 1024 / (chars.length + 1);
  chars.forEach((ch, i) => ctx.fillText(ch, 256, step * (i + 1)));
  return new THREE.CanvasTexture(c);
}

const signTex = textTex('理性万歳', '#00ffff', 110);
const sign = new THREE.Mesh(
  new THREE.PlaneGeometry(6, 16),
  new THREE.MeshBasicMaterial({ map: signTex, transparent: true })
);
sign.position.set(0, 30, mainZ + 6.2);
scene.add(sign);
halo(0, 30, mainZ + 6.5, 4.5, 0x00ffff, 0.08);

// Объёмные вывески
const vSigns = [];
function vSignBox(x, y, z, text, color) {
  const tex = textTex(text, color, 80);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
  const box = new THREE.Group();
  const front = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 8), mat);
  front.position.z = 0.7;
  box.add(front);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 8), mat);
  back.position.z = -0.7;
  back.rotation.y = Math.PI;
  box.add(back);
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 8.2, 1.4),
    new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.15 })
  );
  box.add(frame);
  box.position.set(x, y, z);
  scene.add(box);
  halo(x, y, z, 3.5, color, 0.07);
  vSigns.push({ box, timer: Math.random() * 5 });
}
vSignBox(-16, 16, -16, '未来都市', 0xff00cc);
vSignBox(16, 18, -16, '電脳', 0x00ffff);
vSignBox(-16, 14, 16, '夜光', 0xffff00);
vSignBox(16, 17, 16, '東京', 0x00ff88);
vSignBox(-36, 15, 0, '科学', 0xff8800);
vSignBox(36, 16, 0, '理性', 0x88ff00);

// Парящие платформы
function platform(x, y, z, c) {
  const p = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.8, 0.4, 10), dm);
  p.position.set(x, y, z);
  scene.add(p);
  const r = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.12, 8, 28), nm(c, 2));
  r.rotation.x = Math.PI / 2;
  r.position.set(x, y + 0.3, z);
  scene.add(r);
  halo(x, y, z, 3, c, 0.07);
}
platform(-22, 17, 17, 0xff00cc);
platform(22, 19, -17, 0x00ffff);
platform(17, 16, 22, 0xffff00);
platform(-17, 18, -22, 0x00ff88);

// Мосты
function bridge(x1, z1, x2, z2, y, c) {
  const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
  const ang = Math.atan2(dz, dx);
  const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.4, 3.2), dm);
  m.position.set((x1 + x2) / 2, y, (z1 + z2) / 2);
  m.rotation.y = -ang;
  scene.add(m);
  const l = new THREE.Mesh(new THREE.BoxGeometry(len, 0.1, 3.4), nm(c, 2));
  l.position.set((x1 + x2) / 2, y + 0.3, (z1 + z2) / 2);
  l.rotation.y = -ang;
  scene.add(l);
}
bridge(-26, -26, 26, -26, 18, 0x00ffff);
bridge(-26, 26, 26, 26, 17, 0xff00cc);
bridge(-26, -26, -26, 26, 19, 0xffff00);
bridge(26, -26, 26, 26, 18, 0x00ff88);

// Анимация вывесок (в основном цикле)
const clockCity = new THREE.Clock();
function animateCity() {
  requestAnimationFrame(animateCity);
  const dt = clockCity.getDelta();
  vSigns.forEach(s => {
    s.timer += dt;
    if (s.timer > 2.5) {
      s.timer = 0;
      s.box.children.forEach(ch => {
        if (ch.material && ch.material.opacity !== undefined) {
          ch.material.opacity = 0.6 + Math.random() * 0.4;
        }
      });
    }
  });
}
animateCity();
