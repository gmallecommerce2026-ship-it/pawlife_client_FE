"use client";
import { PawPrint, Gift, Coffee, Bone, Award } from "lucide-react";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export type Card = { shop: string; reward: string; total: number; color: string; logo?: string; strip?: string; icon?: keyof typeof ICONS; rewardIcon?: keyof typeof REWARDS; text?: string; label?: string };
export const REWARDS = { gift: Gift, coffee: Coffee, award: Award };
export const ICONS = { paw: PawPrint, coffee: Coffee, bone: Bone };
export const SEED = [
  { name: "Minh Anh", phone: "0901 000 001", stamps: 9 },
  { name: "Quốc Huy", phone: "0901 000 002", stamps: 3 },
  { name: "Thu Trang", phone: "0901 000 003", stamps: 10 },
  { name: "Gia Bảo", phone: "0901 000 004", stamps: 1 },
];
export const DEMO: Card = { shop: "Mèo Mướp Coffee", reward: "1 ly nước miễn phí", total: 10, color: "#E8E6D4", strip: "#EA9086", label: "#B4544A" };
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

export function StampCard({ card = DEMO, filled = 5, name = "Minh Anh", onStamp, google }: { google?: boolean; card?: Card; filled?: number; name?: string; onStamp?: () => void }) {
  const fg = (!google && card.text) || ink(card.color), label = card.label ?? fg;
  const strip = card.strip ?? "#EA9086";
  const Icon = ICONS[card.icon ?? "paw"], Reward = REWARDS[card.rewardIcon ?? "gift"];
  const top = Math.floor(card.total / 2), per = Math.ceil(card.total / 2);
  const Label = ({ children }: { children: React.ReactNode }) => <span className="block text-[11px] font-semibold uppercase leading-tight" style={{ color: label }}>{children}</span>;
  const stripEl = (
      <button type="button" onClick={onStamp} disabled={!onStamp} aria-label={`Đã có ${filled}/${card.total} tem`} className="flex aspect-[375/144] w-full flex-col justify-center gap-[4%] px-3" style={{ background: strip }}>
        {[[0, top], [top, card.total]].map(([from, to]) => (
          <span key={from} className="flex w-full justify-center gap-[3.5%]">
            {Array.from({ length: to - from }, (_, k) => {
              const i = from + k, last = i === card.total - 1;
              return (
                <span key={i} className="grid aspect-square shrink-0 place-items-center rounded-full bg-[#F5F5F5] text-[#1C1C1E]" style={{ width: per > 5 ? "13%" : "15%" }}>
                  {last ? <Reward className="size-[55%]" strokeWidth={1.6} /> : i < filled && <Icon className="size-[55%]" />}
                </span>
              );
            })}
          </span>
        ))}
      </button>
  );
  return (
    <div className="w-full max-w-[22rem] overflow-hidden rounded-2xl text-left shadow-[0_12px_32px_-8px_rgba(0,0,0,.25)]" style={{ background: card.color, color: fg, fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif" }}>
      {google ? (<>
      <div className="flex items-center gap-3 border-b border-current/10 px-5 py-5 text-lg font-medium">
        <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-white text-[#1C1C1E]">{card.logo ? <img src={card.logo} alt="" className="size-full object-cover" /> : <Icon className="size-6" />}</span>
        <span className="truncate">{card.shop}</span>
      </div>
      <div className="px-5 pt-3">
        <p>{card.reward}</p>
        <p className="truncate text-3xl">{name}</p>
        <p className="mt-2 text-sm opacity-70">Tem</p>
        <p className="font-medium">{Math.min(filled, card.total)}/{card.total}</p>
        <div className="mx-auto mt-4 w-fit rounded-2xl bg-white p-4"><QRCodeSVG value="PAWPASS-DEMO-0042" size={116} /></div>
        <p className="my-3 text-center text-sm tracking-widest">PAWPASS42</p>
      </div>
      {stripEl}
      </>) : (<>
      <div className="flex h-16 items-center justify-between gap-3 px-4">
        <span className="flex min-w-0 items-center gap-2 font-semibold">
          {card.logo && <img src={card.logo} alt="" className="h-10 max-w-32 object-contain" />}
          <span className="truncate">{card.shop}</span>
        </span>
        <span className="shrink-0 text-right"><Label>Thành viên</Label>{name}</span>
      </div>
      {stripEl}
      <div className="flex justify-between gap-4 px-4 pt-3 text-sm">
        <p><Label>Phần thưởng</Label>{card.reward}</p>
        <p className="shrink-0 text-right"><Label>Tem</Label>{Math.min(filled, card.total)} / {card.total}</p>
      </div>
      <div className="mx-auto mb-5 mt-20 w-fit rounded-xl bg-white p-3"><QRCodeSVG value="PAWPASS-DEMO-0042" size={116} /></div>
      </>)}
    </div>
  );
}
