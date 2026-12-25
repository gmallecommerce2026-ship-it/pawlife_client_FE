"use client";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Rocket, BarChart3, Users, CreditCard, Truck, MapPin, Bell, MessageSquare, Mail, Gift, Settings as SettingsIcon, QrCode, Menu } from "lucide-react";
import Signup from "./signup";
import Customers, { type Customer } from "./customers";
import Overview from "./overview";
import Start from "./start";
import Marketing from "./marketing";
import Gifts from "./gifts";
import Settings from "./settings";
import { Card, DEMO, ICONS, REWARDS, SEED, StampCard, field, useStored } from "../shared";

const MENU = [["Bắt đầu", Rocket], ["Tổng quan", BarChart3], ["Khách hàng", Users], ["Thiết kế thẻ", CreditCard], ["Đặt trước", Truck], ["Định vị", MapPin], ["Thông báo đẩy", Bell], ["Email marketing", Mail], ["Thẻ quà tặng", Gift], ["Cài đặt", SettingsIcon]] as const;
const ROWS: Record<string, string[]> = {
  "Đặt trước": ["Bật nhận đơn đặt trước", "Thực đơn", "Giờ nhận đơn"],
  "Định vị": ["Nhắc khách khi đến gần quán", "Địa chỉ quán", "Bán kính 100 m"],
};
const box = "rounded-2xl bg-white p-6 shadow-[0_12px_40px_-20px_rgba(120,40,10,.25)]";
const pill = "rounded-xl border border-[#ECE9E6] bg-white px-4 py-2 text-sm font-semibold";
const main = "rounded-xl bg-[#16324F] px-4 py-2 text-sm font-medium text-white disabled:opacity-40";
const demo = () => toast("Bản demo: tính năng chưa kết nối");

