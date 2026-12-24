"use client";
import { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download, Printer, RotateCcw } from "lucide-react";
import type { Card } from "../shared";
import { field } from "../shared";

const BASE = { head: "THẺ TÍCH ĐIỂM", reward: "Đăng ký để bắt đầu tích tem", small: "Không cần tải app", bg: "#E8E6D4", size: 56, style: "Dấu chân" };
const POS = { logo: [300, 90], shop: [300, 175], head: [300, 245], qr: [300, 455], reward: [300, 680], small: [300, 720], badges: [300, 790] };
type Key = keyof typeof POS;
const box = "rounded-2xl border border-[#ECE9E6] bg-white p-5 shadow-sm";
const btn = "inline-flex items-center gap-2 rounded-xl border border-[#ECE9E6] bg-white px-4 py-2.5 text-sm font-medium aria-pressed:border-[#16324F] aria-pressed:ring-2 aria-pressed:ring-[#16324F]";

export default function Sign({ card, url }: { card: Card; url: string }) {
  const [c, setC] = useState(BASE);
  const [pos, setPos] = useState(POS);
  const [logo, setLogo] = useState<HTMLImageElement>();
  const [tab, setTab] = useState("Nội dung");
  const cv = useRef<HTMLCanvasElement>(null), qr = useRef<HTMLCanvasElement>(null);
  const boxes = useRef<[Key, number, number][]>([]), drag = useRef<[Key, number, number] | null>(null);
  const set = (p: Partial<typeof BASE>) => setC({ ...c, ...p });
  const load = (src?: string) => { if (!src) return; const i = new Image(); i.onload = () => setLogo(i); i.src = src; };
  useEffect(() => load(card.logo), [card.logo]);

  useEffect(() => {
    const g = cv.current!.getContext("2d")!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.fillStyle = c.bg; g.fillRect(0, 0, 600, 880);
    const n = parseInt(c.bg.slice(1), 16);
    const ink = (n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 150 ? "#141414" : "#FFFFFF";
    const oval = (x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
    if (c.style === "Dấu chân") {
      g.fillStyle = ink; g.globalAlpha = 0.07;
      [[60, 70], [530, 150], [75, 330], [545, 420], [45, 600], [520, 650], [100, 830], [480, 840]].forEach(([x, y]) => { oval(x, y + 12, 24, 19); [[-26, -12], [-9, -28], [9, -28], [26, -12]].forEach(([a, b]) => oval(x + a, y + b, 8, 11)); });
      g.globalAlpha = 1;
    }
    if (c.style === "Vòm") { g.fillStyle = card.strip ?? "#EA9086"; g.beginPath(); g.ellipse(300, 0, 430, 340, 0, 0, Math.PI); g.fill(); }
    const rect = (x: number, y: number, w: number, h: number, r: number, f: string) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
    const text = (s: string, [x, y]: number[], size: number, weight = 700, color = ink) => { g.fillStyle = color; g.font = `${weight} ${size}px system-ui, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y, 540); };
    if (logo) { const s = Math.min(180 / logo.width, 100 / logo.height); g.drawImage(logo, pos.logo[0] - (logo.width * s) / 2, pos.logo[1] - (logo.height * s) / 2, logo.width * s, logo.height * s); }
    text(card.shop, pos.shop, 46, 800);
    text(c.head, pos.head, c.size, 900);
    const [qx, qy] = pos.qr;
    g.shadowColor = "rgba(0,0,0,.2)"; g.shadowBlur = 40; g.shadowOffsetY = 20;
    rect(qx - 165, qy - 165, 330, 330, 28, "#fff");
    g.shadowColor = "transparent";
    if (qr.current) g.drawImage(qr.current, qx - 145, qy - 145, 290, 290);
    text(c.reward, pos.reward, 28);
    text(c.small, pos.small, 23, 500);
    const [bx, by] = pos.badges;
    ["Apple Wallet", "Google Wallet"].forEach((w, i) => { const x = bx - 190 + i * 200; rect(x, by - 27, 180, 54, 14, "#111"); text("Thêm vào", [x + 90, by - 10], 13, 500, "#fff"); text(w, [x + 90, by + 9], 20, 700, "#fff"); });
    boxes.current = [["logo", 180, 100], ["shop", 420, 56], ["head", 540, 70], ["qr", 330, 330], ["reward", 480, 40], ["small", 420, 32], ["badges", 390, 60]];
  }, [c, pos, logo, card, url]);

  const at = (e: React.PointerEvent) => { const r = cv.current!.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 600, ((e.clientY - r.top) / r.height) * 880]; };
  const png = () => cv.current!.toDataURL("image/png");
  const download = (href: string, name: string) => Object.assign(document.createElement("a"), { href, download: name }).click();
  const print = () => {
    const w = window.open("", "_blank"); if (!w) return;
    w.document.write(`<style>@page{size:A5;margin:0}body{margin:0}img{width:100%;max-height:100vh;object-fit:contain}</style><img src="${png()}" onload="print()">`);
    w.document.close();
  };

  return (
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className={box + " flex flex-col items-center gap-3 !bg-gradient-to-b from-[#DDE8F0] to-white"}>
        <div hidden><QRCodeCanvas ref={qr} value={url} size={600} /></div>
        <canvas ref={cv} width={1200} height={1760} aria-label="Biển đăng ký" className="w-full max-w-md cursor-move touch-none rounded-2xl shadow-[0_1px_2px_rgba(16,24,40,.05),0_8px_24px_-16px_rgba(16,24,40,.18)]"
          onPointerDown={(e) => { const [x, y] = at(e); const hit = [...boxes.current].reverse().find(([k, w, h]) => Math.abs(x - pos[k][0]) < w / 2 && Math.abs(y - pos[k][1]) < h / 2); if (hit) { drag.current = [hit[0], x - pos[hit[0]][0], y - pos[hit[0]][1]]; e.currentTarget.setPointerCapture(e.pointerId); } }}
          onPointerMove={(e) => { if (!drag.current) return; const [k, dx, dy] = drag.current, [x, y] = at(e); setPos((p) => ({ ...p, [k]: [Math.round(x - dx), Math.round(y - dy)] })); }}
          onPointerUp={() => { drag.current = null; }} />
        <p className="text-sm opacity-60">Kéo logo, tiêu đề, mã QR hoặc chữ ngay trên biển để di chuyển.</p>
        <div className="flex flex-wrap justify-center gap-2">
          <button className={btn + " !bg-[#16324F] text-white"} onClick={print}><Printer className="size-4" />In / lưu PDF</button>
          <button className={btn} onClick={() => download(png(), "bien-dang-ky.png")}><Download className="size-4" />Ảnh PNG</button>
          <button className={btn} onClick={() => download(qr.current!.toDataURL(), "ma-qr.png")}>Tải mã QR</button>
          <button className={btn} onClick={() => { setC(BASE); setPos(POS); load(card.logo); }}><RotateCcw className="size-4" />Mặc định</button>
        </div>
      </div>
      <div className={box + " space-y-4"}>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-black/5 p-1 text-sm font-medium">{["Nội dung", "Thiết kế", "Chữ"].map((t) => <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)} className="rounded-lg py-2 aria-pressed:bg-white aria-pressed:shadow">{t}</button>)}</div>
        {tab === "Nội dung" && (<>
          {([["Tiêu đề", "head"], ["Dòng phần thưởng", "reward"], ["Dòng nhỏ bên dưới", "small"]] as const).map(([l, k]) => <label key={k} className="block font-semibold">{l}<input maxLength={40} className={field} value={c[k]} onChange={(e) => set({ [k]: e.target.value })} /></label>)}
          <label className="block font-semibold">Logo trên biển<input type="file" accept="image/*" className={field} onChange={(e) => { const f = e.target.files?.[0]; if (f) load(URL.createObjectURL(f)); }} /></label>
        </>)}
        {tab === "Thiết kế" && (<>
          <div className="flex flex-wrap gap-2">{["Trơn", "Dấu chân", "Vòm"].map((s) => <button key={s} className={btn} aria-pressed={c.style === s} onClick={() => set({ style: s })}>{s}</button>)}</div>
          <label className="flex items-center gap-3 font-semibold"><input type="color" value={c.bg} onChange={(e) => set({ bg: e.target.value })} />Màu nền biển</label>
        </>)}
        {tab === "Chữ" && <label className="block font-semibold">Cỡ tiêu đề: {c.size}<input type="range" min={32} max={72} value={c.size} onChange={(e) => set({ size: +e.target.value })} className="w-full" /></label>}
      </div>
    </div>
  );
}
