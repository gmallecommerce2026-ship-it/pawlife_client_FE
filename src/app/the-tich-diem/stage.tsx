"use client";
import { useEffect, useRef, useState } from "react";
import { PawPrint, Gift, Plus, RotateCcw } from "lucide-react";
import { StampCard, DEMO } from "./shared";

const css = `.st,.st *{transform-style:preserve-3d}
@keyframes orbit{from{transform:rotateX(-14deg) rotateY(0)}to{transform:rotateX(-14deg) rotateY(360deg)}}
@keyframes flip{to{transform:rotateY(360deg)}}
@keyframes drop{0%{transform:translate3d(0,-340px,200px) rotateY(0) scale(1.1)}80%{transform:translate3d(0,170px,60px) rotateY(1080deg)}100%{transform:translate3d(0,170px,0) rotateY(1080deg) scale(0)}}
@keyframes burst{from{transform:translate3d(0,0,0) scale(.3)}to{transform:translate3d(var(--x),var(--y),var(--z)) rotate(260deg) scale(1.3);opacity:0}}
@keyframes float{50%{translate:0 -14px}}
@media(prefers-reduced-motion:reduce){.st *{animation:none!important;transition:none!important}}`;

export function Coin() {
  return (
    <span className="relative block size-14" style={{ animation: "flip 3.5s linear infinite" }}>
      {[-4, -2, 0, 2, 4].map((z) => (
        <span key={z} className="absolute inset-0 grid place-items-center rounded-full border-4 border-[#FFE08A] text-[#8A5A00]" style={{ transform: `translateZ(${z}px)`, background: Math.abs(z) === 4 ? "radial-gradient(circle at 30% 30%,#FFF3B0,#F2B705 55%,#B97F00)" : "#B97F00" }}>
          {Math.abs(z) === 4 && <PawPrint className="size-7" style={{ transform: z < 0 ? "rotateY(180deg)" : undefined }} />}
        </span>
      ))}
    </span>
  );
}

export function GiftBox({ open }: { open: boolean }) {
  const face = "absolute inset-0 border border-[#8F1F26]";
  const red = "linear-gradient(90deg,#D7373F 42%,#F2B705 42% 58%,#D7373F 58%)";
  return (
    <div className="relative size-20" style={{ transform: "rotateX(-24deg) rotateY(-35deg)" }} aria-hidden>
      {[0, 90, 180, 270].map((a) => <span key={a} className={face} style={{ background: red, transform: `rotateY(${a}deg) translateZ(40px)` }} />)}
      <span className={face} style={{ background: "#8F1F26", transform: "rotateX(-90deg) translateZ(40px)" }} />
      <span className="absolute inset-0 grid place-items-center text-[#F2B705]" style={{ transform: `translateY(${open ? -34 : 0}px)` }}><Gift className="size-10" style={{ transform: "translateZ(10px)" }} /></span>
      <span className={face + " transition-transform duration-700"} style={{ background: red, transformOrigin: "50% 50%", transform: open ? "translateY(-90px) rotateX(35deg) rotateZ(-20deg)" : "rotateX(90deg) translateZ(41px)" }} />
    </div>
  );
}

