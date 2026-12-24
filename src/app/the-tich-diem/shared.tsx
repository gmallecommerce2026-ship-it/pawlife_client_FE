"use client";
import { PawPrint, Gift, Coffee, Bone } from "lucide-react";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export type Card = { shop: string; reward: string; total: number; color: string; logo?: string; strip?: string; icon?: keyof typeof ICONS };
export const ICONS = { paw: PawPrint, coffee: Coffee, bone: Bone };
export const SEED = [
  { name: "Minh Anh", phone: "0901 000 001", stamps: 9 },
  { name: "Quốc Huy", phone: "0901 000 002", stamps: 3 },
  { name: "Thu Trang", phone: "0901 000 003", stamps: 10 },
  { name: "Gia Bảo", phone: "0901 000 004", stamps: 1 },
];
export const DEMO: Card = { shop: "Mèo Mướp Coffee", reward: "1 ly nước miễn phí", total: 10, color: "#D9622B" };
export const btn = "rounded-full bg-[#F09E5B] px-6 py-3 font-bold text-[#2A2320] hover:bg-[#ffb173] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A2320] disabled:opacity-40";
export const field = "w-full rounded-xl border border-[#2A2320]/20 bg-white px-4 py-3 text-[#2A2320]";

// Lưu trên trình duyệt để trang quản lý và trang đăng ký dùng chung (bản demo)
export function useStored<T>(key: string, init: T) {
  const [value, setValue] = useState(init);
  useEffect(() => { try { const s = localStorage.getItem(key); if (s) setValue(JSON.parse(s)); } catch {} }, [key]);
  const set = (next: T) => { setValue(next); try { localStorage.setItem(key, JSON.stringify(next)); } catch {} };
  return [value, set] as const;
}

const ink = (hex: string) => { const n = parseInt(hex.slice(1), 16); return (n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 160 ? "#2A2320" : "#FFFFFF"; };

export function StampCard({ card = DEMO, filled = 5, name = "Minh Anh", onStamp }: { card?: Card; filled?: number; name?: string; onStamp?: () => void }) {
  const fg = ink(card.color), strip = card.strip ?? "#FBE9DC";
  const done = filled >= card.total;
  return (
    <div className="w-full max-w-[21rem] overflow-hidden rounded-[22px] shadow-[0_30px_60px_-20px_rgba(42,35,32,.45)] ring-1 ring-black/10" style={{ background: card.color, color: fg }}>
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <span className="flex min-w-0 items-center gap-2.5 text-lg font-black">
          {card.logo ? <img src={card.logo} alt="" className="size-9 rounded-full bg-white object-cover" /> : <PawPrint className="size-7 shrink-0" />}
          <span className="truncate">{card.shop}</span>
        </span>
        <span className="shrink-0 text-right text-sm font-bold"><span className="block text-[11px] font-normal opacity-75">Thành viên</span>{name}</span>
      </div>
      <button type="button" onClick={onStamp} disabled={!onStamp} aria-label={`Đã có ${filled}/${card.total} tem`} className="grid w-full gap-2.5 px-4 py-5" style={{ background: strip, color: ink(strip), gridTemplateColumns: `repeat(${Math.ceil(card.total / 2)}, minmax(0, 1fr))` }}>
        {Array.from({ length: card.total }, (_, i) => {
          const Icon = i === card.total - 1 ? Gift : ICONS[card.icon ?? "paw"];
          const on = i < filled;
          return (
            <span key={i} className="grid aspect-square place-items-center rounded-full bg-white shadow-sm transition-transform duration-300 motion-reduce:transition-none" style={{ transform: on ? `rotate(${((i * 37) % 25) - 12}deg)` : "scale(.92)" }}>
              <span className="grid size-[82%] place-items-center rounded-full" style={on ? { background: card.color, color: fg } : { color: "#2A232040", border: "1.5px dashed #2A232030" }}><Icon className="size-1/2" /></span>
            </span>
          );
        })}
      </button>
      <div className="flex items-end justify-between gap-4 px-5 pt-4 text-sm">
        <p><span className="block text-[11px] opacity-75">{done ? "Sẵn sàng đổi" : "Phần thưởng"}</span><b>{card.reward}</b></p>
        <p className="text-right"><span className="block text-[11px] opacity-75">Tem</span><b className="text-xl tabular-nums">{Math.min(filled, card.total)}/{card.total}</b></p>
      </div>
      <div className="mx-auto my-5 w-fit rounded-2xl bg-white p-3"><QRCodeSVG value="PAWPASS-DEMO-0042" size={104} /></div>
    </div>
  );
}
