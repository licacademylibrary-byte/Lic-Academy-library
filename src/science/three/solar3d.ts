// The 3D solar system for the Grade 5 lab. Built separately (tools/build-lab-3d.mjs) into public/vendor/solar3d.js,
// so Three.js is downloaded only when a student opens this experiment.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export interface PlanetSpec {
  name: string;
  color: string;
  size: number; // display radius
  orbit: number; // display orbit radius
  periodDays: number;
  ring?: boolean;
  bands?: string[]; // stripe colours for gas giants
}

export interface SolarHandle {
  setSpeed: (daysPerSecond: number) => void;
  setPaused: (p: boolean) => void;
  select: (name: string | null) => void;
  dispose: () => void;
}

function planetTexture(base: string, bands?: string[]) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const g = c.getContext('2d')!;
  g.fillStyle = base;
  g.fillRect(0, 0, 128, 64);
  if (bands) {
    bands.forEach((b, i) => {
      g.fillStyle = b;
      g.globalAlpha = 0.7;
      g.fillRect(0, 6 + i * (52 / bands.length), 128, 4 + (i % 2) * 3);
    });
  } else {
    // speckles for rocky planets
    for (let i = 0; i < 140; i++) {
      g.globalAlpha = 0.18;
      g.fillStyle = i % 2 ? '#000' : '#fff';
      g.beginPath();
      g.arc(Math.random() * 128, Math.random() * 64, Math.random() * 3, 0, Math.PI * 2);
      g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function mount(
  canvas: HTMLCanvasElement,
  planets: PlanetSpec[],
  opts: { onSelect: (name: string | null) => void; onTick: (earthDays: number) => void; lite?: boolean },
): SolarHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !opts.lite, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.lite ? 1.5 : 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
  camera.position.set(0, 46, 70);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.minDistance = 14;
  controls.maxDistance = 150;
  controls.enablePan = false;

  // Stars
  const starGeo = new THREE.BufferGeometry();
  const pts = new Float32Array(1500 * 3);
  for (let i = 0; i < pts.length; i += 3) {
    const r = 300 + Math.random() * 200;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pts[i] = r * Math.sin(ph) * Math.cos(th);
    pts[i + 1] = r * Math.cos(ph);
    pts[i + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.2, sizeAttenuation: true })));

  // Sun
  const sun = new THREE.Mesh(new THREE.SphereGeometry(4.2, 48, 32), new THREE.MeshBasicMaterial({ color: 0xffc24a }));
  scene.add(sun);
  const glowTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d')!;
    const gr = g.createRadialGradient(64, 64, 10, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,200,80,0.9)');
    gr.addColorStop(1, 'rgba(255,140,0,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.scale.set(22, 22, 1);
  scene.add(glow);
  scene.add(new THREE.PointLight(0xffffff, 2.2, 0, 0));
  scene.add(new THREE.AmbientLight(0xffffff, 0.22));

  // Planets
  const bodies = planets.map((p, i) => {
    const pivot = new THREE.Object3D();
    pivot.rotation.y = i * 1.7; // start spread around the Sun
    scene.add(pivot);
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(p.size, 32, 20),
      new THREE.MeshStandardMaterial({ map: planetTexture(p.color, p.bands), roughness: 0.85, metalness: 0 }),
    );
    mesh.position.x = p.orbit;
    mesh.userData.name = p.name;
    pivot.add(mesh);
    if (p.ring) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(p.size * 1.35, p.size * 2.2, 48),
        new THREE.MeshBasicMaterial({ color: 0xe8d7a8, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }),
      );
      ring.rotation.x = Math.PI / 2.4;
      mesh.add(ring);
    }
    const orbitLine = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(Array.from({ length: 128 }, (_, k) => new THREE.Vector3(Math.cos((k / 128) * Math.PI * 2) * p.orbit, 0, Math.sin((k / 128) * Math.PI * 2) * p.orbit))),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18 }),
    );
    scene.add(orbitLine);
    return { spec: p, pivot, mesh, orbitLine };
  });

  // Selection marker
  const marker = new THREE.Mesh(new THREE.RingGeometry(1, 1.15, 48), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }));
  marker.visible = false;
  scene.add(marker);
  let selected: (typeof bodies)[number] | null = null;

  let speed = 30; // Earth days per second
  let paused = false;
  let days = 0;
  let raf = 0;
  let last = performance.now();
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  function resize() {
    const w = canvas.clientWidth || 600;
    const h = canvas.clientHeight || 400;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let down: { x: number; y: number } | null = null;
  const onDown = (e: PointerEvent) => (down = { x: e.clientX, y: e.clientY });
  const onUp = (e: PointerEvent) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(bodies.map((b) => b.mesh), false)[0];
    // Small planets are hard to tap: also accept the planet nearest the tap on screen.
    let name: string | null = hit ? (hit.object.userData.name as string) : null;
    if (!name) {
      let best = 0.09;
      for (const b of bodies) {
        const v = b.mesh.getWorldPosition(new THREE.Vector3()).project(camera);
        const d = Math.hypot(v.x - ndc.x, (v.y - ndc.y) * (r.height / r.width));
        if (d < best) { best = d; name = b.spec.name; }
      }
    }
    api.select(name);
    opts.onSelect(name);
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerup', onUp);

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!paused) {
      const dd = speed * dt;
      days += dd;
      for (const b of bodies) {
        b.pivot.rotation.y += (dd / b.spec.periodDays) * Math.PI * 2;
        b.mesh.rotation.y += dt * 1.5;
      }
      opts.onTick(days);
    }
    sun.rotation.y += dt * 0.1;
    if (selected) {
      const p = selected.mesh.getWorldPosition(new THREE.Vector3());
      marker.position.copy(p);
      marker.scale.setScalar(selected.spec.size * 1.9);
      marker.lookAt(camera.position);
    }
    controls.update();
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  const api: SolarHandle = {
    setSpeed: (s) => (speed = s),
    setPaused: (p) => (paused = p),
    select: (name) => {
      selected = bodies.find((b) => b.spec.name === name) ?? null;
      marker.visible = Boolean(selected);
      bodies.forEach((b) => ((b.orbitLine.material as THREE.LineBasicMaterial).opacity = b === selected ? 0.75 : 0.18));
    },
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointerup', onUp);
      controls.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      renderer.dispose();
    },
  };
  return api;
}
