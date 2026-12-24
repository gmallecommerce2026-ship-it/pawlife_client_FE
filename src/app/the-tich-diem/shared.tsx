"use client";
import { PawPrint, Gift } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export type Card = { shop: string; reward: string; total: number; color: string; logo?: string };
export const DEMO: Card = { shop: "Mèo Mướp Coffee", reward: "1 ly nước miễn phí", total: 10, color: "#D9622B" };
export const btn = "rounded-full bg-[#F09E5B] px-6 py-3 font-bold text-[#2A2320] hover:bg-[#ffb173] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A2320] disabled:opacity-40";
export const field = "w-full rounded-xl border border-[#2A2320]/20 bg-white px-4 py-3 text-[#2A2320]";

export function StampCard({ card = DEMO, filled = 5, name = "Minh Anh", onStamp }: { card?: Card; filled?: number; name?: string; onStamp?: () => void }) {
  return (
    <div className="w-full max-w-sm rounded-[28px] p-6 text-white shadow-2xl" style={{ background: card.color }}>
      <div className="flex justify-between gap-3 font-bold"><span className="flex items-center gap-2">{card.logo && <img src={card.logo} alt="" className="size-8 rounded-full object-cover" />}{card.shop}</span><span className="font-normal opacity-80">{name}</span></div>
      <button type="button" onClick={onStamp} disabled={!onStamp} aria-label={`Đã có ${filled}/${card.total} tem`} className="my-5 grid w-full grid-cols-5 gap-2">
        {Array.from({ length: card.total }, (_, i) => {
          const Icon = i === card.total - 1 ? Gift : PawPrint;
          return (
            <span key={i} className={`grid aspect-square place-items-center rounded-full transition motion-reduce:transition-none ${i < filled ? "bg-white text-[#2A2320]" : "border-2 border-dashed border-white/35 text-white/35"}`} style={{ rotate: i < filled ? `${((i * 37) % 25) - 12}deg` : "0deg" }}>
              <Icon className="size-1/2" />
            </span>
          );
        })}
      </button>
      <p className="text-sm">{filled >= card.total ? "Đủ tem rồi, đưa mã cho quán để nhận quà" : `Còn ${card.total - filled} tem để nhận ${card.reward}`}</p>
      <div className="mx-auto mt-4 w-fit rounded-2xl bg-white p-3"><QRCodeSVG value="PAWPASS-DEMO-0042" size={96} /></div>
    </div>
  );
}
