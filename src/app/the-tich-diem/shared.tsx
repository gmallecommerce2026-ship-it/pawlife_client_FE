"use client";
import { PawPrint, Gift } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export type Card = { shop: string; reward: string; total: number; color: string; logo?: string; strip: string; text: string; label: string };
export const DEMO: Card = { shop: "Mèo Mướp Coffee", reward: "1 ly nước miễn phí", total: 9, color: "#E8E6D4", strip: "#EA9086", text: "#000000", label: "#B4483C" };
export const btn = "rounded-full bg-[#F09E5B] px-6 py-3 font-bold text-[#2A2320] hover:bg-[#ffb173] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A2320] disabled:opacity-40";
export const field = "w-full rounded-xl border border-[#2A2320]/20 bg-white px-4 py-3 text-[#2A2320]";

export function StampCard({ card = DEMO, filled = 5, name = "Minh Anh", onStamp }: { card?: Card; filled?: number; name?: string; onStamp?: () => void }) {
  const cols = Math.max(3, Math.ceil(card.total / 2));
  const cap = "text-[11px] font-medium uppercase";
  return (
    <div className="flex aspect-[375/500] w-full max-w-[375px] flex-col overflow-hidden rounded-2xl shadow-xl" style={{ background: card.color, color: card.text }}>
      <div className="flex h-[58px] shrink-0 items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 items-center gap-2">{card.logo ? <img src={card.logo} alt={card.shop} className="h-9 max-w-32 object-contain" /> : <><PawPrint className="size-7 shrink-0" /><span className="truncate font-bold">{card.shop}</span></>}</div>
        <div className="shrink-0 text-right leading-tight"><p className={cap} style={{ color: card.label }}>Member</p><p className="text-lg">{name}</p></div>
      </div>
      <button type="button" onClick={onStamp} disabled={!onStamp} aria-label={`Đã có ${filled}/${card.total} tem`} className="flex aspect-[375/150] w-full shrink-0 flex-wrap content-center justify-center gap-x-3 gap-y-3 px-5" style={{ background: card.strip }}>
        {Array.from({ length: card.total }, (_, i) => {
          const Icon = i === card.total - 1 ? Gift : PawPrint;
          return (
            <span key={i} className="grid aspect-square max-w-[52px] place-items-center rounded-full bg-[#F4F4F4] text-black" style={{ width: `calc((100% - ${(cols - 1) * 12}px) / ${cols})` }}>
              {(i < filled || i === card.total - 1) && <Icon className="size-3/5" />}
            </span>
          );
        })}
      </button>
      <div className="flex justify-between gap-4 px-4 pt-3 text-sm">
        <div><p className={cap} style={{ color: card.label }}>Reward</p><p>Đủ {card.total} tem: {card.reward}</p></div>
        <div className="shrink-0 text-right"><p className={cap} style={{ color: card.label }}>Stamps</p><p>{filled} / {card.total}</p></div>
      </div>
      <div className="mx-auto mb-5 mt-auto rounded-xl bg-white p-3.5"><QRCodeSVG value="PAWPASS-DEMO-0042" size={110} /></div>
    </div>
  );
}
