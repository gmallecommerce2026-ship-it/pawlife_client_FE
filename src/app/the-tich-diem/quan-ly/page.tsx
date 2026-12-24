"use client";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Rocket, BarChart3, Users, CreditCard, Truck, MapPin, Bell, MessageSquare, Mail, Gift, Settings, QrCode } from "lucide-react";
import Signup from "./signup";
import { Card, DEMO, StampCard, field } from "../shared";

const MENU = [["Bắt đầu", Rocket], ["Tổng quan", BarChart3], ["Khách hàng", Users], ["Thiết kế thẻ", CreditCard], ["Đặt trước", Truck], ["Định vị", MapPin], ["Thông báo đẩy", Bell], ["SMS marketing", MessageSquare], ["Email marketing", Mail], ["Thẻ quà tặng", Gift], ["Cài đặt", Settings]] as const;
const SEED = [
  { name: "Minh Anh", phone: "0901 000 001", stamps: 9 },
  { name: "Quốc Huy", phone: "0901 000 002", stamps: 3 },
  { name: "Thu Trang", phone: "0901 000 003", stamps: 10 },
  { name: "Gia Bảo", phone: "0901 000 004", stamps: 1 },
];
const ROWS: Record<string, string[]> = {
  "Đặt trước": ["Bật nhận đơn đặt trước", "Thực đơn", "Giờ nhận đơn"],
  "Định vị": ["Nhắc khách khi đến gần quán", "Địa chỉ quán", "Bán kính 100 m"],
  "Thẻ quà tặng": ["Mệnh giá 100.000đ", "Mệnh giá 200.000đ", "Mệnh giá 500.000đ"],
  "Cài đặt": ["Thông tin doanh nghiệp", "Liên kết cửa hàng", "Phần thưởng", "Tài khoản", "Nhân viên", "Máy quét", "Thanh toán"],
};
const box = "rounded-2xl border border-black/5 bg-white p-5 shadow-sm";
const pill = "rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-semibold";
const main = "rounded-xl bg-[#D9622B] px-4 py-2 text-sm font-bold text-white disabled:opacity-40";
const demo = () => toast("Bản demo: tính năng chưa kết nối");

