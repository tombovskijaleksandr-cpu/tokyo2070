const scene = new THREE.Scene();
scene.background = new THREE.Color(0x03030a);
scene.fog = new THREE.FogExp2(0x03030a, 0.013);

const camera = new THREE.PerspectiveCamera(75, innerWidth/innerHeight, 0.1, 900);
camera.position.set(0, 1.7, 20);

const renderer = new THREE.WebGLRenderer({ antialias:true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const ambient = new THREE.AmbientLight(0x1a2233, 0.65);
scene.add(ambient);
const sun = new THREE.DirectionalLight(0x8899ff, 0.35);
sun.position.set(30, 50, 20);
scene.add(sun);
const hemi = new THREE.HemisphereLight(0x223355, 0x000000, 0.4);
scene.add(hemi);

function nm(c, i) {
  return new THREE.MeshStandardMaterial({
    color: c, emissive: c, emissiveIntensity: i || 2.0,
    roughness: 0.4, metalness: 0.2
  });
}
const dm = new THREE.MeshStandardMaterial({ color: 0x080810, roughness: 0.6, metalness: 0.5 });

function halo(x, y, z, r, color, opacity) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(r, 12, 12),
    new THREE.MeshBasicMaterial({
      color: color, transparent: true,
      opacity: opacity || 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  m.position.set(x, y, z);
  scene.add(m);
  return m;
}

// Звёзды
const starGeo = new THREE.BufferGeometry();
const sp = [];
for (let i = 0; i < 1200; i++) sp.push((Math.random() - 0.5) * 800, 70 + Math.random() * 200, (Math.random() - 0.5) * 800);
starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x8899ff, size: 0.6, transparent: true, opacity: 0.6 }));
scene.add(stars);

// Земля
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(700, 700),
  new THREE.MeshStandardMaterial({ color: 0x040408, roughness: 0.2, metalness: 0.8 })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// Дороги
function strip(x, z, w, d, c, i) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), nm(c, i));
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.02, z);
  scene.add(m);
}
strip(0, 0, 300, 17, 0x0a0a14, 0.1);
strip(0, 0, 17, 300, 0x0a0a14, 0.1);
[-9, 9].forEach(o => {
  strip(o, 0, 0.35, 300, 0x00ffff, 2.6);
  strip(0, o, 300, 0.35, 0xff00cc, 2.6);
});
for (let i = -140; i < 140; i += 10) {
  strip(i, 0, 3, 0.12, 0xffee88, 0.5);
  strip(0, i, 0.12, 3, 0xffee88, 0.5);
}

// Кольцевая развязка
const ringRoad = new THREE.Mesh(
  new THREE.RingGeometry(13.5, 17.5, 64),
  new THREE.MeshStandardMaterial({ color: 0x0a0a14, roughness: 0.6, metalness: 0.4 })
);
ringRoad.rotation.x = -Math.PI / 2;
ringRoad.position.y = 0.03;
scene.add(ringRoad);

const ringEdgeOuter = new THREE.Mesh(new THREE.RingGeometry(17.5, 17.8, 64), nm(0x00ffff, 2.2));
ringEdgeOuter.rotation.x = -Math.PI / 2;
ringEdgeOuter.position.y = 0.04;
scene.add(ringEdgeOuter);

const ringEdgeInner = new THREE.Mesh(new THREE.RingGeometry(13.2, 13.5, 64), nm(0xff00cc, 2.2));
ringEdgeInner.rotation.x = -Math.PI / 2;
ringEdgeInner.position.y = 0.04;
scene.add(ringEdgeInner);

// Стрелки на кольце
for (let i = 0; i < 12; i++) {
  const a = i / 12 * Math.PI * 2;
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.2, 4), nm(0xffee88, 1.5));
  arrow.rotation.x = -Math.PI / 2;
  arrow.rotation.z = -a + Math.PI / 2;
  arrow.position.set(Math.cos(a) * 15.5, 0.07, Math.sin(a) * 15.5);
  scene.add(arrow);
}

// Пирамида
const pyrGroup = new THREE.Group();
const pyrGeo = new THREE.ConeGeometry(11, 20, 4);
const pyr = new THREE.Mesh(pyrGeo, new THREE.MeshStandardMaterial({ color: 0x06060c, roughness: 0.4, metalness: 0.6 }));
pyr.position.y = 10;
pyr.rotation.y = Math.PI / 4;
pyrGroup.add(pyr);

