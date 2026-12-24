"use client";
import { PawPrint, Gift, Coffee, Bone, Award } from "lucide-react";
import { useEffect, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
const cardFont = Plus_Jakarta_Sans({ subsets: ["latin", "vietnamese"] });
import { QRCodeSVG } from "qrcode.react";

export type Card = { shop: string; reward: string; total: number; color: string; logo?: string; strip?: string; icon?: keyof typeof ICONS; rewardIcon?: keyof typeof REWARDS; text?: string; label?: string; once?: boolean; logoSquare?: string };
export const REWARDS = { gift: Gift, coffee: Coffee, award: Award };
export const ICONS = { paw: PawPrint, coffee: Coffee, bone: Bone };
export const SEED = [
  { name: "Minh Anh", phone: "0901 000 001", email: "khach1@example.com", agree: true, joined: Date.now() - 5 * 864e5, last: Date.now() - 2 * 864e5, stamps: 9 },
  { name: "Quốc Huy", phone: "0901 000 002", email: "khach2@example.com", agree: true, joined: Date.now() - 78 * 864e5, last: Date.now() - 75 * 864e5, stamps: 3 },
  { name: "Thu Trang", phone: "0901 000 003", email: "khach3@example.com", agree: true, joined: Date.now() - 13 * 864e5, last: Date.now() - 10 * 864e5, stamps: 10 },
  { name: "Gia Bảo", phone: "0901 000 004", email: "khach4@example.com", agree: true, joined: Date.now() - 8 * 864e5, last: Date.now() - 5 * 864e5, stamps: 1 },
];
export const DEMO: Card = { shop: "Mèo Mướp Coffee", reward: "1 ly nước miễn phí", total: 9, color: "#E8E6D4", strip: "#EA9086", label: "#B4544A" };
export const btn = "rounded-full bg-[#F2B705] px-6 py-3 font-medium text-[#2A2320] hover:bg-[#ffb173] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A2320] disabled:opacity-40";
export const field = "w-full rounded-xl border border-[#2A2320]/20 bg-white px-4 py-3 text-[#2A2320]";

// Lưu trên trình duyệt để trang quản lý và trang đăng ký dùng chung (bản demo)
export function useStored<T>(key: string, init: T) {
  const [value, setValue] = useState(init);
  useEffect(() => { try { const s = localStorage.getItem(key); if (s) setValue(JSON.parse(s)); } catch {} }, [key]);
  const set = (next: T) => { setValue(next); try { localStorage.setItem(key, JSON.stringify(next)); } catch {} };
  return [value, set] as const;
}

const ink = (hex: string) => { const n = parseInt(hex.slice(1), 16); return (n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 160 ? "#2A2320" : "#FFFFFF"; };

// Mọi số đo là px lấy từ ảnh mẫu: Apple 375×500, Google 425×544. u() đổi sang cqw để giữ đúng tỉ lệ.
export function StampCard({ card = DEMO, filled = 5, name = "Minh Anh", onStamp, google, voided }: { voided?: boolean; google?: boolean; card?: Card; filled?: number; name?: string; onStamp?: () => void }) {
  const W = google ? 425 : 375;
  const u = (px: number) => `${(px / W) * 100}cqw`;
  const t = (size: number, line: number): React.CSSProperties => ({ display: "block", fontSize: u(size), lineHeight: u(line), height: u(line), overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" });
  const fg = (!google && card.text) || ink(card.color), label = card.label ?? fg;
  const Icon = ICONS[card.icon ?? "paw"], Reward = REWARDS[card.rewardIcon ?? "gift"];
  const top = Math.floor(card.total / 2), count = `${Math.min(filled, card.total)}`;
  const wide = card.total > 10;
  const d = wide ? 46 : google ? 47.5 : 52, gx = google ? 11.5 : 12.5, gy = google ? 10.5 : 12;
  const strip = (
    <button type="button" onClick={onStamp} disabled={!onStamp} aria-label={`Đã có ${count}/${card.total} tem`} style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: u(gy), width: "100%", height: u(google ? 126 : 150), background: card.strip ?? "#EA9086" }}>
      {[[0, top], [top, card.total]].map(([from, to]) => (
        <span key={from} style={{ display: "flex", justifyContent: "center", gap: u(gx) }}>
          {Array.from({ length: to - from }, (_, k) => {
            const i = from + k, Mark = i === card.total - 1 ? Reward : i < filled ? Icon : null;
            return <span key={i} style={{ display: "grid", placeItems: "center", width: u(d), height: u(d), borderRadius: "50%", background: "#F5F5F5", color: "#1C1C1E" }}>{Mark && <Mark style={{ width: u(d * 0.6), height: u(d * 0.6) }} strokeWidth={1.6} />}</span>;
          })}
        </span>
      ))}
    </button>
  );
  const qr = (box: [number, number], size: number, radius: number) => voided ? (
    <div style={{ display: "grid", placeItems: "center", margin: "0 auto", width: u(box[0]), height: u(box[1]), borderRadius: u(radius), background: "#fff", color: "#B3261E", fontWeight: 800, fontSize: u(18), textAlign: "center" }}>Thẻ đã<br />sử dụng</div>
  ) : (
    <div style={{ display: "grid", placeItems: "center", margin: "0 auto", width: u(box[0]), height: u(box[1]), borderRadius: u(radius), background: "#fff" }}><QRCodeSVG value="PAWPASS-DEMO-0042" style={{ width: u(size), height: u(size) }} /></div>
  );
  const row: React.CSSProperties = { display: "flex", justifyContent: "space-between" };
  return (
    <div className={cardFont.className} style={{ width: "100%", maxWidth: W, containerType: "inline-size", textAlign: "left", filter: voided ? "grayscale(1)" : undefined, opacity: voided ? 0.75 : 1 }}>
      <div style={{ height: u(google ? 544 : 500), overflow: "hidden", borderRadius: u(google ? 30 : 20), background: card.color, color: fg, boxShadow: "0 10px 30px -8px rgba(0,0,0,.2)" }}>
        {google ? (<>
          <div style={{ display: "flex", alignItems: "center", gap: u(13), height: u(78), padding: `0 ${u(20)}`, borderBottom: "1px solid rgba(127,127,127,.14)" }}>
            <span style={{ display: "grid", placeItems: "center", flexShrink: 0, width: u(45), height: u(45), overflow: "hidden", borderRadius: "50%", background: "#fff", color: "#1C1C1E" }}>{card.logoSquare || card.logo ? <img src={card.logoSquare || card.logo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <Icon style={{ width: u(26), height: u(26) }} />}</span>
            <span style={{ ...t(20, 28), fontWeight: 500 }}>{card.shop}</span>
          </div>
          <div style={{ height: u(340), padding: `${u(12)} ${u(20)} 0` }}>
            <span style={t(17, 24)}>{card.reward}</span>
            <span style={{ ...t(30, 40), marginTop: u(2) }}>{name}</span>
            <span style={{ ...t(15, 20), marginTop: u(4), opacity: 0.75 }}>Tem</span>
            <span style={{ ...t(17, 24), fontWeight: 500, marginBottom: u(14) }}>{count}/{card.total}</span>
            {qr([160, 160], 110, 18)}
            <span style={{ ...t(15, 20), marginTop: u(7), textAlign: "center", letterSpacing: u(1.5) }}>PAWPASS42</span>
          </div>
          {strip}
        </>) : (<>
          <div style={{ ...row, height: u(58), padding: `0 ${u(15)} 0 ${u(29)}`, gap: u(12) }}>
            {card.logo ? <img src={card.logo} alt={card.shop} style={{ marginTop: u(12), height: u(33), maxWidth: u(150), objectFit: "contain" }} /> : <span style={{ ...t(17, 24), marginTop: u(17), minWidth: 0, fontWeight: 600 }}>{card.shop}</span>}
            <span style={{ paddingTop: u(8), textAlign: "right", flexShrink: 0, maxWidth: "55%" }}><span style={{ ...t(11, 14), color: label, fontWeight: 600, textTransform: "uppercase" }}>Thành viên</span><span style={t(18, 23)}>{name}</span></span>
          </div>
          {strip}
          <div style={{ ...row, height: u(114), padding: `${u(10)} ${u(15)} 0`, gap: u(12) }}>
            <span style={{ minWidth: 0 }}><span style={{ ...t(11, 14), color: label, fontWeight: 600, textTransform: "uppercase" }}>Phần thưởng</span><span style={{ ...t(15, 20), marginTop: u(2) }}>{card.reward}</span></span>
            <span style={{ textAlign: "right", flexShrink: 0 }}><span style={{ ...t(11, 14), color: label, fontWeight: 600, textTransform: "uppercase" }}>Tem</span><span style={{ ...t(15, 20), marginTop: u(2) }}>{count} / {card.total}</span></span>
          </div>
          {qr([153, 156], 123, 12)}
        </>)}
      </div>
    </div>
  );
}
