"use client";
import { useRef, useState } from "react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import toast from "react-hot-toast";
import { QrCode, Printer, Globe, Download, ExternalLink, Copy } from "lucide-react";
import { Card, field } from "../shared";

const TABS = [["signup-qr", "Mã QR", QrCode], ["signup-sign", "Biển tại quầy", Printer], ["signup-page", "Trang đăng ký", Globe]] as const;
const SIZES = { "A5 để quầy": 850, "Vuông để bàn": 600, "Đứng dài": 1050 };
const COLORS = ["#D9622B", "#2A2320", "#1F5C4A", "#2E4A9E", "#8C2F55"];
const box = "rounded-2xl border border-black/5 bg-white p-5 shadow-sm";
const main = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9622B] px-4 py-2.5 text-sm font-bold text-white hover:brightness-110";
const ghost = "inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm font-bold";
const save = (href: string, name: string) => { const a = document.createElement("a"); a.href = href; a.download = name; a.click(); toast.success("Đã tải " + name); };

export default function Signup({ card, sub, setSub }: { card: Card; sub: string; setSub: (s: string) => void }) {
  const [title, setTitle] = useState("Quét để tích điểm");
  const [note, setNote] = useState("Không cần tải app");
  const [color, setColor] = useState(card.color);
  const [size, setSize] = useState<keyof typeof SIZES>("A5 để quầy");
  const qr = useRef<HTMLCanvasElement>(null);
  const sign = useRef<SVGSVGElement>(null);
  const url = typeof window === "undefined" ? "" : window.location.origin + "/the-tich-diem/dang-ky";
  const h = SIZES[size], q = size === "Vuông để bàn" ? 260 : 380;

  const downloadSign = () => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 1200; c.height = h * 2;
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      save(c.toDataURL("image/png"), "bien-tich-diem.png");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(sign.current!));
  };

  return (
    <div className="space-y-4">
      <div role="tablist" className="grid grid-cols-3 gap-1 rounded-2xl bg-black/5 p-1">
        {TABS.map(([id, label, Icon]) => <button role="tab" key={id} aria-selected={sub === id} onClick={() => setSub(id)} className="flex items-center justify-center gap-2 rounded-xl px-2 py-3 text-sm font-bold aria-selected:bg-[#D9622B] aria-selected:text-white aria-selected:shadow"><Icon className="size-4" />{label}</button>)}
      </div>

      {sub === "signup-qr" && (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <ol className="space-y-3">
            {[["Tải mã QR", "Ảnh PNG độ phân giải cao, dùng để in."], ["Thiết kế biển", "Thêm lời mời và màu quán ở tab Biển tại quầy."], ["Đặt nơi khách dễ thấy", "Quầy thu ngân, bàn ngồi hoặc cửa ra vào."]].map(([t, d], i) => <li key={t} className={box + " flex gap-4"}><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#D9622B] text-sm font-bold text-white">{i + 1}</span><div><b>{t}</b><p className="text-sm opacity-70">{d}</p></div></li>)}
          </ol>
          <div className={box + " flex flex-col items-center gap-4"}>
            <div className="rounded-3xl p-5" style={{ background: card.color }}><div className="rounded-2xl bg-white p-4"><QRCodeCanvas ref={qr} value={url} size={1024} style={{ width: 220, height: 220 }} /></div></div>
            <div className="flex flex-wrap justify-center gap-2">
              <button className={main} onClick={() => save(qr.current!.toDataURL(), "ma-qr.png")}><Download className="size-4" />Tải mã QR</button>
              <button className={ghost} onClick={() => navigator.clipboard.writeText(url).then(() => toast.success("Đã chép liên kết"), () => toast.error("Không chép được, hãy mở trang rồi chép địa chỉ"))}><Copy className="size-4" />Chép liên kết</button>
              <a className={ghost} href={url} target="_blank" rel="noreferrer"><ExternalLink className="size-4" />Mở trang</a>
            </div>
          </div>
        </div>
      )}

      {sub !== "signup-qr" && (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <div className={box + " space-y-4"}>
            <label className="block font-semibold">Tiêu đề<input maxLength={24} className={field} value={title} onChange={(e) => setTitle(e.target.value)} /></label>
            <label className="block font-semibold">Dòng phụ<input maxLength={36} className={field} value={note} onChange={(e) => setNote(e.target.value)} /></label>
            <div className="flex gap-3">{COLORS.map((c) => <button key={c} aria-label={"Màu " + c} aria-pressed={c === color} onClick={() => setColor(c)} className="size-9 rounded-full ring-[#E9854A] ring-offset-2 aria-pressed:ring-4" style={{ background: c }} />)}</div>
            {sub === "signup-sign" && (<>
              <div className="flex flex-wrap gap-2">{(Object.keys(SIZES) as (keyof typeof SIZES)[]).map((s) => <button key={s} aria-pressed={s === size} onClick={() => setSize(s)} className={ghost + " aria-pressed:border-[#D9622B] aria-pressed:text-[#D9622B]"}>{s}</button>)}</div>
              <button className={main + " w-full"} onClick={downloadSign}><Download className="size-4" />Tải biển PNG</button>
            </>)}
          </div>
          {sub === "signup-sign" ? (
            <svg ref={sign} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 600 ${h}`} width="600" height={h} className="h-auto w-full max-w-sm justify-self-center rounded-2xl shadow-xl" fontFamily="sans-serif" textAnchor="middle" fill="#fff">
              <rect width="600" height={h} fill={color} />
              <text x="300" y="75" fontSize="30">{card.shop}</text>
              <text x="300" y="140" fontSize="44" fontWeight="800">{title}</text>
              <rect x={300 - q / 2 - 20} y="175" width={q + 40} height={q + 40} rx="28" />
              <QRCodeSVG value={url} x={300 - q / 2} y={195} width={q} height={q} />
              <text x="300" y={h - 90} fontSize="26" fontWeight="700">{card.reward}</text>
              <text x="300" y={h - 45} fontSize="22">{note}</text>
            </svg>
          ) : (
            <div className="w-72 justify-self-center overflow-hidden rounded-[40px] border-[10px] border-black bg-white shadow-xl">
              <div className="p-6 text-center text-white" style={{ background: color }}><b className="text-xl">{title}</b><p className="text-sm">{card.shop}</p></div>
              <div className="space-y-3 p-5 text-sm">{["Họ tên", "Số điện thoại", "Tên thú cưng"].map((f) => <div key={f} className="rounded-xl border p-3 opacity-60">{f}</div>)}<div className="rounded-xl p-3 text-center font-bold text-white" style={{ background: color }}>Tạo thẻ</div><p className="text-center opacity-60">{note}</p></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