export default function Page() {
  const [tab, setTab] = useState<string>("Tổng quan");
  const [card, setCard] = useState<Card>(DEMO);
  const [list, setList] = useState(SEED);
  const [q, setQ] = useState("");
  const [wallet, setWallet] = useState("Apple Wallet");
  const [msg, setMsg] = useState("");
  const go = (t: string) => { setTab(t); window.history.pushState(null, "", "?tab=" + encodeURIComponent(t)); };
  useEffect(() => {
    const read = () => setTab(new URLSearchParams(window.location.search).get("tab") || "Tổng quan");
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  const add = (phone: string, d: number) => setList((l) => l.map((c) => (c.phone === phone ? { ...c, stamps: Math.max(0, Math.min(card.total, c.stamps + d)) } : c)));
  const near = list.filter((c) => c.stamps < card.total && card.total - c.stamps <= 2).length;
  const marketing = ["Thông báo đẩy", "SMS marketing", "Email marketing"].includes(tab);
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-3 pb-10 md:flex-row">
      <Toaster />
      <aside className="flex shrink-0 gap-1 overflow-x-auto rounded-3xl bg-gradient-to-b from-[#D9622B] to-[#E9854A] p-3 text-white md:w-56 md:flex-col">
        {MENU.map(([t, Icon]) => <button key={t} onClick={() => go(t)} aria-current={t === tab} className="flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold aria-[current=true]:bg-white aria-[current=true]:text-[#D9622B]"><Icon className="size-4" />{t}</button>)}
      </aside>
      <main className="min-w-0 flex-1 space-y-4">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div><h1 className="text-2xl font-black">{tab.startsWith("signup") ? "Khách đăng ký" : tab}</h1><p className="text-sm opacity-70">{card.shop}</p></div>
          <div className="flex gap-2"><button className={pill} onClick={() => go("Tổng quan")}>Hoạt động</button><button className={pill} onClick={() => go("signup-qr")}>Khách đăng ký</button><button className={main + " flex items-center gap-2"} onClick={() => go("Khách hàng")}><QrCode className="size-4" />Quét mã</button></div>
        </header>

        {tab.startsWith("signup") && <Signup card={card} sub={tab} setSub={go} />}

        {tab === "Bắt đầu" && ["Thiết kế thẻ tích điểm", "Đặt mã QR đăng ký tại quầy", "Cài đặt máy quét", "Tải app cho nhân viên"].map((s, i) => <label key={s} className={box + " flex items-center gap-4 font-bold"}><input type="checkbox" className="size-5 accent-[#D9622B]" />{i + 1}. {s}</label>)}

        {tab === "Tổng quan" && (<>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[["Tổng khách", list.length], ["Tem đang có", list.reduce((a, c) => a + c.stamps, 0)], ["Sắp được quà", near], ["Đã đổi quà", 12]].map(([l, v]) => <div key={l} className={box}><b className="text-3xl">{v}</b><p className="text-sm">{l}</p></div>)}</div>
          <div className={box}><p className="text-sm">Doanh thu ước tính từ khách quen, 30 ngày (số mẫu)</p><b className="text-4xl">8.450.000đ</b></div>
          <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
            <div className={box}><h2 className="font-bold">Tem đã đóng 7 ngày</h2><div className="mt-4 flex h-40 items-end gap-3">{[14, 9, 11, 18, 26, 41, 37].map((v, i) => <div key={i} title={`${v} tem`} className="flex-1 rounded-t-lg bg-[#E9854A]" style={{ height: `${v * 2.4}%` }} />)}</div></div>
            <div className={box}><h2 className="font-bold">Hoạt động gần đây</h2>{["Minh Anh nhận 1 tem", "Thu Trang đủ thẻ", "Gia Bảo đăng ký"].map((a) => <p key={a} className="mt-3 text-sm">{a}</p>)}</div>
          </div>
        </>)}

        {tab === "Khách hàng" && (
          <div className={box + " overflow-x-auto"}>
            <input aria-label="Tìm khách" placeholder="Tìm tên hoặc số điện thoại" value={q} onChange={(e) => setQ(e.target.value)} className={field} />
            <table className="mt-3 w-full text-left text-sm"><thead><tr><th className="py-2">Khách</th><th>Điện thoại</th><th>Tem</th><th>Điều chỉnh</th></tr></thead><tbody>
              {list.filter((c) => (c.name + c.phone).toLowerCase().includes(q.toLowerCase())).map((c) => <tr key={c.phone} className="border-t"><td className="py-3 font-bold">{c.name}</td><td>{c.phone}</td><td>{Math.min(c.stamps, card.total)}/{card.total}</td><td className="space-x-2 whitespace-nowrap"><button className={pill} aria-label="Bớt tem" onClick={() => add(c.phone, -1)}>−</button>{c.stamps >= card.total ? <button className={main} onClick={() => add(c.phone, -card.total)}>Đổi quà</button> : <button className={main} onClick={() => add(c.phone, 1)}>+1 tem</button>}</td></tr>)}
            </tbody></table>
          </div>
        )}

        {tab === "Thiết kế thẻ" && (<>
          <div className="flex gap-2">{["Apple Wallet", "Google Wallet"].map((w) => <button key={w} onClick={() => setWallet(w)} className={w === wallet ? main : pill}>{w}</button>)}</div>
          <div className="grid items-start gap-4 lg:grid-cols-2">
            <div className={box + " space-y-4"}>
              <label className="block font-semibold">Logo<input type="file" accept="image/*" className={field} onChange={(e) => { const f = e.target.files?.[0]; if (f) setCard({ ...card, logo: URL.createObjectURL(f) }); }} /></label>
              <label className="block font-semibold">Tên thẻ<input className={field} value={card.shop} onChange={(e) => setCard({ ...card, shop: e.target.value })} /></label>
              <label className="block font-semibold">Phần quà<input className={field} value={card.reward} onChange={(e) => setCard({ ...card, reward: e.target.value })} /></label>
              <label className="block font-semibold">Số tem: {card.total}<input type="range" min={3} max={12} className="w-full accent-[#D9622B]" value={card.total} onChange={(e) => setCard({ ...card, total: +e.target.value })} /></label>
              <label className="flex items-center gap-3 font-semibold">Màu thẻ<input type="color" value={card.color} onChange={(e) => setCard({ ...card, color: e.target.value })} /></label>
              <button className={main} onClick={demo}>Lưu thiết kế</button>
            </div>
            <div className="flex flex-col items-center gap-2"><p className="text-sm">Xem trước trên {wallet}</p><StampCard card={card} /></div>
          </div>
        </>)}

        {marketing && (<>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[["Đồng ý nhận tin", list.length], ["Khách mới", 2], ["Sắp được quà", near], ["Lâu chưa quay lại", 0]].map(([l, v]) => <div key={l} className={box}><b className="text-3xl">{v}</b><p className="text-sm">{l}</p></div>)}</div>
          <div className={box + " space-y-3"}><label className="block font-semibold">Nội dung<textarea rows={3} maxLength={160} className={field} value={msg} onChange={(e) => setMsg(e.target.value)} /></label><button className={main} disabled={!msg.trim()} onClick={() => { toast.success("Đã gửi (demo)"); setMsg(""); }}>Gửi</button></div>
        </>)}

        {ROWS[tab] && <div className={box}>{ROWS[tab].map((r) => <button key={r} onClick={demo} className="flex w-full justify-between border-b py-4 text-left font-semibold last:border-0">{r}<span aria-hidden>›</span></button>)}</div>}
      </main>
    </div>
  );
}
