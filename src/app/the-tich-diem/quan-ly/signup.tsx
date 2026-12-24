"use client";
import { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import toast from "react-hot-toast";
import { QrCode, Printer, Globe, Download, ExternalLink, Copy } from "lucide-react";
import { Card, field, useStored } from "../shared";
import { JoinCard, JOIN, type JoinPage } from "../join-card";
import Sign from "./sign";

const TABS = [["signup-qr", "Mã QR", QrCode], ["signup-sign", "Biển tại quầy", Printer], ["signup-page", "Trang đăng ký", Globe]] as const;
const box = "rounded-2xl border border-[#ECE9E6] bg-white p-5 shadow-sm";
const main = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#16324F] px-4 py-2.5 text-sm font-medium text-white hover:brightness-110";
const ghost = "inline-flex items-center justify-center gap-2 rounded-xl border border-[#ECE9E6] bg-white px-4 py-2.5 text-sm font-medium";
const save = (href: string, name: string) => { const a = document.createElement("a"); a.href = href; a.download = name; a.click(); toast.success("Đã tải " + name); };

export default function Signup({ card, sub, setSub }: { card: Card; sub: string; setSub: (s: string) => void }) {
  const [cfg, setCfg] = useStored<JoinPage>("pawpass-join", { ...JOIN, title: card.shop + " Rewards" });
  const qr = useRef<HTMLCanvasElement>(null);
  const url = typeof window === "undefined" ? "" : window.location.origin + "/the-tich-diem/dang-ky?" + new URLSearchParams({ c: cfg.color, t: cfg.noTitle ? "" : cfg.title, g: cfg.tagline, s: card.shop });
  const links = (
    <div className="flex flex-wrap justify-center gap-2">
      <a className={main} href={url} target="_blank" rel="noreferrer"><ExternalLink className="size-4" />Mở trang đăng ký</a>
      <button className={ghost} onClick={() => navigator.clipboard.writeText(url).then(() => toast.success("Đã chép liên kết"), () => toast.error("Không chép được"))}><Copy className="size-4" />Chép liên kết</button>
    </div>
  );

  return (
    <div className="space-y-4">
      <div role="tablist" className="grid grid-cols-3 gap-1 rounded-2xl bg-black/5 p-1">
        {TABS.map(([id, label, Icon]) => <button role="tab" key={id} aria-selected={sub === id} onClick={() => setSub(id)} className="flex items-center justify-center gap-2 rounded-xl px-2 py-3 text-sm font-medium aria-selected:bg-[#16324F] aria-selected:text-white aria-selected:shadow"><Icon className="size-4" />{label}</button>)}
      </div>
      {sub === "signup-qr" && (
        <div className={box + " flex flex-col items-center gap-4"}>
          <div className="rounded-2xl p-5" style={{ background: cfg.color }}><div className="rounded-2xl bg-white p-4"><QRCodeCanvas ref={qr} value={url} size={1024} style={{ width: 240, height: 240 }} /></div></div>
          <p className="text-sm opacity-70">Khách quét mã này để mở trang đăng ký.</p>
          {links}
          <button className={ghost} onClick={() => save(qr.current!.toDataURL(), "ma-qr.png")}><Download className="size-4" />Tải mã QR</button>
        </div>
      )}
      {sub === "signup-sign" && <Sign card={card} url={url} />}
      {sub === "signup-page" && (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <div className={box + " space-y-4"}>
            <h2 className="text-2xl font-medium">Sửa trang đăng ký của khách</h2>
            <label className="block font-semibold">Logo quán<input type="file" accept="image/*" className={field} onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => setCfg({ ...cfg, logo: r.result as string }); r.readAsDataURL(f); }} /></label>
            {cfg.logo && <button className={ghost} onClick={() => setCfg({ ...cfg, logo: undefined })}>Xoá logo</button>}
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!cfg.noTitle} onChange={(e) => setCfg({ ...cfg, noTitle: e.target.checked })} />Ẩn tiêu đề</label>
            <label className="block font-semibold">Tiêu đề<input maxLength={32} className={field} value={cfg.title} onChange={(e) => setCfg({ ...cfg, title: e.target.value })} /></label>
            <label className="block font-semibold">Câu giới thiệu<input maxLength={60} className={field} value={cfg.tagline} onChange={(e) => setCfg({ ...cfg, tagline: e.target.value })} /></label>
            <label className="flex items-center gap-3 font-semibold"><input type="color" value={cfg.color} onChange={(e) => setCfg({ ...cfg, color: e.target.value })} />Màu thương hiệu <code className="text-sm">{cfg.color.toUpperCase()}</code></label>
          </div>
          <div className="space-y-3">
            <div className="flex justify-center rounded-2xl p-6" style={{ background: cfg.color }}><JoinCard cfg={cfg} shop={card.shop} /></div>
            {links}
          </div>
        </div>
      )}
    </div>
  );
}