const pyrLine = new THREE.LineSegments(new THREE.EdgesGeometry(pyrGeo), new THREE.LineBasicMaterial({ color: 0xff00cc }));
pyrLine.position.y = 10;
pyrLine.rotation.y = Math.PI / 4;
pyrGroup.add(pyrLine);

const tip = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 12), nm(0xff00cc, 3));
tip.position.y = 20;
pyrGroup.add(tip);
halo(0, 20, 0, 2.5, 0xff00cc, 0.18);

const ring1 = new THREE.Mesh(new THREE.TorusGeometry(14, 0.12, 8, 48), nm(0x00ffff, 2));
ring1.position.y = 11;
ring1.rotation.x = Math.PI / 2;
pyrGroup.add(ring1);

const ring2 = new THREE.Mesh(new THREE.TorusGeometry(16, 0.09, 8, 48), nm(0xff00cc, 2));
ring2.position.y = 7;
ring2.rotation.x = Math.PI / 2.5;
pyrGroup.add(ring2);

scene.add(pyrGroup);

// === УПРАВЛЕНИЕ ===
const keys = {};
addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

let yaw = 0, pitch = 0, joyX = 0, joyY = 0, joyActive = false, joyId = null;
const joy = document.getElementById('joystick');
const stick = document.getElementById('stick');

joy.addEventListener('touchstart', e => {
  joyActive = true;
  joyId = e.changedTouches[0].identifier;
  e.preventDefault();
}, { passive: false });

joy.addEventListener('touchmove', e => {
  for (const t of e.changedTouches) {
    if (t.identifier === joyId) {
      const r = joy.getBoundingClientRect();
      let dx = t.clientX - (r.left + r.width / 2);
      let dy = t.clientY - (r.top + r.height / 2);
      const max = 35, len = Math.hypot(dx, dy);
      if (len > max) { dx = dx / len * max; dy = dy / len * max; }
      stick.style.left = (35 + dx) + 'px';
      stick.style.top = (35 + dy) + 'px';
      joyX = dx / max; joyY = dy / max;
    }
  }
  e.preventDefault();
}, { passive: false });

joy.addEventListener('touchend', e => {
  for (const t of e.changedTouches) {
    if (t.identifier === joyId) {
      joyActive = false; joyId = null;
      stick.style.left = '35px'; stick.style.top = '35px';
      joyX = 0; joyY = 0;
    }
  }
}, { passive: false });

let lookId = null, lastX = 0, lastY = 0;
document.addEventListener('touchstart', e => {
  for (const t of e.changedTouches) {
    if (t.identifier !== joyId && t.clientX > innerWidth * 0.35) {
      lookId = t.identifier;
      lastX = t.clientX;
      lastY = t.clientY;
      break;
    }
  }
}, { passive: false });

document.addEventListener('touchmove', e => {
  for (const t of e.changedTouches) {
    if (t.identifier === lookId) {
      yaw -= (t.clientX - lastX) * 0.005;
      pitch -= (t.clientY - lastY) * 0.005;
      pitch = Math.max(-1.2, Math.min(1.2, pitch));
      lastX = t.clientX;
      lastY = t.clientY;
    }
  }
}, { passive: false });

document.addEventListener('touchend', e => {
  for (const t of e.changedTouches) if (t.identifier === lookId) lookId = null;
}, { passive: false });

// === АНИМАЦИЯ ===
const clock = new THREE.Clock();
let time = 0;
function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();
  time += dt;

  // Движение камеры
  const speed = 5.5 * dt;
  let mx = 0, mz = 0;
  if (keys['w'] || keys['arrowup'] || joyY < -0.2) mz -= 1;
  if (keys['s'] || keys['arrowdown'] || joyY > 0.2) mz += 1;
  if (keys['a'] || keys['arrowleft'] || joyX < -0.2) mx -= 1;
  if (keys['d'] || keys['arrowright'] || joyX > 0.2) mx += 1;
  const len = Math.hypot(mx, mz);
  if (len > 0) { mx /= len; mz /= len; }
  const sin = Math.sin(yaw), cos = Math.cos(yaw);
  camera.position.x += (mx * cos + mz * sin) * speed;
  camera.position.z += (-mx * sin + mz * cos) * speed;
  camera.position.y = 1.7;
  camera.rotation.order = 'YXZ';
  camera.rotation.y = yaw;
  camera.rotation.x = pitch;

  // Анимация пирамиды
  tip.material.emissiveIntensity = 2.5 + Math.sin(time * 3) * 1.2;
  ring1.rotation.z = time * 0.5;
  ring2.rotation.z = -time * 0.35;

  renderer.render(scene, camera);
}
animate();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