export default function Page() {
  const [tab, setTab] = useState<string>("Tổng quan");
  const [card, setCard] = useStored<Card>("pawpass-card-v3", DEMO);
  const [list, setList] = useStored<Customer[]>("pawpass-customers-v2", SEED);
  const [more, setMore] = useState(false);
  const [wallet, setWallet] = useState("Apple Wallet");
  const go = (t: string) => { setMore(false); window.scrollTo(0, 0); setTab(t); window.history.pushState(null, "", "?tab=" + encodeURIComponent(t)); };
  useEffect(() => {
    const read = () => setTab(new URLSearchParams(window.location.search).get("tab") || "Tổng quan");
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Toaster />
      <aside className="hidden md:flex shrink-0 gap-1 overflow-x-auto bg-[#16324F] p-3 text-white md:sticky md:top-0 md:h-screen md:w-60 md:flex-col md:overflow-y-auto">
        <a href="/the-tich-diem" className="num shrink-0 px-4 py-2 text-2xl font-semibold md:mb-3">PawPass</a>
        {MENU.map(([t, Icon]) => <button key={t} onClick={() => go(t)} aria-current={t === tab} className="flex items-center gap-3 whitespace-nowrap rounded-full px-4 py-3 text-sm font-semibold hover:bg-white/15 aria-[current=true]:bg-white aria-[current=true]:text-[#16324F] aria-[current=true]:shadow-[0_1px_2px_rgba(16,24,40,.05),0_8px_24px_-16px_rgba(16,24,40,.18)]"><Icon className="size-4" />{t}</button>)}
      </aside>
      <main className="min-w-0 flex-1 space-y-4 px-4 pb-28 md:pb-10 lg:px-8">
        <header className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#16324F]/10 bg-white px-4 py-3 md:py-4 lg:-mx-8 lg:px-8">
          <div><h1 className="text-xl md:text-2xl font-semibold">{tab.startsWith("signup") ? "Khách đăng ký" : tab}</h1><p className="text-sm opacity-70">{card.shop}</p></div>
          <div className="flex gap-2"><button className={pill + " hidden md:block"} onClick={() => go("Tổng quan")}>Hoạt động</button><button className={pill} onClick={() => go("signup-qr")}>Khách đăng ký</button><button className={main + " hidden md:flex items-center gap-2"} onClick={() => go("Khách hàng")}><QrCode className="size-4" />Quét mã</button></div>
        </header>

        {tab.startsWith("signup") && <Signup card={card} sub={tab} setSub={go} />}

        {tab === "Bắt đầu" && <Start card={card} go={go} />}

        {tab === "Tổng quan" && <Overview list={list} setList={setList} card={card} go={go} />}

        {tab === "Khách hàng" && <Customers list={list} setList={setList} total={card.total} once={card.once} />}

        {tab === "Thiết kế thẻ" && (<>
          <div className="flex gap-2">{["Apple Wallet", "Google Wallet"].map((w) => <button key={w} onClick={() => setWallet(w)} className={w === wallet ? main : pill}>{w}</button>)}</div>
          <div className="grid items-start gap-4 lg:grid-cols-2">
            <div className={box + " space-y-4"}>
              <label className="block font-semibold">Logo<input type="file" accept="image/*" className={field} onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => setCard({ ...card, logo: r.result as string, logoSquare: undefined }); r.readAsDataURL(f); }} /></label>
              <label className="block font-semibold">Tên thẻ<input className={field} value={card.shop} onChange={(e) => setCard({ ...card, shop: e.target.value })} /></label>
              <label className="block font-semibold">Phần quà<input className={field} value={card.reward} onChange={(e) => setCard({ ...card, reward: e.target.value })} /></label>
              <label className="block font-semibold">Số tem: {card.total}<input type="range" min={3} max={12} className="w-full accent-[#16324F]" value={card.total} onChange={(e) => setCard({ ...card, total: +e.target.value })} /></label>
              <div className="flex flex-wrap gap-2">{([["Cam đất", "#16324F", "#F3F6F2"], ["Rêu", "#1F5C4A", "#DCEBE3"], ["Than", "#2A2320", "#EFE7DF"], ["Mận", "#8C2F55", "#F6DFE8"], ["Kem", "#EFE9D8", "#EA9086"]] as const).map(([n, color, strip]) => <button key={n} aria-pressed={card.color === color} onClick={() => setCard({ ...card, color, strip })} className={pill + " flex items-center gap-2 aria-pressed:border-[#16324F] aria-pressed:ring-2 aria-pressed:ring-[#16324F]"}><span className="size-4 rounded-full" style={{ background: color }} />{n}</button>)}</div>
              <div className="grid grid-cols-2 gap-3 font-semibold">{([["Màu nền thẻ", "color", card.color], ["Màu dải tem", "strip", card.strip ?? "#EA9086"], ["Màu chữ", "text", card.text ?? "#000000"], ["Màu nhãn", "label", card.label ?? "#000000"]] as const).slice(0, wallet === "Google Wallet" ? 2 : 4).map(([l, k, v]) => <label key={k} className="flex items-center gap-2"><input type="color" value={v} onChange={(e) => setCard({ ...card, [k]: e.target.value })} />{l}</label>)}</div>
              {wallet === "Google Wallet" ? <p className="text-sm opacity-70">Google Wallet tự chọn màu chữ theo màu nền.</p> : <button className={pill + " self-start"} onClick={() => setCard({ ...card, text: undefined, label: undefined })}>Tự chọn màu chữ tương phản</button>}
              <div className="flex items-center gap-2 font-semibold">Biểu tượng quà{(Object.keys(REWARDS) as (keyof typeof REWARDS)[]).map((k) => { const R = REWARDS[k]; return <button key={k} aria-label={k} aria-pressed={(card.rewardIcon ?? "gift") === k} onClick={() => setCard({ ...card, rewardIcon: k })} className={pill + " aria-pressed:ring-2 aria-pressed:ring-[#16324F]"}><R className="size-4" /></button>; })}</div>
              <div className="flex items-center gap-2 font-semibold">Biểu tượng tem{(Object.keys(ICONS) as (keyof typeof ICONS)[]).map((k) => { const Icon = ICONS[k]; return <button key={k} aria-label={k} aria-pressed={(card.icon ?? "paw") === k} onClick={() => setCard({ ...card, icon: k })} className={pill + " aria-pressed:border-[#16324F] aria-pressed:text-[#16324F]"}><Icon className="size-4" /></button>; })}</div>
              <p className="text-sm opacity-60">Thay đổi được tự lưu trên trình duyệt này.</p>
              <fieldset className="space-y-2"><legend className="font-semibold">Sau khi khách đổi quà</legend>{([["Làm thẻ mới, tích lại từ đầu", false], ["Thẻ hết hiệu lực, chỉ dùng một lần", true]] as const).map(([l, v]) => <label key={l} className="flex items-center gap-2"><input type="radio" name="once" checked={!!card.once === v} onChange={() => setCard({ ...card, once: v })} />{l}</label>)}</fieldset>
              <button className={main} onClick={() => go("signup-qr")}>Tiếp: lấy mã QR đăng ký</button>
            </div>
            <div className="flex flex-col items-center gap-4 rounded-2xl bg-gradient-to-br from-[#DDE8F0] to-[#F6C8AE] p-8 lg:sticky lg:top-4"><p className="text-sm">Xem trước trên {wallet}</p><StampCard card={card} google={wallet === "Google Wallet"} /></div>
          </div>
        </>)}

        {tab === "Thông báo đẩy" && <Marketing key="push" mode="push" list={list} setList={setList} total={card.total} shop={card.shop} />}
        {tab === "Email marketing" && <Marketing key="email" mode="email" list={list} setList={setList} total={card.total} shop={card.shop} />}

        {tab === "Thẻ quà tặng" && <Gifts shop={card.shop} />}
        {tab === "Cài đặt" && <Settings card={card} setCard={setCard} />}

        {ROWS[tab] && <div className={box}>{ROWS[tab].map((r) => <button key={r} onClick={demo} className="flex w-full justify-between border-b py-4 text-left font-semibold last:border-0">{r}<span aria-hidden>›</span></button>)}</div>}
      </main>

      {/* điều hướng cho điện thoại */}
      {more && <button aria-label="Đóng menu" onClick={() => setMore(false)} className="fixed inset-0 z-20 bg-black/40 md:hidden" />}
      {more && (
        <div className="fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-30 grid grid-cols-3 gap-2 rounded-3xl bg-white p-3 shadow-2xl md:hidden">
          {MENU.map(([t, Icon]) => <button key={t} onClick={() => go(t)} aria-current={t === tab} className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl p-2 text-center text-xs font-medium aria-[current=true]:bg-[#16324F] aria-[current=true]:text-white"><Icon className="size-5" />{t}</button>)}
        </div>
      )}
      <nav aria-label="Điều hướng" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 items-end border-t border-[#ECE9E6] bg-white px-1 pt-1 pb-[max(.5rem,env(safe-area-inset-bottom))] md:hidden">
        {([["Tổng quan", "Tổng quan", BarChart3], ["Khách hàng", "Khách hàng", Users], ["Khách hàng", "Quét mã", QrCode], ["Thiết kế thẻ", "Thẻ", CreditCard]] as const).map(([to, label, Icon], i) => (
          <button key={label} onClick={() => go(to)} aria-current={i !== 2 && tab === to} className="flex min-h-14 flex-col items-center justify-end gap-1 text-[11px] font-medium text-[#6B7280] aria-[current=true]:text-[#16324F] aria-[current=true]:font-semibold">
            {i === 2 ? <span className="-mt-6 grid size-14 place-items-center rounded-full border-4 border-white bg-[#F2B705] text-[#16324F] shadow-lg"><Icon className="size-6" /></span> : <Icon className="size-5" />}{label}
          </button>
        ))}
        <button onClick={() => setMore(!more)} aria-expanded={more} className="flex min-h-14 flex-col items-center justify-end gap-1 text-[11px] font-medium text-[#6B7280]"><Menu className="size-5" />Thêm</button>
      </nav>
    </div>
  );
}
