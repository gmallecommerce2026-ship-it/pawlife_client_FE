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
export const DEMO: Card = { shop: "Mèo Mướp Coffee", reward: "1 ly nước miễn phí", total: 10, color: "#16324F" };
export const btn = "rounded-full bg-[#F2B705] px-6 py-3 font-bold text-[#2A2320] hover:bg-[#ffb173] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A2320] disabled:opacity-40";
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
  const fg = ink(card.color), strip = card.strip ?? "#F3F6F2";
  const done = filled >= card.total;
  const icon = card.icon ?? "paw";
  const Ink = ICONS[icon];
  const INKS = ["#D7373F", "#2757C4", "#1E8A5F", "#7B3FA0"];
  return (
    <div className="w-full max-w-[23rem] rounded-r-[28px] rounded-l-lg p-2.5 shadow-[0_35px_60px_-25px_rgba(10,30,50,.6)]" style={{ background: card.color, color: fg }}>
      <div className="flex items-center justify-between gap-3 px-3 py-2">
        <span className="num flex min-w-0 items-center gap-2 text-lg font-extrabold">{card.logo ? <img src={card.logo} alt="" className="size-8 rounded-full bg-white object-cover" /> : <Ink className="size-6 shrink-0 text-[#F2B705]" />}<span className="truncate">{card.shop}</span></span>
        <span className="text-xs text-[#F2B705]">Hộ chiếu boss</span>
      </div>
      <div className="rounded-r-[20px] rounded-l-md p-4 text-[#16324F]" style={{ background: strip, backgroundImage: "repeating-radial-gradient(circle at 100% 0, transparent 0 13px, rgba(22,50,79,.06) 13px 14px)" }}>
        <p className="flex justify-between border-b border-[#16324F]/20 pb-2 text-sm"><span>Người giữ: <b>{name}</b></span><b className="tabular-nums">{Math.min(filled, card.total)}/{card.total} dấu</b></p>
        <button type="button" onClick={onStamp} disabled={!onStamp} aria-label={`Đã có ${filled}/${card.total} dấu`} className="my-4 grid w-full grid-cols-4 gap-2">
          {Array.from({ length: card.total }, (_, i) => {
            const on = i < filled, last = i === card.total - 1, color = INKS[i % INKS.length];
            const Icon = last ? Gift : Ink;
            return on ? (
              <span key={"on" + i} className="slam grid aspect-square place-items-center rounded-full border-[3px] border-double mix-blend-multiply" style={{ color, borderColor: color, rotate: `${((i * 47) % 31) - 15}deg` }}>
                <span className="grid place-items-center text-[10px] font-extrabold leading-none"><Icon className="size-6" />{((i * 3 + 2) % 28) + 1}.12</span>
              </span>
            ) : (
              <span key={i} className="grid aspect-square place-items-center rounded-full border border-dashed border-[#16324F]/30 text-xs text-[#16324F]/45">{last ? <Gift className="size-5" /> : i + 1}</span>
            );
          })}
        </button>
        <div className="flex items-center gap-3 border-t border-[#16324F]/20 pt-3">
          <div className="rounded-lg bg-white p-1.5"><QRCodeSVG value="PAWPASS-DEMO-0042" size={72} /></div>
          <p className="text-sm">{done ? "Đủ dấu rồi, đưa mã để nhận" : "Điểm đến"}<b className="block">{card.reward}</b></p>
        </div>
        <p aria-hidden className="mt-3 overflow-hidden whitespace-nowrap font-mono text-[11px] opacity-50">P&lt;PAWPASS&lt;&lt;{name.normalize("NFD").replace(/[^a-zA-Z ]/g, "").toUpperCase().replace(/ /g, "&lt;")}{"<".repeat(30)}</p>
      </div>
    </div>
  );
}
