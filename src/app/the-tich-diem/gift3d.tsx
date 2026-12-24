"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => 1 - (1 - clamp(v)) ** 3;

// Hộp quà: lắc lấy đà -> nắp bật lên, rơi xuống tựa cạnh hộp -> ly nước trồi lên, giấy vụn bắn ra.
export default function Gift3D({ open }: { open: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const want = useRef(open);
  const wake = useRef(() => {});
  useEffect(() => { want.current = open; wake.current(); }, [open]);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 6 / 7, 0.1, 50);
    camera.position.set(0, 3.6, 8.2);
    camera.lookAt(0, 1.15, 0);
    scene.add(new THREE.HemisphereLight("#ffffff", "#C79A8A", 1.8));
    const sun = new THREE.DirectionalLight("#ffffff", 2);
    sun.position.set(-3, 6, 4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.radius = 5;
    scene.add(sun);
    const glow = new THREE.PointLight("#FFD766", 0, 6);
    glow.position.set(0, 0.9, 0);
    scene.add(glow);

    const mat = (color: string, roughness = 0.5, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
    const red = mat("#D7373F", 0.45), inner = mat("#7E1C24", 0.9), gold = mat("#F2B705", 0.28, 0.55), white = mat("#FFF8EC", 0.4);
    const add = (p: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
      const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o;
    };
    const slab = (w: number, h: number, d: number) => new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.3);

    const floor = add(scene, new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ opacity: 0.22 }));
    floor.rotation.x = -Math.PI / 2;

    const box = new THREE.Group();
    box.rotation.y = -0.55;
    scene.add(box);
    // thân hộp rỗng: đáy + 4 vách
    add(box, slab(1.4, 0.1, 1.4), inner, 0, 0.05);
    [-1, 1].forEach((s) => {
      add(box, slab(0.1, 1.1, 1.4), red, s * 0.65, 0.55);
      add(box, slab(1.2, 1.1, 0.1), red, 0, 0.55, s * 0.65);
      add(box, slab(0.02, 1.08, 0.26), gold, s * 0.705, 0.55);
      add(box, slab(0.26, 1.08, 0.02), gold, 0, 0.55, s * 0.705);
      const lining = new THREE.PlaneGeometry(1.2, 1.05);
      add(box, lining, inner, s * 0.595, 0.57).rotation.y = -s * Math.PI / 2;
      add(box, lining, inner, 0, 0.57, s * 0.595).rotation.y = s > 0 ? Math.PI : 0;
    });

    const lid = new THREE.Group();
    box.add(lid);
    add(lid, slab(1.54, 0.3, 1.54), red);
    add(lid, slab(0.28, 0.32, 1.57), gold);
    add(lid, slab(1.57, 0.32, 0.28), gold);
    [-1, 1].forEach((s) => {
      const loop = add(lid, new THREE.TorusGeometry(0.24, 0.075, 14, 36), gold, s * 0.23, 0.3);
      loop.rotation.z = s * 0.75; loop.scale.set(1.2, 0.8, 1.5);
    });
    add(lid, new THREE.SphereGeometry(0.13, 20, 16), gold, 0, 0.22);

    // phần thưởng: ly nước
    const cup = new THREE.Group();
    box.add(cup);
    add(cup, new THREE.CylinderGeometry(0.38, 0.28, 0.85, 32), white);
    add(cup, new THREE.CylinderGeometry(0.36, 0.33, 0.34, 32), mat("#16324F"));
    add(cup, new THREE.CylinderGeometry(0.42, 0.42, 0.1, 32), mat("#16324F"), 0, 0.47);
    add(cup, new THREE.CylinderGeometry(0.035, 0.035, 0.55, 10), mat("#1E8A5F"), 0.1, 0.75).rotation.z = -0.2;

    // giấy vụn
    const bit = new THREE.PlaneGeometry(0.09, 0.15);
    const colors = ["#F2B705", "#FF6B72", "#5EE0A0", "#7FB2FF"].map((c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
    const bits = Array.from({ length: 60 }, (_, i) => {
      const o = add(scene, bit, colors[i % 4]), a = Math.random() * Math.PI * 2, r = 0.3 + Math.random() * 1.1;
      o.castShadow = false;
      return { o, vx: Math.cos(a) * r, vz: Math.sin(a) * r, vy: 2.8 + Math.random() * 2.2, spin: 4 + Math.random() * 8 };
    });

    let raf = 0, since = 0, was = want.current;
    const draw = (now: number) => {
      if (want.current !== was) { was = want.current; since = now; }
      const t = calm ? 9 : (now - since) / 1000, on = was;
      const lift = on ? clamp((t - 0.55) / 0.85) : 0;
      const shake = on && t < 0.55 ? Math.sin(t * 45) * 0.09 * (t / 0.55) : 0;
      box.rotation.z = shake;
      box.scale.y = on && t < 0.7 ? 1 - 0.08 * Math.sin(clamp(t / 0.55) * Math.PI / 2) * (t < 0.55 ? 1 : 0) : 1;
      // nắp: bay theo đường cung rồi nghiêng tựa bên phải hộp
      const bounce = lift === 1 ? Math.abs(Math.sin((t - 1.4) * 11)) * 0.18 * Math.max(0, 1 - (t - 1.4) * 2.5) : 0;
      lid.position.set(1.22 * lift, 1.2 - 0.52 * lift + Math.sin(lift * Math.PI) * 1.5 + bounce, -0.1 * lift);
      lid.rotation.set(Math.sin(lift * Math.PI) * 0.7, 0, -1.25 * lift);
      const rise = on ? ease((t - 0.85) / 0.9) : 0;
      cup.visible = rise > 0;
      cup.position.y = 0.55 + rise * 1.25 + (rise === 1 ? Math.sin(now / 450) * 0.06 : 0);
      cup.rotation.y = rise * Math.PI * 2 + (rise === 1 ? Math.sin(now / 900) * 0.4 : 0);
      glow.intensity = on ? 14 * ease((t - 0.55) / 0.4) : 0;
      const u = t - 0.65;
      bits.forEach((b) => {
        b.o.visible = on && u > 0 && u < 2.2;
        const drag = (1 - Math.exp(-2.2 * u)) / 2.2;
        b.o.position.set(b.vx * drag * 1.6, Math.max(0.02, 1.1 + b.vy * drag * 1.7 - u * u * 0.8), b.vz * drag * 1.6);
        b.o.rotation.set(u * b.spin, u * b.spin * 0.6, b.spin);
      });
      renderer.render(scene, camera);
      if (!calm) raf = requestAnimationFrame(draw);
    };
    wake.current = () => { if (calm) draw(performance.now()); };

    const ro = new ResizeObserver(() => { renderer.setSize(el.clientWidth || 1, el.clientHeight || 1); if (calm) draw(performance.now()); });
    ro.observe(el);
    renderer.setSize(el.clientWidth || 1, el.clientHeight || 1);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); wake.current = () => {};
      scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose(); });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} role="img" aria-label={open ? "Hộp quà đã mở, bên trong là một ly nước" : "Hộp quà chưa mở"} className="pointer-events-none absolute -right-4 bottom-0 aspect-[6/7] w-40 sm:w-60" />;
}
