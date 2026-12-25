"use client";
import { Plus } from "lucide-react";
import { Coin, GiftBox } from "../stage";
import type { Customer } from "./customers";

const css = `.d3,.d3 *{transform-style:preserve-3d}
@keyframes flip{to{transform:rotateY(360deg)}}
@keyframes land{from{translate:0 -90px;opacity:0}70%{translate:0 4px}}
@media(prefers-reduced-motion:reduce){.d3 *{animation:none!important;transition:none!important}}`;

const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.transform = `perspective(700px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 18}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 18}deg)`;
};

export function Tiles({ stats }: { stats: readonly (readonly [string, number])[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
      <style>{css}</style>
      {stats.map(([label, value], i) => (
        <div key={label} onPointerMove={tilt} onPointerLeave={(e) => { e.currentTarget.style.transform = ""; }} className="d3 relative flex items-center justify-between gap-2 rounded-2xl bg-white p-4 md:p-5 transition-transform">
          <p style={{ transform: "translateZ(30px)" }}><b className="num block text-4xl md:text-5xl font-semibold">{value}</b><span className="text-sm opacity-80">{label}</span></p>
          <span aria-hidden className="shrink-0 scale-75 md:scale-100" style={{ transform: "translateZ(45px)" }}>{i === 3 ? <><span className="hidden scale-[.6] md:block"><GiftBox open={value > 0} /></span><span className="grid size-14 place-items-center rounded-full bg-[#D7373F] text-3xl md:hidden">🎁</span></> : <Coin />}</span>
        </div>
      ))}
    </div>
  );
}

export function Towers({ list, total, add }: { list: Customer[]; total: number; add: (c: Customer) => void }) {
  return (
    <section className="rounded-2xl bg-white p-5">
      <h2 className="text-2xl font-medium">Tháp xu của khách</h2>
      <div className="flex items-end gap-6 overflow-x-auto px-2 pt-6">
        {list.map((c) => {
          const n = Math.min(c.stamps, total), full = n >= total;
          return (
            <div key={c.phone} className="flex min-w-24 flex-1 flex-col items-center gap-3">
              <div aria-label={`${n}/${total} tem`} className="relative w-20" style={{ height: total * 11 + 40 }}>
                {Array.from({ length: total }, (_, i) => (
                  <span key={`${i}-${i < n}`} className="absolute left-0 h-8 w-20 rounded-[50%]" style={i < n
                    ? { bottom: i * 11, background: "radial-gradient(ellipse at 35% 30%,#FFF3B0,#F2B705 60%,#C98F00)", border: "2px solid #FFE08A", boxShadow: "0 6px 0 #9A6B00, 0 12px 12px rgba(0,0,0,.35)", animation: `land .5s ${i * 0.05}s ease-out backwards` }
                    : { bottom: i * 11, border: "1.5px dashed rgba(16,24,40,.14)" }} />
                ))}
              </div>
              <b className="max-w-28 truncate text-sm">{c.name}</b>
              <button onClick={() => add(c)} disabled={full || c.used} className="flex items-center gap-1 rounded-full border border-[#ECE9E6] px-3 py-1.5 text-xs font-medium hover:bg-[#F2B705] hover:text-[#16324F] disabled:bg-[#5EE0A0] disabled:text-[#0E2236]">{c.used ? "Hết hiệu lực" : full ? "Đủ tem" : <><Plus className="size-3" />Thêm xu</>}</button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