export default function Stage() {
  const [n, setN] = useState(3);
  const [hit, setHit] = useState(0);
  const [google, setGoogle] = useState(false);
  const rotor = useRef<HTMLDivElement>(null);
  const rot = useRef({ x: 4, y: -18, drag: false, px: 0, py: 0, idle: 0 });
  const full = n >= DEMO.total;

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0;
    const loop = (t: number) => {
      const r = rot.current;
      if (!r.drag && !calm && t > r.idle) { r.y += (Math.sin(t / 1600) * 22 - r.y) * 0.03; r.x += (4 - r.x) * 0.03; }
      if (rotor.current) rotor.current.style.transform = `rotateX(${r.x}deg) rotateY(${r.y}deg)`;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);

  const up = () => { rot.current.drag = false; rot.current.idle = performance.now() + 2500; rot.current.y %= 360; };

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <style>{css}</style>
      <div className="st relative flex h-[600px] w-full cursor-grab touch-pan-y select-none items-center justify-center active:cursor-grabbing" style={{ perspective: 1300 }}
        onPointerDown={(e) => { Object.assign(rot.current, { drag: true, px: e.clientX, py: e.clientY }); e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { const r = rot.current; if (!r.drag) return; r.y += (e.clientX - r.px) * 0.6; r.x = Math.max(-25, Math.min(25, r.x - (e.clientY - r.py) * 0.3)); r.px = e.clientX; r.py = e.clientY; }}
        onPointerUp={up} onPointerCancel={up}>
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden sm:block">
          {([[-230, 16, 1], [-200, 62, 0.7], [205, 22, 0.8], [235, 56, 0.6]] as const).map(([x, y, size], i) => (
            <span key={i} className="absolute -ml-7" style={{ left: `calc(50% + ${x}px)`, top: `${y}%`, transform: `translateZ(-90px) scale(${size})`, animation: `float ${3 + i * 0.6}s ease-in-out infinite` }}><Coin /></span>
          ))}
        </div>
        <div aria-hidden className="pointer-events-none absolute bottom-9 left-1/2 h-20 w-[min(400px,90%)] -translate-x-1/2 rounded-[50%] border border-[#E4DED2] bg-gradient-to-b from-white to-[#EFEAE0] shadow-[0_30px_40px_-24px_rgba(22,50,79,.35)]" />
        <div ref={rotor} className="relative w-[min(300px,72vw)]">
          {[2, 4, 6, 8, 10, 12].map((z) => <span key={z} aria-hidden className="absolute inset-0 rounded-[18px]" style={{ background: "#B9B49A", transform: `translateZ(-${z}px)` }} />)}
          <div style={{ backfaceVisibility: "hidden", transform: "translateZ(0.5px)" }}><StampCard google={google} filled={n} /></div>
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 rounded-[18px] bg-gradient-to-br from-[#24507A] to-[#0E2236] text-[#F2B705]" style={{ transform: "translateZ(-13px) rotateY(180deg)", backfaceVisibility: "hidden" }}>
            <PawPrint className="size-28" /><b className="num text-4xl">PawPass</b>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {hit > 0 && <span key={hit} className="absolute left-1/2 top-1/3 -ml-7" style={{ animation: "drop .9s ease-in forwards" }}><Coin /></span>}
          {hit > 0 && full && Array.from({ length: 24 }, (_, i) => <PawPrint key={`${hit}-${i}`} className="absolute left-1/2 top-1/2 size-6" style={{ color: ["#F2B705", "#FF6B72", "#5EE0A0", "#7FB2FF"][i % 4], animation: "burst 1.5s .7s ease-out both", "--x": `${Math.cos(i * 0.9) * (120 + (i % 5) * 35)}px`, "--y": `${Math.sin(i * 0.9) * (140 + (i % 4) * 45)}px`, "--z": `${(i % 6) * 60}px` } as React.CSSProperties} />)}
        </div>
        <div className="pointer-events-none absolute -right-1 bottom-0 scale-75" style={{ animation: "float 3s ease-in-out infinite" }}><GiftBox open={full} /></div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="flex items-center gap-3 rounded-full border border-[#ECE9E6] bg-white/80 py-1.5 pl-5 pr-1.5 text-sm shadow-sm backdrop-blur">
          <span aria-live="polite" className="tabular-nums">{full ? "Đủ tem, mở quà!" : `${n}/${DEMO.total} tem`}</span>
          <button onClick={() => { setN(full ? 0 : n + 1); setHit(full ? 0 : hit + 1); }} aria-label={full ? "Chơi lại" : "Thêm một tem"} className="grid size-9 place-items-center rounded-full bg-[#16324F] text-white transition-transform active:scale-90">{full ? <RotateCcw className="size-4" /> : <Plus className="size-4" />}</button>
        </div>
        <div className="flex rounded-full border border-[#ECE9E6] bg-white/80 p-1 text-sm shadow-sm backdrop-blur">
          {["Apple", "Google"].map((w, i) => <button key={w} aria-pressed={google === !!i} onClick={() => setGoogle(!!i)} className="rounded-full px-4 py-2 aria-pressed:bg-[#16324F] aria-pressed:text-white">{w}</button>)}
        </div>
      </div>
      <p className="text-xs opacity-50">Kéo để xoay thẻ</p>
    </div>
  );
}
