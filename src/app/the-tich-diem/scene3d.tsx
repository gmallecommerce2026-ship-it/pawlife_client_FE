"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

// Nền 3D của hero. Quy ước: 1 đơn vị 3D = 100px tại mặt phẳng z = 0.
const GOLD = "#F2B705", NAVY = "#16324F", CORAL = "#EA9086", RED = "#D7373F", CREAM = "#FFF4DC", MINT = "#6FBFA2";

function pawTexture(coin: boolean) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const oval = (x: number, y: number, rx: number, ry: number, a = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, Math.PI * 2); g.fill(); };
  if (coin) {
    const grad = g.createRadialGradient(85, 75, 10, 128, 128, 150);
    grad.addColorStop(0, "#FFF3B0"); grad.addColorStop(0.55, GOLD); grad.addColorStop(1, "#C58A00");
    g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "#FFE08A"; g.lineWidth = 14; g.beginPath(); g.arc(128, 128, 112, 0, Math.PI * 2); g.stroke();
  }
  g.fillStyle = coin ? "#8A5A00" : NAVY;
  oval(128, 162, 45, 36);
  oval(68, 112, 18, 24, -0.5); oval(105, 78, 19, 26, -0.15); oval(151, 78, 19, 26, 0.15); oval(188, 112, 18, 24, 0.5);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export default function Scene3D() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    scene.add(new THREE.HemisphereLight("#ffffff", "#E9B9A0", 2.1));
    const sun = new THREE.DirectionalLight("#ffffff", 1.6);
    sun.position.set(-4, 6, 8);
    scene.add(sun);

    const mat = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, ...extra });
    const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
      const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); parent.add(mesh); return mesh;
    };

    // Đồng xu dấu chân
    const face = mat("#ffffff", { map: pawTexture(true), metalness: 0.25, roughness: 0.35 });
    const edge = mat("#C99200", { metalness: 0.4 });
    const rimGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.09, 40, 1, true), faceGeo = new THREE.CircleGeometry(0.3, 40);
    const coin = () => {
      const g = new THREE.Group();
      add(g, rimGeo, edge).rotation.x = Math.PI / 2;
      add(g, faceGeo, face, 0, 0, 0.046);
      add(g, faceGeo, face, 0, 0, -0.046).rotation.y = Math.PI;
      scene.add(g); return g;
    };

    // Đồ chơi thú cưng và quà
    const gift = (color: string) => {
      const g = new THREE.Group(), gold = mat(GOLD);
      add(g, new THREE.BoxGeometry(0.7, 0.6, 0.7), mat(color));
      add(g, new THREE.BoxGeometry(0.14, 0.62, 0.72), gold);
      add(g, new THREE.BoxGeometry(0.72, 0.62, 0.14), gold);
      [-1, 1].forEach((s) => add(g, new THREE.TorusGeometry(0.13, 0.045, 10, 24), gold, s * 0.12, 0.4, 0).rotation.set(0, 0, s * 0.6));
      return g;
    };
    const bone = () => {
      const g = new THREE.Group(), m = mat(CREAM);
      add(g, new THREE.CylinderGeometry(0.11, 0.11, 0.7, 16), m).rotation.z = Math.PI / 2;
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => add(g, new THREE.SphereGeometry(0.15, 20, 16), m, a * 0.38, b * 0.11)));
      return g;
    };
    const fish = () => {
      const g = new THREE.Group(), m = mat(CORAL);
      add(g, new THREE.SphereGeometry(0.34, 24, 18), m).scale.set(1.35, 0.85, 0.55);
      add(g, new THREE.ConeGeometry(0.26, 0.36, 4), m, -0.58).rotation.z = -Math.PI / 2;
      add(g, new THREE.SphereGeometry(0.05, 12, 10), mat(NAVY), 0.24, 0.07, 0.18);
      return g;
    };
    const yarn = () => {
      const g = new THREE.Group(), m = mat(MINT, { roughness: 0.8 });
      add(g, new THREE.SphereGeometry(0.34, 28, 20), m);
      for (let i = 0; i < 9; i++) add(g, new THREE.TorusGeometry(0.34, 0.028, 8, 40), m).rotation.set(i * 0.7, i * 1.3, i * 0.4);
      return g;
    };

    // [vật, vị trí ngang, vị trí dọc (tỉ lệ 0..1 của hero), độ sâu, cỡ]; tránh vùng chữ
    const toys = ([
      [bone(), 0.06, 0.1, -1, 0.9], [yarn(), 0.45, 0.08, -2, 1], [fish(), 0.07, 0.9, -0.5, 0.85], [gift(NAVY), 0.42, 0.91, -1.5, 0.85],
      [fish(), 0.95, 0.14, -2, 0.9], [bone(), 0.94, 0.72, -1.5, 0.8], [gift(CORAL), 0.55, 0.17, -4, 1], [yarn(), 0.53, 0.72, -3, 0.9],
    ] as const).map(([o, fx, fy, z, s]) => { scene.add(o); return { o, fx, fy, z, s }; });

    // Vòng quỹ đạo quanh thẻ
    const orbit = new THREE.Group();
    scene.add(orbit);
    const ringMat = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.4 });
    [2.6, 3.05].forEach((r) => add(orbit, new THREE.TorusGeometry(r, 0.012, 8, 120), ringMat).rotation.x = Math.PI / 2);
    const ring = Array.from({ length: 9 }, coin);

    // Dấu chân đi dọc đáy hero
    const printMap = pawTexture(false), printGeo = new THREE.PlaneGeometry(0.42, 0.42);
    const prints = Array.from({ length: 10 }, () => {
      const m = new THREE.MeshBasicMaterial({ map: printMap, transparent: true, depthWrite: false });
      return add(scene, printGeo, m, 0, 0, -0.5) as THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
    });

    // Bụi vàng
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.Float32BufferAttribute(Array.from({ length: 450 }, (_, i) => (Math.random() - 0.5) * [18, 10, 6][i % 3]), 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: "#D99A00", size: 0.05, transparent: true, opacity: 0.55 }));
    scene.add(dust);

    // Chùm xu tung ra sau thẻ mỗi khi thêm tem
    const burst = Array.from({ length: 14 }, coin);
    let burstAt = -10, now = 0;
    const onStamp = () => { burstAt = now; };

    let w = 1, h = 1;
    const anchor = new THREE.Vector2();
    let k = 1;
    const toWorld = (px: number, py: number, z: number) => {
      const s = (camera.position.z - z) / camera.position.z / 100;
      return [(px - w / 2) * s, (h / 2 - py) * s] as const;
    };
    const resize = () => {
      w = el.clientWidth || 1; h = el.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = h / 200 / Math.tan(THREE.MathUtils.degToRad(16));
      camera.updateProjectionMatrix();
      const a = el.parentElement!.querySelector("[data-anchor]")?.getBoundingClientRect(), b = el.getBoundingClientRect();
      if (a) { anchor.set(a.left - b.left + a.width / 2, a.top - b.top + a.height / 2); k = Math.min(1, a.width / 560); }
      if (calm) draw(0);
    };

    const pointer = new THREE.Vector2();
    const onMove = (e: PointerEvent) => pointer.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);

    function draw(t: number) {
      now = t;
      const small = w < 768 ? 0.6 : 1;
      toys.forEach(({ o, fx, fy, z, s }, i) => {
        const [x, y] = toWorld(fx * w, fy * h, z);
        o.position.set(x, y + Math.sin(t * 0.9 + i) * 0.14, z);
        o.rotation.set(Math.sin(t * 0.5 + i) * 0.4 + 0.25, Math.sin(t * 0.4 + i * 2) * 0.8 - 0.3, Math.sin(t * 0.6 + i) * 0.25);
        o.scale.setScalar(s * small);
        o.visible = w >= 1024 || fy > 0.5; // màn hẹp: không để vật đè lên chữ
      });
      const [ax, ay] = toWorld(anchor.x, anchor.y, -3.4);
      orbit.position.set(ax, ay, -3.4);
      orbit.rotation.set(0.42, 0, -0.16);
      orbit.scale.setScalar(k * 1.25);
      orbit.updateMatrixWorld();
      ring.forEach((c, i) => {
        const a = t * 0.25 + (i / ring.length) * Math.PI * 2, r = i % 2 ? 3.05 : 2.6;
        c.position.set(Math.cos(a) * r, Math.sin(t * 1.4 + i) * 0.12, Math.sin(a) * r).applyMatrix4(orbit.matrixWorld);
        c.rotation.y = t * 1.3 + i;
        c.scale.setScalar(k * (i % 3 ? 1 : 1.3));
      });
      prints.forEach((p, i) => {
        const [x, y] = toWorld(w * (0.12 + i * 0.085), h - 34 - (i % 2) * 22 - Math.sin(i * 0.6) * 16, -0.5);
        p.position.set(x, y, -0.5);
        p.rotation.z = -Math.PI / 2 + (i % 2 ? 0.2 : -0.2);
        const age = (t * 2 - i + 140) % 14;
        p.material.opacity = calm ? 0.12 : Math.max(0, 0.22 * Math.min(age * 3, 1) * (1 - age / 9));
      });
      const u = (t - burstAt) / 1.6;
      burst.forEach((c, i) => {
        c.visible = u >= 0 && u < 1;
        const a = (i / burst.length) * Math.PI * 2, d = (2 + (i % 3) * 0.8) * k * (1 - (1 - u) ** 3);
        c.position.set(ax + Math.cos(a) * d * 1.3, ay + Math.sin(a) * d * 1.3 - u * u * 1.5, -3);
        c.rotation.set(u * 5 + i, u * 9, 0);
        c.scale.setScalar(Math.max(0, 1 - u * u));
      });
      dust.rotation.y = Math.sin(t * 0.1) * 0.2;
      dust.position.y = Math.sin(t * 0.3) * 0.2;
      camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    const start = performance.now();
    const io = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting && !calm ? () => draw((performance.now() - start) / 1000) : null));
    io.observe(el);
    if (!calm) { addEventListener("pointermove", onMove); addEventListener("pp-stamp", onStamp); }

    return () => {
      ro.disconnect(); io.disconnect();
      removeEventListener("pointermove", onMove); removeEventListener("pp-stamp", onStamp);
      renderer.setAnimationLoop(null);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        if (m.material) ([] as THREE.Material[]).concat(m.material).forEach((x) => { (x as THREE.MeshBasicMaterial).map?.dispose(); x.dispose(); });
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" />;
}
